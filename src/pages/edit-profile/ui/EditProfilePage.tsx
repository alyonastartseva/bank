import { skipToken } from "@reduxjs/toolkit/query";
import { useAppSelector } from "@/shared/hooks/hooksReducer";
import { CircularProgress, Button, Alert } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import { useGetUserQuery } from "../../../entities/user/api/user-api";
import {
  useStartKycMutation,
  useGetKycStatusQuery,
  useUploadDocumentMutation,
} from "../../../entities/kyc/api/kyc-api.ts";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import useAuth from "@/shared/hooks/useAuth";
import { useAppDispatch } from "@/shared/hooks/hooksReducer";
import { showToast } from "@/entities/slices/toastSlice";
import { ToastTypeEnum } from "@/shared/types/enums";
import { DeleteProfileModal } from "@/features/delete-profile";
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

  const dispatch = useAppDispatch();
  const { signOut } = useAuth();

  const currentUserId = useAppSelector((state) => state.bank.user.id);

  const userId =
    typeof currentUserId === "number" &&
    Number.isSafeInteger(currentUserId) &&
    currentUserId > 0
      ? currentUserId
      : undefined;

  const { data: user, isLoading: isUserLoading } = useGetUserQuery(userId ?? skipToken);

  // KYC хуки
  const {
    data: kycStatus,
    refetch: refetchKycStatus,
    error: kycError,
  } = useGetKycStatusQuery(userId ?? skipToken);
  const [startKyc, { isLoading: isStarting }] = useStartKycMutation();
  const [uploadDocument, { isLoading: isUploading }] = useUploadDocumentMutation();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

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

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        fullName: user.fullName,
        email: user.email,
        phone: mockUser.phone,
        birthDate: mockUser.birthDate,
      });
    }
  }, [user]);

  const withRequired =
    (validator: (value: string) => { isValid: boolean; errorText?: string }) =>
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

  const handleProfileDeleted = () => {
    signOut();
    dispatch(
      showToast({
        message: t("editProfile.deleteProfile.success"),
        type: ToastTypeEnum.Success,
      })
    );
  };

  if (isUserLoading) {
    return (
      <div className={styles.loader}>
        <CircularProgress />
      </div>
    );
  }

  const isNotFound = kycError && "status" in kycError && kycError.status === 404;

  return (
    <div className={styles.editProfile}>
      <div className={styles.desktopSection}>
        <div className={styles.desktopLayout}>
          <div className={styles.desktopLeft}>
            <div className={styles.avatar}>
              <img src={mockUser.avatar} alt={formData.fullName || "User"} />
            </div>

            <div className={styles.info}>
              <h2>{formData.fullName}</h2>
              <p>{user?.role || "Senior Designer"}</p>
            </div>
            <p className={styles.joined}>
              {t("editProfile.joined", { date: mockUser.joinedDate })}
            </p>
          </div>
          <div className={styles.desktopRight}>
            <div className={styles.form}>
              {/* Full Name - чтение и редактирование */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>{t("editProfile.fullName")}</span>
                <div className={styles.field}>
                  <AccountCircleOutlinedIcon className={styles.editIcon} />
                  <InputField
                    value={formData.fullName}
                    onChange={handleChange("fullName")}
                    validate={validateName}
                    error={!validateFullName(formData.fullName).isValid}
                    helperText={validateFullName(formData.fullName).errorText}
                    sx={{ width: "100%", "& .MuiInput-root": { marginTop: 0 } }}
                  />
                </div>
              </div>

              {/* Email - чтение и редактирование  */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>{t("editProfile.email")}</span>
                <div className={styles.field}>
                  <EmailOutlinedIcon className={styles.editIcon} />
                  <InputField
                    value={formData.email}
                    onChange={handleChange("email")}
                    validate={validateEmail}
                    error={!validateEmailField(formData.email).isValid}
                    helperText={validateEmailField(formData.email).errorText}
                    sx={{ width: "100%", "& .MuiInput-root": { marginTop: 0 } }}
                  />
                </div>
              </div>

              {/* Phone - мок, чтение и редактирование  */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>{t("editProfile.phone")}</span>
                <div className={styles.field}>
                  <PhoneIcon className={styles.editIcon} />
                  <InputField
                    value={formData.phone}
                    onChange={handleChange("phone")}
                    validate={validatePhone}
                    error={!validatePhoneField(formData.phone).isValid}
                    helperText={validatePhoneField(formData.phone).errorText}
                    sx={{ width: "100%", "& .MuiInput-root": { marginTop: 0 } }}
                  />
                </div>
              </div>

              {/* Birth Date - мок, чтение и редактирование  */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>{t("editProfile.birthDate")}</span>
                <div className={`${styles.field} ${styles.fieldDate}`}>
                  <EventIcon className={styles.editIcon} />
                  <DateSelect
                    value={formData.birthDate}
                    onChange={handleChange("birthDate")}
                  />
                </div>
              </div>

              {/* ========== KYC БЛОК ========== */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Верификация личности (KYC)</span>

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

                      {/* Загрузка селфи */}
                      <div className={styles.uploadField}>
                        <span className={styles.fieldLabel}>Селфи с паспортом</span>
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
          <div className={styles.deleteProfile}>
            <Button
              variant="outlined"
              color="error"
              disabled={userId === undefined}
              onClick={() => setIsDeleteModalOpen(true)}
            >
              {t("editProfile.deleteProfile.button")}
            </Button>
        </div>
        {userId !== undefined && (
          <DeleteProfileModal 
            open={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            userId={userId}
            onSuccess={handleProfileDeleted}
          />
        )}
      </div>
    </div>
  );
};

export default EditProfilePage;
