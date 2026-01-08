import { useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {
  Smartphone,
  AccountCircle,
  Language,
  SupportAgent,
} from "@mui/icons-material";
import CssBaseline from "@mui/material/CssBaseline";
import Button from "@mui/material/Button";
import { IconButton } from "@mui/material";
import Container from "@mui/material/Container";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";

const isSignedIn = true;
const user = "John Doe";

// I HAVE NO IDEA WHAT AM DOING

function AppBarComponent() {
  return (
    <AppBar component="nav" position="static" sx={{ boxShadow: 2 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h2" component="h1" fontWeight="bold" sx={{}}>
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
          <IconButton size="small" color="inherit">
            <SupportAgent fontSize="large" />
          </IconButton>
          {isSignedIn ? (
            <>
              <Typography
                variant="h6"
                component="span"
                sx={{ flexGrow: 1, fontWeight: "bold" }}
              ></Typography>

              <IconButton size="small" color="inherit">
                <AccountCircle fontSize="large" />
              </IconButton>
            </>
          ) : (
            <Button variant="contained" disableElevation color="error">
              Sign In
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

function PromoBanner() {
  return (
    <Box
      borderRadius={2}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: 5,
        flex: 1,
        minHeight: "30vh",
        minWidth: { xs: "100%", md: "300px" },
        backgroundColor: "grey",
      }}
    >
      <Typography variant="h5" component="span" fontWeight="bold">
        Some Promo
      </Typography>
      {/* <img src=''></img> */}
    </Box>
  );
}

function StatsContainer() {
  return (
    <>
      <Box
        className="data-header"
        sx={{
          display: "inline-flex",
          gap: 1,
          width: "100%",
          alignItems: "center",
        }}
      >
        <Language />
        <Typography variant="h6" component="span" fontWeight="bold">
          Data Aktif
        </Typography>
      </Box>
      <Box className="data-container">
        <Box
          className="data-stats"
          sx={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            paddingLeft: 4,
            alignItems: "end",
          }}
        >
          <Box gap={1} sx={{ display: "flex", alignItems: "end" }}>
            <Typography variant="h6" component="span" fontWeight="bold">
              23 GB
            </Typography>
            <Typography variant="h6" component="span" fontWeight="bold">
              / 30 GB
            </Typography>
          </Box>
          <Typography variant="h7" component="span" fontWeight="bold">
            30 Hari
          </Typography>
        </Box>
      </Box>
    </>
  );
}

function UserStats() {
  return (
    <Container
      className="user-stats-container"
      maxWidth="xl"
      sx={{
        background: "lightgrey",
        borderRadius: 2,
        boxShadow: 5,
        gap: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-evenly",
        flex: 1,
        minWidth: { md: "500px" },
        maxWidth: { sm: "600px" },
        minHeight: "30vh",
        padding: 2,
      }}
    >
      <Container
        className="header-container"
        disableGutters={true}
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          height: "40%",
        }}
      >
        <Box
          className="welcome-user"
          sx={{
            // height: "40%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
          }}
        >
          <Typography variant="h6" component="span">
            Selamat datang,
          </Typography>
          <Typography variant="h6" component="span" fontWeight="bold">
            {user}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <Box
            className="pulsa-header"
            sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
          >
            <Smartphone />
            <Typography variant="h7" component="span" fontWeight="bold">
              Pulsa
            </Typography>
          </Box>
          <Box className="pulsa-stats">
            <Typography component="span" fontWeight="bold">
              Rp 25.000
            </Typography>
          </Box>
        </Box>
      </Container>

      <Box
        className="stats-container"
        sx={{
          height: "60%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <StatsContainer />
      </Box>
    </Container>
  );
}
// {isLoading ? (
//         <p>Home Page</p>
//       ) : (
//         <Stack spacing={1}>
//           {/* For variant="text", adjust the height via font-size */}
//           <Skeleton variant="text" sx={{ fontSize: "1rem" }} />

//           {/* For other variants, adjust the size with `width` and `height` */}
//           <Skeleton variant="circular" width={40} height={40} />
//           <Skeleton variant="rectangular" width={210} height={60} />
//           <Skeleton variant="rounded" width={210} height={60} />
//         </Stack>
//       )}
function boneLoader() {
  return (
    <Stack spacing={1}>
      <Skeleton variant="rectangular" width={210} height={210} />
      <Skeleton variant="rectangular" width={210} height={210} />
      <Skeleton variant="rectangular" width={210} height={210} />
    </Stack>
  );
}

function PulsaList() {
  const isLoading = true;

  return isLoading ? boneLoader() : <Typography>Loading Pulsa Data</Typography>;
}

function PaketDataList() {
  return <Typography>Loading Paket Data</Typography>;
}

function MarketTabs() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{}}>
      <Container maxWidth="lg" sx={{ paddingBottom: 2 }}>
        <Typography
          variant="h6"
          component="h2"
          fontWeight="bold"
          sx={{ marginBottom: 2 }}
        >
          Pilih Paket Data & Pulsa
        </Typography>

        <Tabs
          aria-label="market tabs"
          value={value}
          onChange={handleChange}
          justifyContent="center"
          variant="fullWidth"
          sx={{
            fontWeight: "bold",
          }}
        >
          <Tab
            label={
              <Typography
                fontWeight="bold"
                fontSize="1.2rem"
                onChange={handleChange}
              >
                Paket Data
              </Typography>
            }
          />
          <Tab
            label={
              <Typography
                fontWeight="bold"
                fontSize="1.2rem"
                onChange={handleChange}
              >
                Pulsa
              </Typography>
            }
          />
        </Tabs>
      </Container>
      {/*market list */}
      <Container>
        {value === 0 && (
          <Box sx={{ py: 3 }}>
            <PaketDataList />
          </Box>
        )}
        {value === 1 && (
          <Box sx={{ py: 3 }}>
            <PulsaList />
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default function Home() {
  return (
    <>
      <CssBaseline />
      <Box
        className="app-bar"
        sx={{
          flexGrow: 1,
          width: "100%",
          padding: 0,
          margin: 0,
        }}
      >
        <AppBarComponent />
      </Box>

      <Container
        className="dashboard-container"
        maxWidth="lg"
        sx={{
          marginTop: 2,
          marginBottom: 2,
          paddingTop: 2,
          paddingBottom: 2,
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "row" },
          gap: 2,
          justifyContent: "center",
          alignItems: "stretch",
          minHeight: "30vh",
          maxHeight: "63vh",
        }}
      >
        <UserStats />
        <PromoBanner />
      </Container>

      <MarketTabs />
    </>
  );
}
