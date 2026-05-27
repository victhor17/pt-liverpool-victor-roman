"use client";
import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import Slide from "@mui/material/Slide";
import { TransitionProps } from "@mui/material/transitions";

import { tProduct } from "@/app/utils/types";

import Link from "next/link";

import { useQuery } from "@tanstack/react-query";
import Skeleton from "@mui/material/Skeleton";
import { useEffect, useState } from "react";
import { getProductDetail } from "@/app/service/service";
import Box from "@mui/material/Box";
import CardProduct from "./CardProduct";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function FullScreenCard({ id }: { id: number }) {
  const [product, setProduct] = useState<tProduct>({
    image: "",
    title: "",
    category: "",
    price: 0,
    rating: { count: 0, rate: "" },
    id: 0,
    description: "",
  });

  const { data, status } = useQuery({
    queryKey: ["product"],
    queryFn: async () => await getProductDetail(id),
  });

  useEffect(() => {
    if (status === "success") setProduct(data);
    console.log(data);
  }, [status]);

  if (status === "pending") {
    return (
      <>
        <Skeleton />
        <Skeleton />
        <Skeleton />
      </>
    );
  }

  if (status === "error") {
    return (
      <>
        <Box>Error al cargar la página</Box>
      </>
    );
  }

  return (
    <Box>
      <Dialog
        fullScreen
        open={true}
        onClose={() => {}}
        slots={{
          transition: Transition,
        }}
      >
        <AppBar sx={{ position: "relative" }}>
          <Toolbar>
            <Link href={`/`}>
              <IconButton edge="start" color="inherit" aria-label="close">
                <CloseIcon />
              </IconButton>
            </Link>

            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              Detalle de producto
            </Typography>
          </Toolbar>
        </AppBar>
        <Box className="size-full flex justify-center">
          <CardProduct product={product} isDetailPage />
        </Box>
      </Dialog>
    </Box>
  );
}
