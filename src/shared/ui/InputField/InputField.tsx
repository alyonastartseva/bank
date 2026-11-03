import { Box } from "@mui/material";
import React from "react";
import styles from "./InputField.module.css";

interface InputFieldProps {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  maxLength?: number;
  allowOnlyNumbers?: boolean;
  allowOnlyLetters?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

export function InputField({
  label,
  placeholder,
  icon,
  maxLength,
  allowOnlyNumbers,
  allowOnlyLetters,
  value,
  onChange,
}: InputFieldProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    if (allowOnlyNumbers) {
      let newInputValue = "";
      for (let i = 0; i < inputValue.length; i++) {
        const char = inputValue[i];
        if (char >= "0" && char <= "9") {
          newInputValue += char;
        }
      }
      inputValue = newInputValue;
    }

    if (allowOnlyLetters) {
      let newInputValue = "";
      for (let i = 0; i < inputValue.length; i++) {
        const char = inputValue[i];
        if (char.toLowerCase() !== char.toUpperCase() || char === "-") {
          newInputValue += char;
        }
      }
      inputValue = newInputValue;
    }

    onChange?.(inputValue);
  };

  return (
    <Box className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>
      <Box className={styles.inputWrapper}>
        <Box className={styles.inputIcon}>{icon}</Box>
        <input
          type="text"
          className={styles.inputElement}
          placeholder={placeholder}
          maxLength={maxLength}
          value={value}
          onChange={handleInputChange}
        />
      </Box>
    </Box>
  );
}
