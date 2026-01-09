import { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

import ProductDetail from "./ProductDetail";

export default function ProductCard({ product }) {
  const [selectedProduct, setSelectedProduct] = useState(null); // Holds the item object

  const handleCardClick = (product) => {
    setSelectedProduct(product);
  };

  const handleClose = () => {
    setSelectedProduct(null);
  };

  const { type, name, price, validity, data, credit } = {
    ...product,
  };

  return (
    <>
      <Card sx={{ minWidth: 150, boxShadow: 3, borderRadius: 2 }}>
        <CardActionArea
          onClick={() => {
            handleCardClick(product);
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              alignItems: "flex-start",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 150,
              backgroundColor: "primary.main",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Typography
                variant="h4"
                component="h4"
                fontWeight="bold"
                color="white"
              >
                {type === "data" ? `${data} GB` : `${name}`}
              </Typography>
              <Typography variant="h6" component="h5" color="white">
                {type === "data" ? `${validity} Hari` : ``}
              </Typography>
            </Box>
            <Typography
              variant="subtitle2"
              component="span"
              fontWeight="bold"
              color="white"
            >
              {type === "data"
                ? `${name}`
                : `Pulsa ${credit.toLocaleString("id-ID")}`}
            </Typography>
          </CardContent>
          <CardContent>
            <Typography variant="subtitle1" component="span" fontWeight="bold">
              Rp {price.toLocaleString("id-ID")}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      <ProductDetail
        product={selectedProduct}
        open={Boolean(selectedProduct)}
        onClose={handleClose}
      />
    </>
  );
}
