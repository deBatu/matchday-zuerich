import React, { useState } from "react";
import { Alert, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types/navigation";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { signUpWithEmail } from "@/services/authService";
import { commonStyles } from "@/theme/theme";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export function RegisterScreen({ navigation }: Props): JSX.Element {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onRegister = async () => {
    try {
      await signUpWithEmail(email.trim(), password, displayName.trim());
      navigation.replace("CreateTeam");
    } catch (error) {
      Alert.alert("Registration failed", "Please verify your details.");
    }
  };

  return (
    <View style={commonStyles.screen}>
      <InputField label="Manager Name" value={displayName} onChangeText={setDisplayName} />
      <InputField label="Email" value={email} onChangeText={setEmail} />
      <InputField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <PrimaryButton label="Create account" onPress={onRegister} />
    </View>
  );
}
