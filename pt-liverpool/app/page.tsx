"use client";
import Box from "@mui/material/Box";
import GridList from "@/app/components/GridList";
import ClientP from "@/app/Client";

export default function Home() {
  return (
    <>
      <Box>
        <ClientP>
          <GridList />
        </ClientP>
      </Box>
    </>
  );
}
