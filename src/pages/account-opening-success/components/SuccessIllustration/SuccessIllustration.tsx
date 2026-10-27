import { Box } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

import styles from "../../AccountOpeningSuccessPage.module.css";

export const SuccessIllustration = () => {
    return (
        <Box className={styles.SuccessIllustration} aria-hidden="true">
            <Box className={`${styles.particle} ${styles.particle1}`} />
            <Box className={`${styles.particle} ${styles.particle2}`} />
            <Box className={`${styles.particle} ${styles.particle3}`} />
            <Box className={`${styles.particle} ${styles.particle4}`} />
            <Box className={`${styles.particle} ${styles.particle5}`} />
            <Box className={`${styles.particle} ${styles.particle6}`} />

            <Box className={styles.successOuterCircle}>
                <Box className={styles.successInnerCircle}>
                    <CheckIcon className={styles.successCheckIcon} />
                </Box>
            </Box>
        </Box>
    );
};