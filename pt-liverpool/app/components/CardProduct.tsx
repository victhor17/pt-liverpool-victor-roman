"use client";
import React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { tProduct } from "@/app/utils/types";
import Link from "next/link";

const CardProduct = ({
  product,
  isDetailPage,
}: {
  product: tProduct;
  isDetailPage?: boolean;
}) => {
  const { image, title, category, price, rating, id, description } = product;
  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia sx={{ height: 140 }} image={image} title="green iguana" />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Categoría: {category}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Rating: {rating?.rate}
          </Typography>

          {isDetailPage && (
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Descripción: {description}
            </Typography>
          )}
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Precio: $ {price}
          </Typography>
        </CardContent>
        <CardActions>
          {!isDetailPage && (
            <Link href={`/product/${id}`}>
              <Button size="small">Detalle</Button>
            </Link>
          )}
          {isDetailPage && (
            <Link href={`/`}>
              {" "}
              <Button size="small">Regresar a productos</Button>
            </Link>
          )}
        </CardActions>
      </Card>
    </>
  );
};

export default CardProduct;
