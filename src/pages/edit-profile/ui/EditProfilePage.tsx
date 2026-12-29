import { skipToken } from "@reduxjs/toolkit/query";
import { useAppSelector } from "@/shared/hooks/hooksReducer";
import { CircularProgress, Button, Alert } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import SaveIcon from "@mui/icons-material/Save";
import {
  useGetUserQuery,
  useUpdateUserMutation,
} from "../../../entities/user/api/user-api";
import type { UpdateUserRequest } from "../../../entities/user/api/user-api";
import {
  useStartKycMutation,
  useGetKycStatusQuery,
  useUploadDocumentMutation,
} from "../../../entities/kyc/api/kyc-api.ts";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { InputField } from "@/shared/ui/Input/InputField";
import { DateSelect } from "@/shared/ui/DatePicker/DateSelect";
import styles from "./EditProfilePage.module.css";
import {
  validateEmail,
  validateName,
  validatePhone,
  validateRequired,
} from "@/shared/ui/Input/validators";

const mockUser = {
  avatar: "https://i.pravatar.cc/70?u=1",
  phone: "+79017126633",
  birthDate: "28 September 2000",
  joinedDate: "28 Jan 2021",
};

const EditProfilePage = () => {
  const { t } = useTranslation();

  const currentUserId = useAppSelector((state) => state.bank.user.id);

  const userId =
    typeof currentUserId === "number" &&
    Number.isSafeInteger(currentUserId) &&
    currentUserId > 0
      ? currentUserId
      : undefined;

  const { data: user, isLoading: isUserLoading } = useGetUserQuery(
    userId ?? skipToken
  );

  const [updateUser, { isLoading: isUpdating, isError: isUpdateError }] =
    useUpdateUserMutation();

  const {
    data: kycStatus,
    refetch: refetchKycStatus,
    error: kycError,
  } = useGetKycStatusQuery(userId ?? skipToken);
  const [startKyc, { isLoading: isStarting }] = useStartKycMutation();
  const [uploadDocument, { isLoading: isUploading }] =
    useUploadDocumentMutation();

  const [, setSelectedFiles] = useState({
    passport: null,
    utility_bill: null,
    selfie: null,
  });

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    birthDate: "",
  });

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        fullName: user.fullName || "",
        email: user.email || "",
        phone: user.phone || mockUser.phone,
        birthDate: user.birthDate || mockUser.birthDate,
      });
    }
  }, [user]);

  const withRequired =
    (
      validator: (value: string) => { isValid: boolean; errorText?: string }
    ) =>
      (value: string) => {
        const required = validateRequired(value);
        if (!required.isValid) return required;
        return validator(value);
      };

  const validateFullName = withRequired(validateName);
  const validateEmailField = withRequired(validateEmail);
  const validatePhoneField = withRequired(validatePhone);

  const handleChange = (field: string) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (isSaved) setIsSaved(false);
  };

  const handleSave = async () => {
    if (userId === undefined) return;

    const isNameValid = validateFullName(formData.fullName).isValid;
    const isEmailValid = validateEmailField(formData.email).isValid;
    const isPhoneValid = validatePhoneField(formData.phone).isValid;

    if (!isNameValid || !isEmailValid || !isPhoneValid) {
      console.warn("Форма содержит ошибки валидации, сохранение отменено");
      return;
    }

    try {
      const payload: UpdateUserRequest = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        birthDate: formData.birthDate,
      };

      await updateUser({ userId, data: payload }).unwrap();
      setIsSaved(true);

      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      console.error("Ошибка при сохранении профиля:", err);
    }
  };

  const handleStartKyc = async () => {
    if (userId === undefined) return;

    try {
      await startKyc(userId).unwrap();
      refetchKycStatus();
    } catch (err) {
      console.error("Ошибка при старте KYC:", err);
    }
  };

  const handleFileUpload = async (type: string, file: File | null) => {
    if (!file || userId === undefined) return;

    try {
      await uploadDocument({ userId, type, file }).unwrap();
      refetchKycStatus();
      alert(`Документ ${type} успешно загружен`);
    } catch (err) {
      console.error(`Ошибка при загрузке ${type}:`, err);
      alert(`Ошибка при загрузке ${type}`);
    }
  };

  const handleFileChange =
    (type: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] || null;
      setSelectedFiles((prev) => ({ ...prev, [type]: file }));
      if (file) {
        handleFileUpload(type, file);
      }
    };

  if (isUserLoading) {
    return (
      <div className={styles.loader}>
        <CircularProgress />
      </div>
    );
  }

  const isNotFound =
    kycError && "status" in kycError && kycError.status === 404;

  return (
    <div className={styles.editProfile}>
      <div className={styles.desktopSection}>
        <div className={styles.desktopLayout}>
          <div className={styles.desktopLeft}>
            <div className={styles.avatar}>
              <img src={mockUser.avatar} alt={formData.fullName || "User"} />
            </div>

            <div className={styles.info}>
              <h2>
                {formData.fullName || t("editProfile.noName", "Имя не указано")}
              </h2>
              <p>{user?.role || "Senior Designer"}</p>
            </div>
            <p className={styles.joined}>
              {t("editProfile.joined", { date: mockUser.joinedDate })}
            </p>
          </div>

          <div className={styles.desktopRight}>
            <div className={styles.form}>
              {/* Full Name */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>
                  {t("editProfile.fullName")}
                </span>
                <div className={styles.field}>
                  <AccountCircleOutlinedIcon className={styles.editIcon} />
                  <InputField
                    value={formData.fullName}
                    onChange={handleChange("fullName")}
                    validate={validateName}
                    error={!validateFullName(formData.fullName).isValid}
                    helperText={
                      validateFullName(formData.fullName).errorText
                    }
                    sx={{
                      width: "100%",
                      "& .MuiInput-root": { marginTop: 0 },
                    }}
                  />
                </div>
              </div>

              {/* Email */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>
                  {t("editProfile.email")}
                </span>
                <div className={styles.field}>
                  <EmailOutlinedIcon className={styles.editIcon} />
                  <InputField
                    value={formData.email}
                    onChange={handleChange("email")}
                    validate={validateEmail}
                    error={!validateEmailField(formData.email).isValid}
                    helperText={
                      validateEmailField(formData.email).errorText
                    }
                    sx={{
                      width: "100%",
                      "& .MuiInput-root": { marginTop: 0 },
                    }}
                  />
                </div>
              </div>

              {/* Phone */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>
                  {t("editProfile.phone")}
                </span>
                <div className={styles.field}>
                  <PhoneIcon className={styles.editIcon} />
                  <InputField
                    value={formData.phone}
                    onChange={handleChange("phone")}
                    validate={validatePhone}
                    error={!validatePhoneField(formData.phone).isValid}
                    helperText={
                      validatePhoneField(formData.phone).errorText
                    }
                    sx={{
                      width: "100%",
                      "& .MuiInput-root": { marginTop: 0 },
                    }}
                  />
                </div>
              </div>

              {/* Birth Date */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>
                  {t("editProfile.birthDate")}
                </span>
                <div className={`${styles.field} ${styles.fieldDate}`}>
                  <EventIcon className={styles.editIcon} />
                  <DateSelect
                    value={formData.birthDate}
                    onChange={handleChange("birthDate")}
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <Button
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSave}
                  disabled={
                    isUpdating ||
                    !validateFullName(formData.fullName).isValid ||
                    !validateEmailField(formData.email).isValid ||
                    !validatePhoneField(formData.phone).isValid
                  }
                  sx={{ mt: 2, width: "100%", padding: "12px" }}
                >
                  {isUpdating ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    t("editProfile.save", "Сохранить изменения")
                  )}
                </Button>

                {isSaved && (
                  <Alert severity="success" sx={{ mt: 1 }}>
                    {t("editProfile.saved", "Данные успешно сохранены")}
                  </Alert>
                )}

                {isUpdateError && (
                  <Alert severity="error" sx={{ mt: 1 }}>
                    {t(
                      "editProfile.saveError",
                      "Не удалось сохранить изменения. Попробуйте позже."
                    )}
                  </Alert>
                )}
              </div>

              {/* ========== KYC БЛОК ========== */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>
                  Верификация личности (KYC)
                </span>

                {/* Если заявки нет */}
                {isNotFound && (
                  <Button
                    variant="contained"
                    onClick={handleStartKyc}
                    disabled={isStarting}
                    sx={{ mt: 1 }}
                  >
                    {isStarting ? "Загрузка..." : "Начать верификацию"}
                  </Button>
                )}

                {/* Если заявка в процессе */}
                {kycStatus?.status.approved === false &&
                  kycStatus?.status.pending === true && (
                    <>
                      <Alert severity="info" sx={{ mb: 2 }}>
                        Заявка на рассмотрении. Пожалуйста, загрузите документы.
                      </Alert>

                      {/* Загрузка паспорта */}
                      <div className={styles.uploadField}>
                        <span className={styles.fieldLabel}>Паспорт</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,application/pdf"
                          onChange={handleFileChange("passport")}
                          disabled={isUploading}
                        />
                      </div>

                      {/* Загрузка счёта за коммунальные услуги */}
                      <div className={styles.uploadField}>
                        <span className={styles.fieldLabel}>
                          Счёт за коммунальные услуги
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,application/pdf"
                          onChange={handleFileChange("utility_bill")}
                          disabled={isUploading}
                        />
                      </div>

                      <div className={styles.uploadField}>
                        <span className={styles.fieldLabel}>
                          Селфи с паспортом
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png"
                          onChange={handleFileChange("selfie")}
                          disabled={isUploading}
                        />
                      </div>
                    </>
                  )}

                {/* Если заявка одобрена */}
                {kycStatus?.status.approved === true &&
                  kycStatus?.status.rejected === false && (
                    <Alert severity="success" sx={{ mt: 1 }}>
                      Верификация успешно пройдена!
                    </Alert>
                  )}

                {/* Если заявка отклонена */}
                {kycStatus?.status.rejected === true && (
                  <Alert severity="error" sx={{ mt: 1 }}>
                    Верификация отклонена. Повторите попытку.
                    <Button
                      variant="outlined"
                      onClick={handleStartKyc}
                      disabled={isStarting}
                      sx={{ ml: 2 }}
                    >
                      Повторить
                    </Button>
                  </Alert>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfilePage;
