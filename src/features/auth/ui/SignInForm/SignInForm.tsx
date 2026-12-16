import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import useAuth from "@/shared/hooks/useAuth";
import { EmailInput, PasswordInput } from "@/shared/ui/Input/presets";
import { validateRequired } from "@/shared/ui/Input/validators";
import {
  getLoginErrorCode,
  type LoginErrorCode,
} from "@/features/auth/lib/getLoginErrorMessage";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { Alert } from "@mui/material";

import style from "./SignInForm.module.css";

const SignInForm = () => {
  const { t } = useTranslation();
  const { signIn, isLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [formError, setFormError] = useState<LoginErrorCode | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget.checkValidity() || isLoading) {
      return;
    }

    setFormError(null);

    try {
      await signIn({
        email: email.trim(),
        password,
      });
    } catch (error) {
      setFormError(getLoginErrorCode(error));
    }
  };

  const iconSx = { fill: "#868686", width: 16 };
  const eyeIconSx = {
    fill: "#868686",
    width: 16,
    cursor: "pointer",
  };

  return (
    <form className={style.form} onSubmit={handleSubmit}>
      <EmailInput
        label={t("email")}
        value={email}
        onChange={(value) => {
          setEmail(value);
          setFormError(null);
        }}
        startAdornment={<EmailOutlinedIcon sx={iconSx} />}
        disabled={isLoading}
        required
      />

      <PasswordInput
        label={t("password")}
        value={password}
        type={passwordVisible ? "text" : "password"}
        validate={validateRequired}
        onChange={(value) => {
          setPassword(value);
          setFormError(null);
        }}
        startAdornment={<LockOutlinedIcon sx={iconSx} />}
        endAdornment={
          passwordVisible ? (
            <VisibilityOffOutlinedIcon
              sx={eyeIconSx}
              onClick={() => setPasswordVisible(false)}
            />
          ) : (
            <VisibilityOutlinedIcon
              sx={eyeIconSx}
              onClick={() => setPasswordVisible(true)}
            />
          )
        }
        disabled={isLoading}
        required
      />

      {formError && (
        <Alert severity="error" role="alert" onClose={() => setFormError(null)}>
          {t(`auth.errors.${formError}`)}
        </Alert>
      )}

      <button type="submit" className={style.button} disabled={isLoading}>
        {isLoading ? t("auth.signingIn") : t("signIn")}
      </button>

      <p className={style.regLink}>
        {t("iAmNewUser")}{" "}
        <Link className={style.link} to="/sign-up">
          {t("signUp")}
        </Link>
      </p>
    </form>
  );
};

export default SignInForm;
