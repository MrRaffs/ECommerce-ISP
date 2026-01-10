import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Container } from "@mui/material";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          textAlign: "center",
          gap: 2,
        }}
      >
        <Typography
          variant="h1"
          fontWeight="bold"
          color="primary"
          sx={{ fontSize: "6rem" }}
        >
          404
        </Typography>
        <Typography variant="h5" fontWeight="bold">
          Halaman Tidak Ditemukan
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </Typography>
        <Button
          onClick={() => navigate("/home")}
          variant="contained"
          size="large"
          sx={{
            borderRadius: 10,
            px: 6,
            py: 1.5,
            textTransform: "none",
            fontWeight: "bold",
          }}
        >
          Kembali ke Beranda
        </Button>
      </Box>
    </Container>
  );
}
