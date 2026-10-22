import {
  Badge,
  Box,
  Button,
  Divider,
  Table, TableBody, TableCell,
  TableContainer,
  TableHead, TableRow
} from "@mui/material";
import styles from "./savingAccountInterestHistory.module.css";
import Typography from "@mui/material/Typography";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {ArrowForward} from "@mui/icons-material";
import React from "react";
import ArrowIconSvg from "@/shared/icons/go-through.svg"
import RestoreOutlinedIcon from '@mui/icons-material/RestoreOutlined';
import clsx from "clsx";
import {mockData} from "@/pages/savings-account-interest/MockDataSAI.ts";

function SavingAccountInterestHistory(){

  const {t} = useTranslation();

  const transformMockData = mockData.slice(8, mockData.length).reverse();

  return(
    <Box className={styles.container}>
      <Box className={styles.containerFlex}>
        <Typography variant="h6" className={styles.title}>
          {t("savingsInterest.history.title")}
        </Typography>
        <Link to={"#"}>
          <Button endIcon={<ArrowForward />} className={styles.btnHistory}>
            {t("savingsInterest.history.viewAll")}
          </Button>
        </Link>
      </Box>

      <Divider
        className={styles.Divider}
        aria-hidden="true"
      />

      <TableContainer>
        <Table aria-label={t("savingsInterest.history.title")}>
          <TableHead>
            <TableRow className={styles.TRow}>
              <TableCell className={clsx(styles.TCell, styles.TCellNone )} />

              <TableCell className={styles.TCell}>
                {t("savingsInterest.history.columns.date")}
              </TableCell>

              <TableCell className={styles.TCell}>
                {t("savingsInterest.history.columns.amount")}
              </TableCell>

              <TableCell className={styles.TCell}>
                {t("savingsInterest.history.columns.rate")}
              </TableCell>

              <TableCell className={styles.TCell} />
            </TableRow>
          </TableHead>
          <TableBody className={styles.TBody}>
            {transformMockData.map((row) => (
              <TableRow
                key={row.date}
                className={styles.bodyRow}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                onClick={() => {}}
              >
                <TableCell className={clsx(styles.TCell, styles.TCellHistory)}>
                  <Badge className={styles.Badge}>
                    <RestoreOutlinedIcon className={styles.historyIcon} />
                  </Badge>
                </TableCell>

                <TableCell
                  className={styles.TCell}
                  component="th"
                  scope="row"
                >
                  {row.date}
                </TableCell>

                <TableCell className={styles.TCell}>
                  + {row.amount} {row.currency}
                </TableCell>

                <TableCell className={styles.TCell}>
                  {row.rate}%
                </TableCell>

                <TableCell className={styles.TCell}>
                  <img
                    className={styles.arrowIcon}
                    src={ArrowIconSvg}
                    alt="Arrow"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

    </Box>
  )
}

export default SavingAccountInterestHistory;