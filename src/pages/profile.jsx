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

export default function Profile() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleSignOut() {
    logout();
  }
  return (
    <Container maxWidth="xs" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, display: "flex", alignItems: "center" }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" fontWeight="bold">
          Profil Saya
        </Typography>
      </Box>
      <Button
        onClick={handleSignOut}
        fullWidth
        variant="contained"
        size="large"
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
        Keluar
      </Button>
    </Container>
  );
}
