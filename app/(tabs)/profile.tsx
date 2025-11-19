import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export const unstable_settings = {
  headerTitle: "Profile",
};

export default function ProfileScreen() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

    const fetchProfile = async () => {
      try {
        const token = await AsyncStorage.getItem('access_token');
        if (!token) {
          setError('No access token found');
          setLoading(false);
          return;
        }
        // Decode JWT to get user id
        const decoded: any = jwtDecode(token);
        const id = decoded.sub;
        if (!id) {
          setError('No user id found in token');
          setLoading(false);
          return;
        }
        const response = await fetch(`http://192.168.153.1:3000/user/profile/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch profile');
        }
        const data = await response.json();
        setProfile(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerBackground} />
        <Image
          source={require("@/assets/images/profile-pic.jpg")}
          style={styles.profileImage}
        />
      </View>

      {/* User Info */}
      {loading ? (
        <Text style={styles.name}>Loading...</Text>
      ) : error ? (
        <Text style={[styles.name, { color: 'red' }]}>{error}</Text>
      ) : profile ? (
        <>
          <Text style={styles.name}>{profile.name || 'No Name'}</Text>
          <View style={styles.infoContainer}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>{profile.phone || 'N/A'}</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.label}>Mail</Text>
            <Text style={styles.value}>{profile.email || 'N/A'}</Text>
          </View>
        </>
      ) : null}

      {/* Options Section */}
      <View style={styles.optionContainer}>
        <TouchableOpacity style={styles.option}>
          <Ionicons name="person-outline" size={22} color="#000" />
          <Text style={styles.optionText}>Profile details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Ionicons name="settings-outline" size={22} color="#000" />
          <Text style={styles.optionText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Ionicons name="log-out-outline" size={22} color="red" />
          <Text style={[styles.optionText, { color: "red" }]}>Log out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    alignItems: "center",
    paddingTop: 40,
  },
  header: {
    alignItems: "center",
    width: "100%",
  },
  headerBackground: {
    backgroundColor: "#c8b6ff",
    width: "100%",
    height: 120,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    position: "absolute",
    top: 70,
    borderWidth: 4,
    borderColor: "#FFF",
  },
  name: {
    marginTop: 60,
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginTop: 10,
  },
  label: {
    fontSize: 14,
    color: "#777",
  },
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000",
  },
  optionContainer: {
    marginTop: 30,
    width: "85%",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    marginLeft: 10,
    fontSize: 16,
    color: "#000",
  },
});
