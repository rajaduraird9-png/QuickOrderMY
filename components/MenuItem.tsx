import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  emoji: string;
  name: string;
  price: number;
  onPress: () => void;
};

export default function MenuItem({
  emoji,
  name,
  price,
  onPress,
}: Props) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Text style={styles.itemText}>
        {emoji} {name} - RM {price.toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
});