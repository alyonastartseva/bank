import { useTranslation } from "react-i18next";
import plusIcon from "@/shared/icons/plus.svg";
import styles from "./AddCardForm.module.css";
import type { CardFormData } from "../model/types";
import { RequiredTextInput } from "@/shared/ui/Input/presets";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { validateName } from "@/shared/ui/Input/validators.ts";

type Props = {
  formData: CardFormData;
  errors: Partial<CardFormData>;
  handleChange: (field: keyof CardFormData, value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  hideButton?: boolean;
};

export const AddCardForm = ({
  formData,
  errors,
  handleChange,
  onSubmit,
  hideButton,
}: Props) => {
  const { t } = useTranslation();

  const iconSx = { fill: "#A2A2A7", width: 22 };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      {/* Cardholder Name */}
      <div className={styles.field}>
        <RequiredTextInput
          id="cardholderName"
          name="cardholderName"
          label={t("addNewCard.cardholderName")}
          value={formData.cardholderName}
          onChange={(e) => handleChange("cardholderName", e)}
          placeholder={t("addNewCard.cardholderNamePlaceholder")}
          startAdornment={<AccountCircleOutlinedIcon sx={iconSx} />}
          validate={validateName}
          error={!!errors.cardholderName}
          helperText={errors.cardholderName || ""}
          required
        />
      </div>

      {!hideButton && (
        <button type="submit" className={styles.button}>
          {t("addNewCard.addButton")}
          <img src={plusIcon} alt="" className={styles.buttonIcon} />
        </button>
      )}
    </form>
  );
};
