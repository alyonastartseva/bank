import React from "react";
import { Divider } from "@mui/material";
import type { DividerProps } from "@mui/material/Divider/Divider";

const ListDivider = (props: DividerProps) => (
  <Divider {...props} sx={{ bgcolor: "var(--color-default-bg)" }} />
);

export default ListDivider;
