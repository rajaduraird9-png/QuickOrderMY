import { router, useLocalSearchParams } from "expo-router";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Checkout() {
  const { table, items, total } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💳 Checkout</Text>

      <Text style={styles.heading}>Order Summary</Text>

      <View style={styles.card}>
        <Text style={styles.text}>🍽 Table : {table}</Text>

        <Text style={styles.text}>📦 Items : {items}</Text>

        <Text style={styles.total}>
          💰 Total : RM {total}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/success")}
      >
        <Text style={styles.buttonText}>
          Confirm Order
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.back}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>
          ← Back
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#0A84FF",
    textAlign: "center",
    marginBottom: 25,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
  },

  text: {
    fontSize: 20,
    marginBottom: 12,
  },

  total: {
    fontSize: 24,
    fontWeight: "bold",
    color: "green",
    marginTop: 10,
  },

  button: {
    backgroundColor: "#28A745",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  back: {
    alignItems: "center",
  },

  backText: {
    color: "#0A84FF",
    fontSize: 18,
    fontWeight: "bold",
  },
});