import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Color } from "@/constants/theme";
import { useRouter } from "expo-router";

const Logo = () => {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.push("/")}
      style={styles.logoContainer}
    >
      <View style={styles.logoView}>
        <Text style={styles.logoText}>P</Text>
      </View>
      <View style={styles.logoView}>
        <Text style={styles.logoText}>N</Text>
      </View>
      <View style={styles.logoView}>
        <Text style={styles.logoText}>S</Text>
      </View>
    </TouchableOpacity>
  );
};

export default Logo;

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoView: {
    backgroundColor: Color.black,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 3,
    marginLeft: 5,
  },
  logoText: {
    color: Color.white,
    fontWeight: "700",
    fontSize: 20,
  },
});
