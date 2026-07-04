import { router } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MenuItem from "../../components/MenuItem";
import { menuItems } from "../../data/menu";

export default function QuickOrder() {
  const [selectedTable, setSelectedTable] = useState("T01");
  const [cart, setCart] = useState<
  {
    name: string;
    price: number;
    qty: number;
  }[]
>([]);
  const [total, setTotal] = useState(0);

  function addItem(name: string, price: number) {
  const existing = cart.find((item) => item.name === name);
  
  if (existing) {
    setCart(
      cart.map((item) =>
        item.name === name
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  } else {
    setCart([
      ...cart,
      {
        name,
        price,
        qty: 1,
      },
    ]);
  }

  setTotal(total + price);
}
function increaseQty(name: string, price: number) {
  setCart(
    cart.map((item) =>
      item.name === name
        ? { ...item, qty: item.qty + 1 }
        : item
    )
  );

  setTotal(total + price);
}

function decreaseQty(name: string, price: number) {
  const updated = cart
    .map((item) =>
      item.name === name
        ? { ...item, qty: item.qty - 1 }
        : item
    )
    .filter((item) => item.qty > 0);

  setCart(updated);
  setTotal(total - price);
}

function clearCart() {
  setCart([]);
  setTotal(0);
}

  return (
  <ScrollView
    style={styles.container}
    contentContainerStyle={{ paddingBottom: 40 }}
  >
      <Text style={styles.title}>🛒 Quick Order</Text>

      <Text style={styles.table}>
        Selected Table : {selectedTable}
      </Text>

      {/* Table Selection */}
      <View style={styles.tableGrid}>
        <TouchableOpacity
          style={[
            styles.tableButton,
            selectedTable === "T01" && styles.selectedTable,
          ]}
          onPress={() => setSelectedTable("T01")}
        >
          <Text style={styles.tableButtonText}>T01</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tableButton,
            selectedTable === "T02" && styles.selectedTable,
          ]}
          onPress={() => setSelectedTable("T02")}
        >
          <Text style={styles.tableButtonText}>T02</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tableButton,
            selectedTable === "T03" && styles.selectedTable,
          ]}
          onPress={() => setSelectedTable("T03")}
        >
          <Text style={styles.tableButtonText}>T03</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tableButton,
            selectedTable === "T04" && styles.selectedTable,
          ]}
          onPress={() => setSelectedTable("T04")}
        >
          <Text style={styles.tableButtonText}>T04</Text>
        </TouchableOpacity>
      </View>

      {menuItems.map((item) => (
  <MenuItem
    key={item.id}
    emoji={item.emoji}
    name={item.name}
    price={item.price}
    onPress={() => addItem(item.name, item.price)}
  />
))}

      {/* Cart Summary */}
      <Text style={styles.cartTitle}>Cart</Text>

      {cart.map((item, index) => (
  <View key={index} style={styles.cartRow}>

    <Text style={styles.cartItem}>
      {item.name} x{item.qty}
    </Text>

    <View style={{ flexDirection: "row" }}>

      <TouchableOpacity
        style={styles.qtyButton}
        onPress={() => decreaseQty(item.name, item.price)}
      >
        <Text style={styles.qtyText}>-</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.qtyButton}
        onPress={() => increaseQty(item.name, item.price)}
      >
        <Text style={styles.qtyText}>+</Text>
      </TouchableOpacity>

    </View>

  </View>
))}

      <Text style={styles.summary}>
        Items : {cart.length}
      </Text>

      <Text style={styles.total}>
        Total : RM {total.toFixed(2)}
      </Text>

      <TouchableOpacity
  style={{
    backgroundColor: "#DC3545",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  }}
  onPress={clearCart}
>
  <Text
    style={{
      color: "#fff",
      fontSize: 18,
      fontWeight: "bold",
    }}
  >
    🗑 Clear Cart
  </Text>
</TouchableOpacity>

      <TouchableOpacity
  style={styles.checkout}
  onPress={() =>
    router.push({
      pathname: "/checkout",
      params: {
        table: selectedTable,
        total: total.toString(),
        items: cart.length.toString(),
      },
    })
  }
>
  <Text style={styles.checkoutText}>Checkout</Text>
</TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0A84FF",
  },

  table: {
    fontSize: 18,
    marginBottom: 15,
    fontWeight: "600",
  },

  tableGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  tableButton: {
    width: "48%",
    backgroundColor: "#0A84FF",
    padding: 18,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },

  selectedTable: {
    backgroundColor: "#28A745",
  },

  tableButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  item: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },

  itemText: {
    fontSize: 18,
  },

  cartTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },

  cartItem: {
    fontSize: 17,
    marginBottom: 5,
  },

  summary: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
  },

  total: {
    fontSize: 22,
    fontWeight: "bold",
    color: "green",
    marginTop: 10,
    marginBottom: 20,
  },

  cartRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
},

qtyButton: {
  backgroundColor: "#0A84FF",
  width: 35,
  height: 35,
  borderRadius: 18,
  justifyContent: "center",
  alignItems: "center",
  marginLeft: 8,
},

qtyText: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 22,
},



  checkout: {
    backgroundColor: "#28A745",
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },
});