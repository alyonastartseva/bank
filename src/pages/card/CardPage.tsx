import React from "react";
import { Alert, Box, CircularProgress, Stack } from "@mui/material";
import { Outlet, useParams } from "react-router-dom";
import { useGetCardByIdQuery } from "@/entities/card/api/card-api.ts";

const CardPage = () => {
  const { cardId } = useParams();
  const { data, isLoading, isError } = useGetCardByIdQuery(cardId ?? "", {
    skip: !cardId,
  });

  if (!cardId) {
    return <p>cardId required!</p>;
  }

  return (
    <Stack sx={{ gap: "24px" }}>
      {isError && (
        <Alert severity={"error"}>something wrong with getting card by cardId</Alert>
      )}
      {isLoading && <CircularProgress />}
      {data && (
        <>
          <Box>Card widget with card id: {cardId} will be here.</Box>
          <Outlet context={data} />
        </>
      )}
    </Stack>
  );
};

export default CardPage;
