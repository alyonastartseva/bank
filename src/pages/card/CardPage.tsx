import React from "react";
import { Box, Stack } from "@mui/material";
import { Outlet, useParams } from "react-router-dom";

const CardPage = () => {
  const { cardId } = useParams();

  if (!cardId) {
    return <p>cardId required!</p>;
  }

  return (
    <Stack gap={"24px"}>
      <Box>Card widget with card id: {cardId} will be here.</Box>
      <Outlet />
    </Stack>
  );
};

export default CardPage;
