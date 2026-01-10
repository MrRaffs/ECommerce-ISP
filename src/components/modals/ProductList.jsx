import { useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Chip from "@mui/material/Chip";
import axios from "axios";

import ProductCard from "./ProductCard";

function FilterButtons() {
  const [filter, setFilter] = useState("semua");

  const handleChange = (newFilter) => {
    setFilter(newFilter);
  };
  const filters = [
    { value: "semua", label: "Semua" },
    { value: "data", label: "Bulanan" },
    { value: "voice", label: "Mingguan" },
    { value: "sms", label: "Harian" },
  ];
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1,
        flexWrap: "nowrap",
        justifyContent: "flex-start",
        overflowX: "auto",
        overflowY: "hidden",
        width: "100%",
        pb: 1,
      }}
    >
      {filters.map((f) => (
        <Chip
          key={f.value}
          label={f.label}
          onClick={() => handleChange(f.value)}
          color={filter === f.value ? "primary" : "default"}
          variant={filter === f.value ? "filled" : "outlined"}
          sx={{ borderRadius: "1rem", px: 2 }}
        />
      ))}
    </Box>
  );
}

function boneLoader() {
  return Array.from(Array(4)).map((_, index) => (
    <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
      <Skeleton
        variant="rectangular"
        minWidth={150}
        height={200}
        sx={{ borderRadius: 2 }}
      />
    </Grid>
  ));
}

export default function PackageList({ type }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async (type) => {
      try {
        const sortCredit = type === "credit" ? "&_sort=price&_order=asc" : "";
        const response = await axios.get(
          `http://localhost:3000/packages?type=${type}${sortCredit}`
        );
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts(type);
  }, [type]);
  return (
    <>
      {type === "data" && (
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <FilterButtons />
        </Box>
      )}
      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 12, md: 16 }}
      >
        {isLoading ? (
          boneLoader()
        ) : (
          <Grid container width="100%" spacing={2}>
            {products.map((product) => (
              <Grid key={product.id} size={{ xs: 2, sm: 4, md: 4 }}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        )}
      </Grid>
    </>
  );
}
