import { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActionArea from "@mui/material/CardActionArea";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import ToggleButton, { toggleButtonClasses } from "@mui/material/ToggleButton";
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from "@mui/material/ToggleButtonGroup";
import { styled } from "@mui/material/styles";

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => {
  const radius = "0.5rem"; // shared radius for all buttons
  return {
    gap: "2rem",
    borderRadius: radius,
    [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
      {
        borderTopRightRadius: radius,
        borderBottomRightRadius: radius,
      },
    [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
      {
        borderTopLeftRadius: radius,
        borderBottomLeftRadius: radius,
        borderLeft: `1px solid ${(theme.vars || theme).palette.divider}`,
      },
    [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
      {
        borderLeft: `1px solid ${
          (theme.vars || theme).palette.action.disabledBackground
        }`,
      },
    [`& .${toggleButtonClasses.root}`]: {
      borderRadius: radius,
    },
  };
});

const isLoading = true;

function PackageData({ index }) {
  return (
    <Card sx={{ minWidth: 150, boxShadow: 3, borderRadius: 2 }}>
      <CardActionArea
        onClick={() => {
          console.log("Clicked");
        }}
      >
        <CardContent
          sx={{
            display: "flex",
            alignItems: "flex-start",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: 150,
            backgroundColor: "primary.main",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography
              variant="h4"
              component="span"
              fontWeight="bold"
              color="white"
            >
              30 GB
            </Typography>
            <Typography variant="h6" component="span" color="white">
              30 Hari
            </Typography>
          </Box>
          <Typography component="span" fontWeight="bold" color="white">
            Product {index}
          </Typography>
        </CardContent>
        <CardContent>
          <Typography>Rp. {25000}</Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

function FilterButtons() {
  const [filter, setFilter] = useState("semua");

  const handleChange = (event, newFilter) => {
    setFilter(newFilter);
  };
  return (
    <StyledToggleButtonGroup
      value={filter}
      color="primary"
      exclusive
      onChange={handleChange}
      aria-label="Filter Paket Data"
      sx={{ borderRadius: "2rem" }}
    >
      <ToggleButton value="semua">Semua</ToggleButton>
      <ToggleButton value="data">Bulanan</ToggleButton>
      <ToggleButton value="voice">Mingguan</ToggleButton>
      <ToggleButton value="sms">Harian</ToggleButton>
    </StyledToggleButtonGroup>
  );
}

function boneLoader() {
  return Array.from(Array(5)).map((_, index) => (
    <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
      <Skeleton
        variant="rectangular"
        minWidth={150}
        height={200}
        sx={{ borderRadius: 2 }}
      />
    </Grid>
  ));
}

export default function PackageList({ packageData }) {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
        <FilterButtons />
      </Box>
      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 12, md: 16 }}
      >
        {isLoading
          ? boneLoader()
          : Array.from(Array(10)).map((_, index) => (
              <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
                <PackageData index={index + 1} />
              </Grid>
            ))}
      </Grid>
    </>
  );
}
