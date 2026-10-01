import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { CardFormData } from "./types";
import { validateCardholderName } from "./validation";

export const useCardForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<CardFormData>({ cardholderName: "" });
  const [errors, setErrors] = useState<Partial<CardFormData>>({});

  const validateField = (field: keyof CardFormData, value: string): string => {
    switch (field) {
      case "cardholderName":
        return validateCardholderName(value) ? "" : t("addNewCard.error.cardholderName");
      default:
        return "";
    }
  };

  const handleChange = (field: keyof CardFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    const error = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: error || undefined }));
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CardFormData> = {};
    (Object.keys(formData) as (keyof CardFormData)[]).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitForm = (onSuccess?: (data: CardFormData) => void) => {
    if (validateForm()) {
      onSuccess?.(formData);
      return true;
    }
    return false;
  };

  return {
    formData,
    errors,
    handleChange,
    submitForm,
  };
};
