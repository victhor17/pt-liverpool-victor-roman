"use client";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import CardProduct from "@/app/components/CardProduct";
import { tProduct, tgridProps } from "@/app/utils/types";
import Skeleton from "@mui/material/Skeleton";

import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { getProductList } from "../service/service";

import { useGetData } from "@/app/hooks/getProducts";
import { useState } from "react";

const GridList = ({}) => {
  //const productsList =

  const { data, status } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => await getProductList("n"),
  });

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

  if (status === "success") console.log(data);

  return (
    <>
      <Box>
        <Grid container spacing={2}>
          {data?.map((product: tProduct, index) => {
            const { image, title, category, price, rating, id } = product;
            return (
              <Grid key={id + index} size={8}>
                <CardProduct
                  id={id}
                  image={image}
                  title={title}
                  category={category}
                  price={price}
                  rating={rating}
                />
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </>
  );
};

export default GridList;
