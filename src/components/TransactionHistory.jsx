import { useState, useEffect } from "react";
import Paper from "@mui/material/Paper";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import axios from "axios";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";

export default function TransactionHistory({ user }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        //I had no idea why this thing failed to sort when I add userId
        const response = await axios.get(
          `http://localhost:3000/transactions?userId=${user.id}&_sort=date&_order=desc`
        );
        setHistory(response.data);
      } catch {
        console.error("History fetch failed");
      }
    };
    fetchHistory();
  }, [user]);

  return (
    <List disablePadding>
      {history.length > 0 ? (
        history.map((item, index) => (
          <Box key={item.id}>
            <ListItem sx={{ py: 2 }}>
              <ListItemText
                primary={`${item.packageName}  ${
                  item.type === "data" ? `(${item.packageAmount} GB)` : ""
                }`}
                secondary={new Date(item.date).toLocaleString("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
                slotProps={{ primary: { fontWeight: "bold" } }}
              />
              <Box sx={{ textAlign: "right" }}>
                <Typography variant="body2" fontWeight="bold" color="primary">
                  Rp
                  {(item.packagePrice || item.amount || 0).toLocaleString()}
                </Typography>
                <Chip
                  label={item.status}
                  size="small"
                  color="success"
                  sx={{ mt: 0.5, fontSize: "0.7rem" }}
                />
              </Box>
            </ListItem>
            {index < history.length - 1 && <Divider />}
          </Box>
        ))
      ) : (
        <Box sx={{ p: 4, textAlign: "center" }}>
          <Typography color="text.secondary">Belum ada transaksi.</Typography>
        </Box>
      )}
    </List>
  );
}
