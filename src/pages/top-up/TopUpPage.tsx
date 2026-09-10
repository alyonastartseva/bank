// import CardComponent from "@/widgets/card/CardComponent";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import { Container } from "@mui/material";
import styles from "./TopUpPage.module.css";

export const TopUpPage = () => {
  return (
    <>
      <Container className={styles.pageContainer}>
        <ProfileHeader />
      </Container>
    </>
  );
};
