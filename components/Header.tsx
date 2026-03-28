import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Logo from "./Logo";
import { Color } from "@/constants/theme";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

interface Props {
  icon?: boolean;
}

const Header = ({ icon }: Props) => {
  const router = useRouter();
  const { user } = useAuth();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      // Optionally navigate to home or do nothing
      router.push("/");
    }
  };
  return (
    <SafeAreaView>
      <StatusBar backgroundColor={Color.gray} barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.backButton}>
          {icon ? (
            <TouchableOpacity onPress={handleBack}>
              <Ionicons name="arrow-back" size={24} />
            </TouchableOpacity>
          ) : (
            <Text style={styles.backButtonText}>News</Text>
          )}
        </View>
        <Logo />
        <TouchableOpacity
          onPress={async () => {
            if (user) {
              await signOut(auth);
              router.replace("/signin");
              return;
            }
            router.push("/signin");
          }}
          style={styles.signInView}
        >
          <Text style={styles.signInText}>{user ? "Sign out" : "Sign in"}</Text>
          <Ionicons name="person" size={16} color={Color.black} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 0.5,
    borderBlockColor: Color.black,
  },
  backButton: {},
  backButtonText: {
    fontWeight: "600",
    textTransform: "uppercase",
  },
  signInText: {
    fontWeight: "500",
    marginRight: 5,
  },
  signInView: {
    flexDirection: "row",
    alignItems: "center",
  },
});
