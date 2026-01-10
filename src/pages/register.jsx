import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import Link from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import MuiCard from "@mui/material/Card";
import { styled } from "@mui/material/styles";

import { useAuth } from "../hooks/useAuth.jsx";
import OtpModal from "../components/modals/OtpModal";
import ForgotPassword from "../components/modals/ForgotPassword";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  borderRadius: 10,
  margin: "auto",
  [theme.breakpoints.up("sm")]: {
    maxWidth: "450px",
  },
  boxShadow:
    "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
  ...theme.applyStyles("dark", {
    boxShadow:
      "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
  }),
}));

const SignUpContainer = styled(Stack)(({ theme }) => ({
  // height: "calc((1 - var(--template-frame-height, 0)) * 100dvh)",
  minHeight: "100vh",
  padding: theme.spacing(2),
  overflow: "auto",
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(4),
  },
  "&::before": {
    content: '""',
    display: "block",
    position: "absolute",
    zIndex: -1,
    inset: 0,
    backgroundImage:
      "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
    backgroundRepeat: "no-repeat",
    ...theme.applyStyles("dark", {
      backgroundImage:
        "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
    }),
  },
}));

export default function Register() {
  const [nameError, setNameError] = useState(false);
  const [nameErrorMessage, setNameErrorMessage] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [phoneErrorMessage, setPhoneErrorMessage] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");

  const [otpOpen, setOtpOpen] = useState(false);
  const [tempUser, setTempUser] = useState(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleForgotSubmit = (event) => {
    event.preventDefault();
    // another stuff I didn't implement yet
    handleClose();
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleOtpSuccess = async () => {
    if (tempUser) {
      await handleRegister(tempUser);
    }
  };

  const handleRegister = async (formData) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/users",
        formData
      );
      if (response.status === 201) {
        login(response.data); //new ID included
        setOtpOpen(false);
        navigate("/login");
      }
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateInputs()) {
      return;
    }
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate() + 90);
    let phoneInput = event.target.phone.value;
    if (phoneInput.startsWith("0")) {
      phoneInput = "+62" + phoneInput.slice(1);
    }

    const formData = {
      name: event.target.name.value,
      email: event.target.email.value,
      phone: phoneInput,
      password: event.target.password.value,
      credit: 0,
      simExpiry: currentDate.toISOString(),
      packageAmount: 0,
      activePackageId: null,
      packageExpiry: null,
    };
    setTempUser(formData);
    setOtpOpen(true);
    // handleRegister(JSON.stringify(formData));
  };

  const validateInputs = () => {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const phone = document.getElementById("phone");

    let isValid = true;
    if (!name.value || !/^[a-zA-Z\s'.]{2,}$/.test(name.value)) {
      setNameError(true);
      setNameErrorMessage("Please enter a valid name.");
      isValid = false;
    } else {
      setNameError(false);
      setNameErrorMessage("");
    }

    if (!email.value || !/\S+@\S+\.\S+/.test(email.value)) {
      setEmailError(true);
      setEmailErrorMessage("Please enter a valid email address.");
      isValid = false;
    } else {
      setEmailError(false);
      setEmailErrorMessage("");
    }

    if (!password.value || password.value.length < 6) {
      setPasswordError(true);
      setPasswordErrorMessage("Password must be at least 6 characters long.");
      isValid = false;
    } else {
      setPasswordError(false);
      setPasswordErrorMessage("");
    }

    if (!phone.value || !/^(\+628|08)\d{7,11}$/.test(phone.value)) {
      setPhoneError(true);
      setPhoneErrorMessage("Please enter a valid phone number.");
      isValid = false;
    } else {
      setPhoneError(false);
      setPhoneErrorMessage("");
    }

    return isValid;
  };

  return (
    <>
      <CssBaseline enableColorScheme />
      <SignUpContainer direction="column" justifyContent="space-between">
        <Box
          sx={{
            position: "fixed",
            top: "1rem",
            right: "1rem",
            maxHeight: "sm",
          }}
        />
        <Card variant="outlined">
          <Box textAlign={"center"}>
            <Button
              variant="text"
              textAlign="center"
              fullWidth={false}
              onClick={() => navigate("/home")}
              sx={{
                padding: 0,
                fontSize: { xs: "2rem", md: "3rem" },
                fontWeight: "bold",
                color: "primary.main",
                "&:hover": { backgroundColor: "transparent" },
              }}
            >
              D~Link
            </Button>
          </Box>
          <Typography
            component="h1"
            fontWeight="bold"
            variant="h4"
            sx={{ width: "100%", fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
          >
            Sign up
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              gap: 2,
            }}
          >
            <FormControl>
              <FormLabel htmlFor="name">Nama Lengkap</FormLabel>
              <TextField
                error={nameError}
                helperText={nameErrorMessage}
                id="name"
                type="name"
                name="name"
                placeholder="Jane Doe"
                autoComplete="name"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={emailError ? "error" : "primary"}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="email">Email</FormLabel>
              <TextField
                error={emailError}
                helperText={emailErrorMessage}
                id="email"
                type="email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={emailError ? "error" : "primary"}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="phone">Phone Number</FormLabel>
              <TextField
                error={phoneError}
                helperText={phoneErrorMessage}
                name="phone"
                placeholder="+62"
                defaultValue="+62"
                type="tel"
                id="phone"
                autoComplete="current-phone"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={phoneError ? "error" : "primary"}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Password</FormLabel>
              <TextField
                error={passwordError}
                helperText={passwordErrorMessage}
                name="password"
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="current-password"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={passwordError ? "error" : "primary"}
              />
            </FormControl>
            <ForgotPassword
              open={open}
              handleClose={handleClose}
              handleSubmit={handleForgotSubmit}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ borderRadius: 2 }}
            >
              Sign Up
            </Button>
          </Box>
          <Link
            component="button"
            type="button"
            onClick={handleClickOpen}
            variant="body2"
            sx={{ alignSelf: "center" }}
          >
            Lupa password?
          </Link>
          <Divider>or</Divider>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography sx={{ textAlign: "center" }}>
              Sudah memiliki akun?{" "}
              <Link href="/login/" variant="body2" sx={{ alignSelf: "center" }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Card>
        <OtpModal
          open={otpOpen}
          handleClose={() => setOtpOpen(false)}
          onSuccess={handleOtpSuccess}
        />
      </SignUpContainer>
    </>
  );
}
