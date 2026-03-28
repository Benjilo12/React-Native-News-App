import { Dimensions, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Color } from "@/constants/theme";
import { ActivityIndicator } from "react-native";
const { height } = Dimensions.get("window");

const Loader = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Color.blue} />
      <Text style={styles.text}>Loading...</Text>
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    height: height,
    alignItems: "center",
    backgroundColor: Color.white,
    paddingTop: 150,
  },
  text: {
    marginTop: 10,
    fontSize: 16,
    color: Color.gray,
  },
});
