import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function UploadProfilePhoto() {
  const [photo, setPhoto] = useState(null);

  const pickImage = async () => {
    let res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      base64: false,
    });

    if (!res.canceled) {
      setPhoto(res.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Profile Picture</Text>

      <Image
        source={
          photo ? { uri: photo } : require("../assets/samsung-S25-FE.png")
        }
        style={styles.avatar}
      />

      <TouchableOpacity style={styles.btn} onPress={pickImage}>
        <Text style={styles.btnText}>Choose Photo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", padding: 20 },
  title: { fontSize: 20, marginBottom: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60, backgroundColor: "#eee" },
  btn: {
    marginTop: 20,
    backgroundColor: "red",
    padding: 12,
    borderRadius: 10,
  },
  btnText: { color: "#fff", fontSize: 16 },
});
