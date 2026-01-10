import { useState } from "react";
import { TextField, Button, Modal, Box, Typography } from "@mui/material";
import Stack from "@mui/material/Stack";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "90%", sm: 400 },
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 4,
  textAlign: "center",
};

export default function OtpModal({ open, handleClose, onSuccess }) {
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [otpErrorMessage, setOtpErrorMessage] = useState(false);

  const handleVerify = () => {
    if (otp.length >= 4) {
      onSuccess();
    } else {
      setOtpErrorMessage("Masukkan minimal 4 digit OTP");
      setOtpError(true);
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6" fontWeight="bold">
          Masukkan Kode OTP
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Kode telah dikirimkan ke nomor Anda
        </Typography>

        <Stack spacing={2}>
          <TextField
            error={otpError}
            helperText={otpErrorMessage}
            color={otpError ? "error" : "primary"}
            fullWidth
            placeholder="0000"
            variant="outlined"
            type="text"
            value={otp}
            slotProps={{
              htmlInput: {
                style: {
                  textAlign: "center",
                  letterSpacing: "8px",
                  fontWeight: "bold",
                  fontSize: "24px",
                },
              },
            }}
            onChange={(e) => {
              //to limit digits only (2 hrs left idk if there is easier way)
              const value = e.target.value.replace(/\D/g, "").slice(0, 4);
              setOtp(value);
            }}
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleVerify}
            sx={{ borderRadius: 10, py: 1.5, fontWeight: "bold" }}
          >
            Verifikasi
          </Button>

          <Button
            variant="text"
            onClick={handleClose}
            sx={{ textTransform: "none" }}
          >
            Batal
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
}
