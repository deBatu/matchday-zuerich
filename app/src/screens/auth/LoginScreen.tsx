import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { RootStackParamList } from "@/types/navigation";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { signInWithEmail, signInWithGoogle } from "@/services/authService";
import { commonStyles } from "@/theme/theme";
import { colors } from "@/theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;
WebBrowser.maybeCompleteAuthSession();

export function LoginScreen({ navigation }: Props): JSX.Element {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, , promptAsync] = Google.useAuthRequest({
    expoClientId: process.env.EXPO_PUBLIC_GOOGLE_EXPO_CLIENT_ID,
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID
  });

  const onLogin = async () => {
    try {
      await signInWithEmail(email.trim(), password);
      navigation.replace("Main");
    } catch (error) {
      Alert.alert("Login failed", "Please check your credentials.");
    }
  };

  const onGoogleLogin = async () => {
    try {
      const result = await promptAsync();
      if (result.type === "success" && result.authentication?.idToken) {
        await signInWithGoogle(result.authentication.idToken);
        navigation.replace("Main");
      }
    } catch (error) {
      Alert.alert("Google login failed", "Please check your Firebase Google auth setup.");
    }
  };

  return (
    <View style={commonStyles.screen}>
      <Text style={commonStyles.title}>MatchDay Zürich</Text>
      <Text style={commonStyles.subtitle}>Find your next local football game.</Text>
      <InputField label="Email" value={email} onChangeText={setEmail} placeholder="team@club.com" />
      <InputField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="********"
      />
      <PrimaryButton label="Login" onPress={onLogin} />
      <View style={styles.spacer} />
      <PrimaryButton label="Continue with Google" onPress={onGoogleLogin} />
      <View style={styles.spacer} />
      <PrimaryButton label="Create account" onPress={() => navigation.navigate("Register")} />
      <Text style={styles.note}>Requires Google OAuth client IDs in Expo env.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  spacer: {
    height: 12
  },
  note: {
    color: colors.textSecondary,
    marginTop: 12,
    fontSize: 12
  }
});
