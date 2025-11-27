import {
  GoogleSignin,
  isErrorWithCode,
  isNoSavedCredentialFoundResponse,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

GoogleSignin.configure({
  webClientId:
    "612804428296-t7dthbhc6cokkog3rrpkln4ah39687vj.apps.googleusercontent.com",
  iosClientId:
    "612804428296-09btim0dhtk3sdmvvjfq7etgp26pjtht.apps.googleusercontent.com",
});

const Index = () => {
  const [userInfo, setUserInfo] = useState<any>(null);

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
        setUserInfo(response.data);
      } else {
        console.log("Sign in failed");
      }
    } catch (error) {
      if (isErrorWithCode(error)) {
        switch (error.code) {
          case statusCodes.IN_PROGRESS:
            Alert.alert("sign in is in progress");
            // operation (eg. sign in) already in progress
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            Alert.alert("play services not available");
            // Android only, play services not available or outdated
            break;
          default:
          // some other error happened
        }
      } else {
        Alert.alert("An unknown error occurred");
        // an error that's not related to google sign in occurred
      }
    }
  };

  const getCurrentUser = async () => {
    try {
      const response = await GoogleSignin.signInSilently();
      if (response.type === "success") {
        console.log("Current User:", response);
        setUserInfo(response.data.user);
      } else if (isNoSavedCredentialFoundResponse(response)) {
        Alert.alert("No User", "No saved credentials found.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to fetch current user.");
    }
  };

  const handleLogout = async () => {
    try {
      await GoogleSignin.signOut();
      setUserInfo(null);
      Alert.alert("Logged Out", "You have been signed out.");
    } catch (error) {
      console.error("Logout Error:", error);
      Alert.alert("Error", "Failed to log out.");
    }
  };

  //   return (
  //     <View style={styles.container}>
  //       <Text>Indexsd</Text>
  //       {userInfo ? (

  //         <Text>{JSON.stringify(userInfo, null, 2)}</Text>
  //       ) : (
  //         <GoogleSigninButton
  //           style={{ width: 192, height: 48 }}
  //           size={GoogleSigninButton.Size.Wide}
  //           color={GoogleSigninButton.Color.Dark}
  //           onPress={handleGoogleSignIn}
  //         ></GoogleSigninButton>
  //       )}
  //     </View>
  //   );
  // };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>👋 Hey guys, welcome!</Text>

      <TouchableOpacity style={styles.button} onPress={handleGoogleSignIn}>
        <Text style={styles.buttonText}>Sign in with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={getCurrentUser}>
        <Text style={styles.secondaryButtonText}>Get Current User</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.secondaryButton, { marginTop: 10 }]}
        onPress={handleLogout}
      >
        <Text style={styles.secondaryButtonText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.statusBox}>
        <Text style={styles.statusText}>
          Status:{" "}
          <Text
            style={{ fontWeight: "bold", color: userInfo ? "green" : "red" }}
          >
            {userInfo ? "Signed In" : "Signed Out"}
          </Text>
        </Text>
      </View>

      {userInfo && (
        <View style={styles.jsonBox}>
          <Text style={styles.jsonTitle}>User Data:</Text>
          <Text style={styles.jsonText}>
            {JSON.stringify(userInfo, null, 2)}
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F2F4F7",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  button: {
    backgroundColor: "#4285F4",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 16,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: "#FFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderColor: "#4285F4",
    borderWidth: 2,
    width: "80%",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#4285F4",
    fontWeight: "bold",
    fontSize: 16,
  },
  statusBox: {
    marginTop: 20,
    marginBottom: 10,
  },
  statusText: {
    fontSize: 16,
    color: "#333",
  },
  jsonBox: {
    marginTop: 10,
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 16,
    width: "100%",
  },
  jsonTitle: {
    fontWeight: "bold",
    marginBottom: 10,
    fontSize: 16,
    color: "#333",
  },
  jsonText: {
    fontSize: 14,
    color: "#000",
  },
});
