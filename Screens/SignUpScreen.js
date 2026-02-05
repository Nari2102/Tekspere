import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./SignUpScreenStyle";

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [hidePassword, setHidePassword] = useState(true);
  const [hideConfirmPassword, setHideConfirmPassword] = useState(true);

  // ERROR STATES
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPassError, setConfirmPassError] = useState("");

  // ⭐ NAME VALIDATION LIVE
  useEffect(() => {
    if (!name.trim()) {
      setNameError("Name cannot be empty.");
    } else if (!/^[A-Za-z ]+$/.test(name)) {
      setNameError("Name must contain only letters.");
    } else if (name.trim().split(" ").length < 2) {
      setNameError("Enter full name (first & last).");
    } else {
      setNameError("");
    }
  }, [name]);

  // ⭐ EMAIL VALIDATION LIVE (NO NUMBERS)
  useEffect(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setEmailError("Email cannot be empty.");
    } else if (/\d/.test(email)) {
      setEmailError("Email should NOT contain numbers.");
    } else if (!emailRegex.test(email)) {
      setEmailError("Enter a valid email address.");
    } else {
      setEmailError("");
    }
  }, [email]);

  // ⭐ PASSWORD VALIDATION LIVE
  useEffect(() => {
    const strongRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[a-z]).{8,}$/;

    if (!password.trim()) {
      setPasswordError("Password cannot be empty.");
    } else if (!strongRegex.test(password)) {
      setPasswordError(
        "Password must be 8+ chars, include uppercase, lowercase & number."
      );
    } else {
      setPasswordError("");
    }
  }, [password]);

  // ⭐ CONFIRM PASSWORD VALIDATION LIVE
  useEffect(() => {
    if (!confirmPassword.trim()) {
      setConfirmPassError("Please re-enter your password.");
    } else if (confirmPassword !== password) {
      setConfirmPassError("Passwords do NOT match.");
    } else {
      setConfirmPassError("");
    }
  }, [confirmPassword, password]);

  // --------------------------------------------------------
  // ⭐ FINAL SUBMIT
  // --------------------------------------------------------
  const handleSignUp = async () => {
    if (nameError || emailError || passwordError || confirmPassError) {
      Alert.alert("Invalid Form", "Please fix all errors before submitting.");
      return;
    }

    try {
      const response = await fetch("http://192.168.1.19:3010/users");
      const users = await response.json();

      const existing = users.find((u) => u.email === email);
      if (existing) {
        Alert.alert("User Exists", "Email already registered.");
        return;
      }

      const res = await fetch("http://192.168.1.19:3010/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: Date.now(),
          name,
          email,
          password,
        }),
      });

      if (res.ok) {
        Alert.alert("Success", "Account created!", [
          { text: "OK", onPress: () => navigation.navigate("SignIn") },
        ]);
      } else {
        Alert.alert("Error", "Unable to create account.");
      }
    } catch (e) {
      console.log(e);
      Alert.alert("Error", "Server not reachable.");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/image.png.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Sign Up</Text>

      {/* NAME */}
      <TextInput
        style={[
          styles.input,
          { borderColor: nameError ? "red" : "gray", borderWidth: 1 },
        ]}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />
      {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

      {/* EMAIL */}
      <TextInput
        style={[
          styles.input,
          { borderColor: emailError ? "red" : "gray", borderWidth: 1 },
        ]}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

      {/* PASSWORD */}
      <View
        style={[
          styles.passwordContainer,
          { borderColor: passwordError ? "red" : "gray", borderWidth: 1 },
        ]}
      >
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          value={password}
          secureTextEntry={hidePassword}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
          <Ionicons name={hidePassword ? "eye-off" : "eye"} size={20} />
        </TouchableOpacity>
      </View>
      {passwordError ? (
        <Text style={styles.errorText}>{passwordError}</Text>
      ) : null}

      {/* CONFIRM PASSWORD */}
      <View
        style={[
          styles.passwordContainer,
          { borderColor: confirmPassError ? "red" : "gray", borderWidth: 1 },
        ]}
      >
        <TextInput
          style={styles.passwordInput}
          placeholder="Confirm Password"
          value={confirmPassword}
          secureTextEntry={hideConfirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity
          onPress={() => setHideConfirmPassword(!hideConfirmPassword)}
        >
          <Ionicons
            name={hideConfirmPassword ? "eye-off" : "eye"}
            size={20}
          />
        </TouchableOpacity>
      </View>
      {confirmPassError ? (
        <Text style={styles.errorText}>{confirmPassError}</Text>
      ) : null}

      <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Already have an account?{" "}
        <Text
          style={styles.signinLink}
          onPress={() => navigation.navigate("SignIn")}
        >
          Sign In
        </Text>
      </Text>
    </View>
  );
}
