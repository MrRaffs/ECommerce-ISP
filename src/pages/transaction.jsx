import { useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import axios from "axios";
import { useAuth } from "../hooks/useAuth";

import {
  InternetTag,
  VoiceTag,
  SmsTag,
  LifetimeTag,
  CreditTag,
} from "../components/DataTags";

export default function Transaction() {
  const { user } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product;
  const { id, name, price, validity, data, credit, voice, sms, lifetime } = {
    ...product,
  };

  const [loading, setLoading] = useState(false);

  // Jika user masuk ke halaman ini tanpa memilih produk, balikkan ke home
  if (!product) {
    console.warn("Akses transaksi tanpa data produk, mengalihkan...");
    return <Navigate to="/home" />;
  }

  const handlePayment = async (credit) => {
    if (credit < price) {
      alert("Pulsa tidak cukup untuk melakukan transaksi.");
      return;
    }

    setLoading(true);
    // const transactionData = {
    //   id: `TRX-${Date.now()}`,
    //   userId: localStorage.getItem("userId") || "guest",
    //   packageName: name,
    //   price: price,
    //   targetPhone: phoneNumber,
    //   status: "Success",
    //   createdAt: new Date().toISOString(),
    // };

    //   try {
    //     // POST ke endpoint transactions di json-server
    //     await axios.post("http://localhost:3000/transactions", transactionData);

    //     alert("Pembayaran Berhasil!");
    //     // Setelah berhasil, arahkan ke halaman Profile atau Riwayat
    //     navigate("/profile");
    //   } catch (error) {
    //     console.error("Transaksi gagal:", error);
    //     alert("Terjadi kesalahan saat memproses transaksi.");
    //   } finally {
    //     setLoading(false);
    //   }
  };

  return (
    <Container maxWidth="xs" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, display: "flex", alignItems: "center" }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" fontWeight="bold">
          Konfirmasi Pembayaran
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{ p: 3, border: "1px solid #E0E0E0", borderRadius: 4 }}
      >
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Rincian Pesanan
        </Typography>
        <Typography variant="h6" fontWeight="bold" sx={{ color: "#002D5F" }}>
          {name}
        </Typography>
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ color: "primary.main", mt: 1, mb: 2 }}
        >
          Rp {price.toLocaleString("id-ID")}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={3}>
          <Box>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Nomor Handphone
            </Typography>
            <Typography
              variant="h5"
              fontWeight="bold"
              color="text.secondary"
              gutterBottom
            >
              {user.phone || "08xxxxxxxx"}
            </Typography>
          </Box>

          <Stack direction="column" alignItems="start" gap={1}>
            {data && <InternetTag data={data} validity={validity} />}
            {voice && <VoiceTag data={voice} />}
            {sms && <SmsTag data={sms} />}
            {credit && <CreditTag data={credit} />}
            {lifetime && <LifetimeTag data={lifetime} />}
          </Stack>

          <Box sx={{ bgcolor: "primary.main", p: 2, borderRadius: 2 }}>
            <Typography
              variant="caption"
              color="primary.contrastText"
              sx={{ fontWeight: "bold" }}
            >
              Pastikan paket yang dibeli sesuai. Transaksi yang sudah diproses
              tidak dapat dibatalkan.
            </Typography>
          </Box>

          <Button
            fullWidth
            variant="contained"
            size="large"
            disabled={loading}
            onClick={handlePayment}
            sx={{
              bgcolor: "primary.main",
              borderRadius: 10,
              py: 1.5,
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "1rem",
              "&:hover": { bgcolor: "primary.main" },
            }}
          >
            {loading ? "Memproses..." : "Bayar Sekarang"}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
