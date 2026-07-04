import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Orders() {
  const orders = [
    {
      id: "#1001",
      table: "T01",
      items: "Burger x2, Fries x1",
      status: "Preparing",
    },
    {
      id: "#1002",
      table: "T02",
      items: "Coke x2",
      status: "Ready",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📋 Orders</Text>

      {orders.map((order, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.orderId}>{order.id}</Text>

          <Text style={styles.text}>🍽 Table: {order.table}</Text>

          <Text style={styles.text}>📦 {order.items}</Text>

          <Text
            style={[
              styles.status,
              order.status === "Ready"
                ? { color: "green" }
                : { color: "orange" },
            ]}
          >
            Status: {order.status}
          </Text>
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

  orderId: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  text: {
    fontSize: 16,
    marginBottom: 5,
  },

  status: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
  },
});