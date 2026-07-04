import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Kitchen() {
  const [orders, setOrders] = useState([
    {
      id: "#1001",
      table: "T01",
      items: "🍔 Burger x2\n🍟 Fries x1",
      status: "Pending",
    },
    {
      id: "#1002",
      table: "T02",
      items: "🥤 Coke x2",
      status: "Preparing",
    },
  ]);

  function updateStatus(index: number) {
    const updated = [...orders];

    if (updated[index].status === "Pending") {
      updated[index].status = "Preparing";
    } else if (updated[index].status === "Preparing") {
      updated[index].status = "Ready";
    }

    setOrders(updated);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>👨‍🍳 Kitchen</Text>

      {orders.map((order, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.orderNo}>{order.id}</Text>

          <Text style={styles.table}>
            🍽 Table : {order.table}
          </Text>

          <Text style={styles.items}>
            {order.items}
          </Text>

          <Text
            style={[
              styles.status,
              order.status === "Ready"
                ? styles.ready
                : order.status === "Preparing"
                ? styles.preparing
                : styles.pending,
            ]}
          >
            {order.status}
          </Text>

          {order.status !== "Ready" && (
            <TouchableOpacity
              style={styles.button}
              onPress={() => updateStatus(index)}
            >
              <Text style={styles.buttonText}>
                Next Status
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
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
    fontSize: 30,
    fontWeight: "bold",
    color: "#0A84FF",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  orderNo: {
    fontSize: 22,
    fontWeight: "bold",
  },

  table: {
    fontSize: 18,
    marginTop: 8,
  },

  items: {
    fontSize: 17,
    marginTop: 10,
    lineHeight: 26,
  },

  status: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
  },

  pending: {
    color: "red",
  },

  preparing: {
    color: "orange",
  },

  ready: {
    color: "green",
  },

  button: {
    marginTop: 15,
    backgroundColor: "#0A84FF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});