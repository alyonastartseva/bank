import React from "react";
import { Stack, Badge, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import styles from "./InfoToKnow.module.css";

interface InfoToKnowProps {
  title: string;
  description: string;
}

const InfoToKnow = ({ title, description }: InfoToKnowProps) => {
  return (
    <Stack
      direction="row"
      spacing="16px"
      alignItems="center"
      className={styles.infoContainer}
    >
      <Badge className={styles.iconBadge}>
        <InfoOutlinedIcon
          className={styles.infoIcon}
          aria-hidden="true"
        />
      </Badge>

      <Stack spacing="4px" alignItems="flex-start" className={styles.textBlock}>
        <Typography className={styles.infoTitle}>
          {title}
        </Typography>
        <Typography className={styles.infoDescription}>
          {description}
        </Typography>
      </Stack>
    </Stack>
  );
};

export default InfoToKnow;
