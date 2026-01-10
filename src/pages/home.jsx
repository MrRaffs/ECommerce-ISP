import { useState, useMemo } from "react";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Smartphone, Language } from "@mui/icons-material";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useAuth } from "../hooks/useAuth";

import PackageList from "../components/modals/ProductList";
import Navbar from "../components/Navbar";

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
        Promo Banner
      </Typography>
      {/* <img src=''></img> */}
    </Box>
  );
}

function UserStats({ data, daysLeft }) {
  const { name, credit, packageAmount, simExpiry } = { ...data };
  const daysUntilExpiry = daysLeft;
  return (
    <Container
      className="user-stats-container"
      maxWidth="xl"
      sx={{
        bgcolor: "primary.main",
        color: "primary.contrastText",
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
            justifyContent: "start",
          }}
        >
          <Typography variant="h6" component="span">
            Selamat datang,
          </Typography>
          <Typography variant="h6" component="span" fontWeight="bold">
            {name || "User"} !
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
              Rp {credit.toLocaleString("id-ID") || "0"}
            </Typography>
          </Box>
          <Box
            className="pulsa-header"
            sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
          ></Box>
          <Box className="pulsa-stats">
            <Typography variant="subtitle2" component="span" fontWeight="bold">
              Exp : {simExpiry ? new Date(simExpiry).toLocaleDateString() : "-"}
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
                {packageAmount ? `${packageAmount} GB` : "-"}
              </Typography>
            </Box>
            <Typography variant="h7" component="span" fontWeight="bold">
              {daysUntilExpiry ? `${daysUntilExpiry}  Hari` : ""}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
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
            <PackageList type={"data"} />
          </Box>
        )}
        {value === 1 && (
          <Box sx={{ py: 3 }}>
            <PackageList type={"credit"} />
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  const daysLeft = useMemo(() => {
    if (!user?.packageExpiry) return 0;
    const diff = new Date(user.packageExpiry) - new Date();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [user]);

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
        <Navbar />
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
        {isAuthenticated && <UserStats data={user} daysLeft={daysLeft} />}
        <PromoBanner />
      </Container>

      <MarketTabs />
    </>
  );
}
