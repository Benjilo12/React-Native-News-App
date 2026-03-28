import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { Color } from "@/constants/theme";
import Logo from "@/components/Logo";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { type Href, useRouter } from "expo-router";
const { width } = Dimensions.get("window");

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const onSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    try {
      setSubmitting(true);
      setErrorMessage("");
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/");
    } catch (error) {
      setErrorMessage("Sign in failed. Please check your credentials.");
      console.log("Sign in error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentView}>
        <Logo />
        <Text style={styles.signInText}>Sign in</Text>
        <View style={styles.inputView}>
          <TextInput
            placeholder="Email"
            placeholderTextColor={Color.darkGray}
            style={styles.inputStyle}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor={Color.darkGray}
            style={styles.inputStyle}
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />
          {!!errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
          <TouchableOpacity
            style={styles.buttonView}
            onPress={onSignIn}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color={Color.white} />
            ) : (
              <Text style={styles.buttonText}>Sign in</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.helpView}>
            <Text style={styles.helpText}>Need help signing in?</Text>
          </TouchableOpacity>
          <View style={{ paddingVertical: 10 }}>
            <Text style={styles.noAccountText}>
              Don&apos;t have PNS account?
            </Text>
            <TouchableOpacity onPress={() => router.push("/register" as Href)}>
              <Text style={[styles.helpText, { textAlign: "center" }]}>
                Register now
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Signin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  contentView: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  signInText: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 20,
  },
  inputView: {
    width: width - 30,
    paddingVertical: 20,
  },
  inputStyle: {
    borderBottomWidth: 0.5,
    borderBottomColor: Color.black,
    paddingHorizontal: 6,
    marginTop: 15,
    fontSize: 18,
    fontWeight: "500",
  },
  buttonView: {
    backgroundColor: Color.blue,
    paddingVertical: 10,
    marginTop: 20,
    borderRadius: 7,
  },
  buttonText: {
    color: Color.white,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    borderBottomColor: Color.black,
  },
  helpText: {
    color: Color.blue,
    fontWeight: "700",
    fontSize: 17,
    textDecorationLine: "underline",
  },
  helpView: {
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: Color.lighBlack,
  },
  noAccountText: {
    color: Color.black,
    fontWeight: "700",
    fontSize: 17,
    textAlign: "center",
  },
  errorText: {
    marginTop: 14,
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "600",
  },
});
