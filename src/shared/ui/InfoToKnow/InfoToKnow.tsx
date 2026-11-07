import React from "react";
import {Stack, Badge, Typography, Button} from "@mui/material";
import styles from "./InfoToKnow.module.css";
import {ArrowForward, type SvgIconComponent} from "@mui/icons-material";
import {Link} from "react-router-dom";

interface InfoToKnowProps {
  title: string;
  description: string;
  variantBadge: "iconBadgeBlue" | "iconBadgeWhite"
  Icon: SvgIconComponent;
  variantButton: "BTN" | "NONE";
  buttonText?: string;
}

const InfoToKnow = ({ title, description, variantBadge, Icon, variantButton, buttonText}: InfoToKnowProps) => {
  return (
    <Stack
      direction="row"
      spacing="16px"
      className={styles.infoContainer}
    >
      <Badge className={variantBadge === "iconBadgeBlue" ? styles.iconBadgeBlue : styles.iconBadgeWhite}>
        <Icon className={styles.infoIcon} />
      </Badge>

      <Stack spacing="4px" className={styles.textBlock} >
        <Typography className={styles.infoTitle}>{title}</Typography>
        <Typography className={styles.infoDescription}>{description}</Typography>
        {variantButton === "BTN" &&
          <Link to={"#"}>
            <Button endIcon={<ArrowForward />} className={styles.btn}>
              {buttonText}
            </Button>
          </Link>
        }
      </Stack>
    </Stack>
  );
};

export default InfoToKnow;
