import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { Language, Call, MoreTime, Sms, Smartphone } from "@mui/icons-material";

function InternetTag({ data, validity }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        width: "100%",
      }}
    >
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Language fontSize="medium" color="action" />
        <Typography variant="h6">Internet</Typography>
      </Stack>
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Typography variant="h6" fontWeight="bold">
          {data || "0"} GB
        </Typography>
        <Typography variant="body1" fontWeight="bold">
          {validity || "0"} Hari
        </Typography>
      </Stack>
    </Box>
  );
}
function VoiceTag({ data }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        width: "100%",
      }}
    >
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Call fontSize="medium" color="action" />
        <Typography variant="h6">Voice</Typography>
      </Stack>
      <Typography variant="h6" fontWeight="bold">
        {data || "0"} Menit
      </Typography>
    </Box>
  );
}
function SmsTag({ data }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        width: "100%",
      }}
    >
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Sms fontSize="medium" color="action" />
        <Typography variant="h6">SMS</Typography>
      </Stack>
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Typography variant="h6" fontWeight="bold">
          {data || "0"} Pesan
        </Typography>
      </Stack>
    </Box>
  );
}
function LifetimeTag({ data }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        width: "100%",
      }}
    >
      <Stack direction="row" gap={2} alignItems={"center"}>
        <MoreTime fontSize="medium" color="action" />
        <Typography variant="h6">Tambah Masa Aktif</Typography>
      </Stack>
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Typography variant="h6" fontWeight="bold">
          {data || "0"} hari
        </Typography>
      </Stack>
    </Box>
  );
}
function CreditTag({ data }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        width: "100%",
      }}
    >
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Smartphone fontSize="medium" color="action" />
        <Typography variant="h6">Pulsa</Typography>
      </Stack>
      <Stack direction="row" gap={2} alignItems={"center"}>
        <Typography variant="h6" fontWeight="bold">
          Rp. {parseInt(data).toLocaleString("id-ID")}
        </Typography>
      </Stack>
    </Box>
  );
}

export { InternetTag, VoiceTag, SmsTag, LifetimeTag, CreditTag };
