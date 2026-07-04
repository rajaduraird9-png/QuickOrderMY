import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Success() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>✅</Text>

      <Text style={styles.title}>Order Confirmed</Text>

      <Text style={styles.order}>Order No : #1001</Text>

      <Text style={styles.msg}>
        Order has been sent to Kitchen.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text style={styles.buttonText}>
          Back to Dashboard
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  icon: {
    fontSize: 70,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#28A745",
    marginTop: 20,
  },

  order: {
    fontSize: 22,
    marginTop: 20,
    fontWeight: "bold",
  },

  msg: {
    fontSize: 18,
    marginTop: 15,
    textAlign: "center",
    color: "#666",
  },

  button: {
    backgroundColor: "#0A84FF",
    padding: 18,
    borderRadius: 12,
    marginTop: 40,
    width: "100%",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});