import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { InputField } from "@/shared/ui/InputField/InputField";

import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SignpostOutlinedIcon from "@mui/icons-material/SignpostOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import DomainOutlinedIcon from "@mui/icons-material/DomainOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";

import styles from "../../OpenCurrentAccountPage.module.css";

export function AddressSection() {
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
