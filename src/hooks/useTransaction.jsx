import axios from "axios";
import { useAuth } from "./useAuth";
export const useTransaction = () => {
  const { user, setUser } = useAuth();

  const buyPackage = async (product) => {
    if (!user) return;
    if (user.credit < product.price) {
      alert("Pulsa tidak cukup untuk membeli paket");
      return;
    }
    const validityDays = parseInt(product.validity);
    const newExpiry = new Date();
    newExpiry.setDate(newExpiry.getDate() + validityDays);

    const updatedUser = {
      ...user,
      credit: user.credit - product.price,
      packageId: product.id,
      packageAmount: product.data, // Reset to full data
      packageExpiry: newExpiry.toISOString(),
    };
    try {
      const userPatch = await axios.patch(
        `http://localhost:3000/users/${user.id}`,
        updatedUser
      );
      if (userPatch.status === 200) {
        const transactionData = {
          userId: user.id,
          productId: product.id,
          //json-server expand not working somehow :(
          type: product.type,
          packageName: product.name,
          packageAmount: product.data,
          packageValidity: product.validity,
          packagePrice: product.price,
          date: new Date().toISOString(),
          status: "success",
        };

        const response = await axios.post(
          "http://localhost:3000/transactions",
          transactionData
        );
        if (response.status === 201) {
          setUser(updatedUser);
          alert("Pembelian berhasil!");
        }
      }
    } catch (error) {
      console.error("Error during transaction:", error);
      alert("Terjadi kesalahan saat memproses transaksi.");
      return;
    }
  };

  const buyCredit = async (product) => {
    if (!user) return;
    console.log(typeof user.credit, typeof product.credit);

    const newCredit = (user.credit || 0) + parseInt(product.credit);
    const currentExpiry = new Date(user.simExpiry);
    const newLifetimeDays = parseInt(product.lifetime || 0);
    currentExpiry.setDate(currentExpiry.getDate() + newLifetimeDays);

    const updatedUser = {
      ...user,
      credit: parseInt(newCredit),
      simExpiry: currentExpiry.toISOString(),
    };
    try {
      const userPatch = await axios.patch(
        `http://localhost:3000/users/${user.id}`,
        updatedUser
      );
      if (userPatch.status === 200) {
        const transactionData = {
          userId: user.id,
          productId: product.id,
          //json-server expand not working somehow :(
          type: product.type,
          packageName: product.name,
          packageAmount: product.credit,
          packagePrice: product.price,
          date: new Date().toISOString(),
          status: "success",
        };
        const response = await axios.post(
          "http://localhost:3000/transactions",
          transactionData
        );
        if (response.status === 201) {
          setUser(updatedUser);
          alert("Pembelian pulsa berhasil!");
        }
      }
    } catch (error) {
      console.error("Error during transaction:", error);
      alert("Terjadi kesalahan saat memproses transaksi.");
      return;
    }
  };
  return { buyPackage, buyCredit };
};
