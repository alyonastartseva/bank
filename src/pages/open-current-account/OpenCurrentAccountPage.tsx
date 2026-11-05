import { useNavigate } from "react-router-dom";
import { Box, IconButton } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { InputField } from "@/shared/ui/InputField/InputField";
import { PersonalDataSection } from "./components/PersonalDataSection/PersonalDataSection";
import { AccountStepper } from "./components/AccountStepper/AccountStepper";
import type { PersonalFormData } from "./components/PersonalDataSection/PersonalDataSection";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SignpostOutlinedIcon from "@mui/icons-material/SignpostOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import DomainOutlinedIcon from "@mui/icons-material/DomainOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import styles from "./OpenCurrentAccountPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";

const advantages = [
  {
    title: "advantages.reliable.title",
    description: "advantages.reliable.description",
    icon: <LockOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "advantages.fast.title",
    description: "advantages.fast.description",
    icon: <ShieldOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "advantages.convenient.title",
    description: "advantages.convenient.description",
    icon: <CheckCircleOutlinedIcon className={styles.iconBlue} />,
  },
];

function PageHeader({ onBackClick }: { onBackClick: () => void }) {
  const { t } = useTranslation();
  return (
    <Box className={styles.pageHeader}>
      <IconButton onClick={onBackClick} className={styles.backButton}>
        <ArrowBackIcon className={styles.arrowBackIcon} />
      </IconButton>
      <Box className={styles.titleBlock}>
        <h1 className={styles.pageTitle}>{t("openCurrentAccountPage.title")}</h1>
        <p className={styles.pageSubtitle}>{t("openCurrentAccountPage.subtitle")}</p>
      </Box>
    </Box>
  );
}

function AddressSection() {
  const { t } = useTranslation();
  return (
    <>
      <Box className={styles.addressHeader}>
        <h3 className={styles.addressTitle}>
          {t("openCurrentAccountPage.address.title")}
        </h3>
      </Box>

      <Box className={styles.inputGrid2}>
        <InputField
          label={t("openCurrentAccountPage.address.city")}
          placeholder={t("openCurrentAccountPage.placeholders.city")}
          icon={<LocationOnOutlinedIcon />}
        />
        <InputField
          label={t("openCurrentAccountPage.address.street")}
          placeholder={t("openCurrentAccountPage.placeholders.street")}
          icon={<SignpostOutlinedIcon />}
        />
      </Box>

      <Box className={styles.inputGrid3}>
        <InputField
          label={t("openCurrentAccountPage.address.house")}
          placeholder={t("openCurrentAccountPage.placeholders.house")}
          icon={<HomeOutlinedIcon />}
        />
        <InputField
          label={t("openCurrentAccountPage.address.building")}
          placeholder={t("openCurrentAccountPage.placeholders.building")}
          icon={<DomainOutlinedIcon />}
        />
        <InputField
          label={t("openCurrentAccountPage.address.apartment")}
          placeholder={t("openCurrentAccountPage.placeholders.apartment")}
          icon={<MeetingRoomOutlinedIcon />}
        />
      </Box>
    </>
  );
}

function AdvantagesSidebar() {
  const { t } = useTranslation();
  return (
    <Box className={styles.infoSidebar}>
      <Box className={styles.advantagesCard}>
        <Box className={styles.advantagesHeader}>
          <ShieldOutlinedIcon className={styles.iconBlueBig} />
          <h4 className={styles.advantagesTitle}>
            {t("openCurrentAccountPage.sidebarTitle")}
          </h4>
          <p className={styles.advantagesDesc}>
            {t("openCurrentAccountPage.sidebarDesc")}
          </p>
        </Box>

        <Box className={styles.advantagesList}>
          {advantages.map((adv, idx) => (
            <Box key={idx} className={styles.advantageItem}>
              <Box className={styles.advantagesIconWrapper}>{adv.icon}</Box>
              <p className={styles.advantagesItemText}> {t(adv.description)}</p>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function OpenCurrentAccountPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [gender, setGender] = useState<"male" | "female">("male");
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<PersonalFormData>({
    lastName: "",
    firstName: "",
    middleName: "",
    birthDate: "",
    phone: "",
    email: "",
  });

  const handleFieldChange = (field: keyof PersonalFormData) => (value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <PageHeader onBackClick={() => navigate(-1)} />

        <AccountStepper currentStep={currentStep} />

        <Box className={styles.layoutGrid}>
          <Box className={styles.formSection}>
            <Box className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t("openCurrentAccountPage.title")}</h2>
              <span className={styles.stepBadge}>
                {" "}
                {t("openCurrentAccountPage.stepBadge")}
              </span>
            </Box>

            <PersonalDataSection
              formData={formData}
              onFieldChange={handleFieldChange}
              gender={gender}
              setGender={setGender}
            />

            <AddressSection />

            <button
              className={styles.submitButton}
              onClick={() => {
                const empty = Array.from(
                  document.querySelectorAll<HTMLInputElement>("input")
                ).filter((input) => !input.value.trim());

                if (empty.length > 0) {
                  empty[0].focus();
                  return;
                }
                setCurrentStep(currentStep + 1);
              }}
            >
              {t("openCurrentAccountPage.submitButton")}{" "}
              <ArrowForwardIcon fontSize="small" />
            </button>
          </Box>

          <AdvantagesSidebar />
        </Box>
      </Box>
    </div>
  );
}
