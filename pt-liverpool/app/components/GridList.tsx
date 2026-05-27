"use client";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import CardProduct from "@/app/components/CardProduct";
import { tProduct } from "@/app/utils/types";
import Skeleton from "@mui/material/Skeleton";

import { useQuery } from "@tanstack/react-query";
import { getProductList } from "../service/service";
import BasicSelect from "@/app/components/BasicSelect";
import { useEffect, useState } from "react";
import { orderBySelector } from "@/app/utils/utils";

const GridList = ({}) => {
  const [orderValue, setOrderValue] = useState<string>("");
  const [productList, setProductList] = useState<any[]>([]);
  const { data, status } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => await getProductList("n"),
  });

  useEffect(() => {
    setProductList(orderBySelector(orderValue, data));
  }, [orderValue]);

  useEffect(() => {
    if (status === "success") setProductList(data);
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
    <>
      <Box>
        <Box className="h-40">
          <BasicSelect value={orderValue} setvalue={setOrderValue} />
        </Box>
        <Grid
          container
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {productList?.map((product: tProduct, index: number) => {
            const { id, title } = product;
            return (
              <Grid key={id + index + title} size="auto">
                <CardProduct product={product} isDetailPage={false} />
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </>
  );
};

export default GridList;
