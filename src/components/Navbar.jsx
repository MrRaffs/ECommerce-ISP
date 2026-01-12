import { AccountCircle, HeadsetMic, Search } from "@mui/icons-material";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

import Profile from "../pages/profile.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  return (
    <AppBar
      component="nav"
      position="static"
      sx={{
        backgroundColor: "primary.contrastText",
        color: "primary.main",
        boxShadow: 0,
        paddingX: { sm: "0.5rem", md: "1.5rem", lg: "2rem" },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          paddingY: "0.8rem",
        }}
      >
        <Typography
          component="h1"
          fontWeight="bold"
          onClick={() => navigate("/home")}
          sx={{
            fontSize: { xs: "2rem", md: "3rem" },
            "&:hover": { cursor: "pointer" },
          }}
        >
          D~Link
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            direction: "row",
            gap: 1,
          }}
        >
          {/* <IconButton size="small" color="inherit">
            <Search  sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}  />
          </IconButton> */}
          <IconButton size="small" color="inherit">
            <HeadsetMic sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }} />
          </IconButton>
          {isAuthenticated ? (
            <>
              <Typography
                variant="h6"
                component="span"
                sx={{ flexGrow: 1, fontWeight: "bold" }}
              ></Typography>

              <IconButton
                size="small"
                color="inherit"
                onClick={() => {
                  navigate("/profile");
                }}
              >
                <AccountCircle
                  sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}
                />
              </IconButton>
            </>
          ) : (
            <Button
              variant="contained"
              disableElevation
              bgColor="primary.main"
              onClick={() => navigate("/login")}
              sx={{
                borderRadius: 10,
                fontWeight: "bold",
                px: 2.5,
                py: 1.2,
                fontSize: "1rem",
              }}
            >
              Sign In
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
