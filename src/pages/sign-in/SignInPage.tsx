import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme, useMediaQuery } from "@mui/material";

import arrowBack from "@/shared/icons/arrow.svg";
import SignInForm from "@/features/auth/ui/SignInForm/SignInForm";

import style from "./SignInPage.module.css";

const SignInPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <div className={`${style.sign} ${isDesktop ? style.desktop : ""}`}>
      <button type="button" className={style.linkBack} onClick={() => navigate(-1)}>
        <img className={style.arrow} src={arrowBack} alt="" />
      </button>

      <p className={`${style.signLabel} ${isDesktop ? style.signLabelDesktop : ""}`}>
        {t("signIn")}
      </p>

      <SignInForm />
    </div>
  );
};

export default SignInPage;
