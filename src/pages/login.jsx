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
import axios from "axios";
import { useNavigate } from "react-router-dom";

import ForgotPassword from "../components/modals/ForgotPassword";
import OtpModal from "../components/modals/OtpModal";
import { useAuth } from "../hooks/useAuth";

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: "auto",
  borderRadius: 10,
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

const SignInContainer = styled(Stack)(({ theme }) => ({
  minHeight: "100vh",
  overflow: "auto",
  padding: theme.spacing(2),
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

export default function LogIn() {
  const [emailError, setEmailError] = useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [phoneErrorMessage, setPhoneErrorMessage] = useState("");

  const [isEmailLogin, setIsEmailLogin] = useState(false);
  const [open, setOpen] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const [tempUser, setTempUser] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleOtpSuccess = () => {
    if (tempUser) {
      login(tempUser);
      setOtpOpen(false);
      navigate("/home");
    }
  };

  const handleLogin = async (isEmailLogin, loginData) => {
    let query;
    if (isEmailLogin) {
      query = `email=${encodeURIComponent(
        loginData.email
      )}&password=${encodeURIComponent(loginData.password)}`;
    } else {
      let phoneInput = loginData.phone;
      if (phoneInput.startsWith("0")) {
        phoneInput = "+62" + phoneInput.slice(1);
      }
      query = `phone=${encodeURIComponent(phoneInput)}`;
    }

    const { data } = await axios.get(`http://localhost:3000/users?${query}`);

    if (data.length === 0) {
      isEmailLogin
        ? (setEmailError(true),
          setPasswordError(true),
          setEmailErrorMessage("Email atau password salah"))
        : (setPhoneError(true),
          setPhoneErrorMessage("Nomor telepon tidak terdaftar"));
    } else {
      setTempUser(data[0]);
      setOtpOpen(true);
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleForgotSubmit = (event) => {
    event.preventDefault();
    // some stuff that I didn't implement here
    handleClose();
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateInputs()) return;

    const formData = isEmailLogin
      ? {
          email: event.target.email.value,
          password: event.target.password.value,
        }
      : { phone: event.target.phone.value };

    handleLogin(isEmailLogin, formData);
  };

  const validateInputs = () => {
    let isValid = true;

    if (isEmailLogin) {
      const email = document.getElementById("email");
      const password = document.getElementById("password");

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
    } else {
      const phone = document.getElementById("phone");

      if (!phone.value) {
        setPhoneError(true);
        setPhoneErrorMessage("Phone number cannot be empty.");
        isValid = false;
      } else if (!/^(\+628|08)\d{7,11}$/.test(phone.value)) {
        setPhoneError(true);
        setPhoneErrorMessage("Please enter a valid phone number.");
        isValid = false;
      } else {
        setPhoneError(false);
        setPhoneErrorMessage("");
      }
    }

    return isValid;
  };

  return (
    <>
      <CssBaseline enableColorScheme />
      <SignInContainer
        className="signin-container"
        direction="column"
        justifyContent="space-between"
      >
        <Box
          sx={{
            position: "fixed",
            top: "1rem",
            right: "1rem",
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
          {/* <SitemarkIcon /> */}
          <Typography
            component="h1"
            fontWeight="bold"
            variant="h4"
            sx={{ width: "100%", fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
          >
            Sign in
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
            {isEmailLogin ? (
              <>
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
              </>
            ) : (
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
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              onClick={validateInputs}
              sx={{ my: 2, borderRadius: 2 }}
            >
              Sign in
            </Button>
            <ForgotPassword
              open={open}
              handleClose={handleClose}
              handleSubmit={handleForgotSubmit}
            />
          </Box>
          <Link
            component="button"
            type="button"
            onClick={handleClickOpen}
            variant="body2"
            sx={{ alignSelf: "center" }}
          >
            Forgot your password?
          </Link>
          <Divider>atau masuk dengan</Divider>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Button
              fullWidth
              variant="outlined"
              onClick={() => {
                setIsEmailLogin(!isEmailLogin);
              }}
              // startIcon={<FacebookIcon />}
              sx={{ borderRadius: 2 }}
            >
              {isEmailLogin ? "Nomor Telepon" : "Email"}
            </Button>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => alert("Fitur belum tersedia")}
              // startIcon={<GoogleIcon />}
              sx={{ borderRadius: 2 }}
            >
              Google
            </Button>
            <Typography sx={{ textAlign: "center" }}>
              Don&apos;t have an account?{" "}
              <Link
                href="/register/"
                variant="body2"
                sx={{ alignSelf: "center" }}
              >
                Sign up
              </Link>
            </Typography>
          </Box>
        </Card>
        <OtpModal
          open={otpOpen}
          handleClose={() => setOtpOpen(false)}
          onSuccess={handleOtpSuccess}
        />
      </SignInContainer>
    </>
  );
}
