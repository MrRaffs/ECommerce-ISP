import { useNavigate } from "react-router-dom";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import Paper from "@mui/material/Paper";
import { useAuth } from "../hooks/useAuth";

import TransactionHistory from "../components/TransactionHistory";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, display: "flex", alignItems: "center" }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" fontWeight="bold">
          Profil Saya
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* LEFT: Profile Info */}
        <Grid item size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{ p: 3, border: "1px solid #eee", borderRadius: 4 }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <PersonIcon color="primary" />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Nama
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">
                    {user?.name || "-"}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <PhoneIcon color="primary" />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Nomor Telepon
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">
                    {user?.phone || "-"}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <EmailIcon color="primary" />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Email
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">
                    {user?.email || "-"}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 1 }} />

              <Button
                onClick={logout}
                fullWidth
                variant="outlined"
                color="error"
                sx={{
                  borderRadius: 10,
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Keluar
              </Button>
            </Box>
          </Paper>
        </Grid>
        <Grid item size={{ xs: 12, md: 8 }}>
          <Box width={"100%"}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
              Riwayat Transaksi
            </Typography>
            <Paper
              elevation={0}
              sx={{
                border: "1px solid #eee",
                borderRadius: 4,
                overflow: "hidden",
                width: "100%",
              }}
            >
              <TransactionHistory user={user} />
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
