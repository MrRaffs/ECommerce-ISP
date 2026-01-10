import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import Close from "@mui/icons-material/Close";
import {
  InternetTag,
  VoiceTag,
  SmsTag,
  LifetimeTag,
  CreditTag,
} from "../DataTags";

// use them directly

export default function ProductDetail({ product, open, onClose }) {
  const navigate = useNavigate();
  const onBuy = () => {
    console.log(`/transaction/${id}`);
    navigate("/transaction", { state: { product } });
  };
  const {
    id,
    type,
    name,
    price,
    validity,
    data,
    credit,
    voice,
    sms,
    lifetime,
    description,
  } = {
    ...product,
  };

  if (!product) {
    return null;
  }
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: "10px" } }}
    >
      <Box
        backgroundColor="primary.main"
        color="primary.contrastText"
        sx={{
          borderBottomRightRadius: "25px",
          borderBottomLeftRadius: "25px",
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 16, top: 16, zIndex: 1 }}
          color="inherit"
        >
          <Close />
        </IconButton>
        <DialogContent sx={{ p: 4 }}>
          <Box>
            <Typography
              variant="h6"
              component="div"
              gutterBottom
              fontWeight="bold"
            >
              {name || "-"}
            </Typography>
            <Stack direction="row" gap={2} mb={2} alignItems="center">
              <Typography
                variant="h4"
                component="div"
                gutterBottom
                fontWeight="800"
              >
                Rp {(price || 25000).toLocaleString("id-ID")}
              </Typography>
            </Stack>
            <Typography
              variant="body1"
              color="text.secondary"
              gutterBottom
            ></Typography>
          </Box>
        </DialogContent>
      </Box>
      <DialogContent>
        <Stack direction="column" alignItems="start" gap={1}>
          {data && <InternetTag data={data} validity={validity || ""} />}
          {voice && <VoiceTag data={voice} />}
          {sms && <SmsTag data={sms} />}
          {credit && <CreditTag data={credit} />}
          {lifetime && <LifetimeTag data={lifetime} />}
        </Stack>
        <Stack p={1} gap={1}>
          <Typography variant="h6" fontWeight={"bold"}>
            Tentang
          </Typography>
          {description && (
            <DialogContent
              sx={{
                maxHeight: "15vh",
                overflowY: "auto",
                padding: 0,
              }}
            >
              <Typography variant="body1">{description}</Typography>
              {type === "data" && (
                <>
                  <Typography variant="body1">
                    Bisa digunakan di semua Jaringan, 24 jam
                  </Typography>
                  <Typography variant="body1">
                    Pembelian lebih dari satu kali atau Paket Lainnya, sisa
                    kuota akan reset dan tergantikan oleh Paket yang terbaru.
                  </Typography>
                </>
              )}
            </DialogContent>
          )}
        </Stack>
        <Box sx={{ mt: 3, textAlign: "center" }}>
          <Button
            variant="contained"
            fullWidth
            onClick={onBuy}
            sx={{
              bgcolor: "primary.main",
              py: 1.5,
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "1rem",
              borderRadius: 10,
            }}
          >
            Beli
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
