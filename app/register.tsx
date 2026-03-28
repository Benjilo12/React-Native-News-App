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
import {
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const onRegister = async () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password should be at least 6 characters.");
      return;
    }

    try {
      setSubmitting(true);
      setErrorMessage("");
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      // Per UX request: after registration, send user to login page to sign in manually.
      await signOut(auth);
      router.replace("/signin");
    } catch (error) {
      setErrorMessage("Registration failed. Please try again.");
      console.log("Register error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentView}>
        <Logo />
        <Text style={styles.titleText}>Create account</Text>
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
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor={Color.darkGray}
            style={styles.inputStyle}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          {!!errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
          <TouchableOpacity
            style={styles.buttonView}
            onPress={onRegister}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color={Color.white} />
            ) : (
              <Text style={styles.buttonText}>Register</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.signInLink}
            onPress={() => router.replace("/signin")}
          >
            <Text style={styles.helpText}>Already have an account? Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Register;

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
  titleText: {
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
  },
  helpText: {
    color: Color.blue,
    fontWeight: "700",
    fontSize: 16,
    textDecorationLine: "underline",
    textAlign: "center",
  },
  signInLink: {
    marginTop: 18,
  },
  errorText: {
    marginTop: 14,
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "600",
  },
});
