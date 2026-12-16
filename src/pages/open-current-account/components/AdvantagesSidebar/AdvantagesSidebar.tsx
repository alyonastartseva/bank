import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";

import styles from "../../OpenCurrentAccountPage.module.css";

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
    icon: <CheckCircleOutlineIcon className={styles.iconBlue} />,
  },
];

export function AdvantagesSidebar() {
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
