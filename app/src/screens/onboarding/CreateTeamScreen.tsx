import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types/navigation";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { commonStyles } from "@/theme/theme";
import { colors } from "@/theme/colors";
import { MatchType, SkillLevel, Team } from "@/types/firestore";
import { createTeam, uploadTeamLogo } from "@/services/teamService";
import { useAuth } from "@/hooks/useAuth";

type Props = NativeStackScreenProps<RootStackParamList, "CreateTeam">;
const matchTypes: MatchType[] = ["5v5", "6v6", "8v8", "11v11"];
const skillLevels: SkillLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function CreateTeamScreen({ navigation }: Props): JSX.Element {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [skillLevel, setSkillLevel] = useState<SkillLevel>("Intermediate");
  const [selectedTypes, setSelectedTypes] = useState<MatchType[]>(["5v5"]);
  const [preferredPlayTime, setPreferredPlayTime] = useState("Weekday evenings");
  const [locationName, setLocationName] = useState("Zürich HB");
  const [logoUrl, setLogoUrl] = useState<string | undefined>(undefined);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8
    });
    if (!result.canceled) {
      setLogoUrl(result.assets[0]?.uri);
    }
  };

  const toggleType = (type: MatchType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((x) => x !== type) : [...prev, type]
    );
  };

  const onSaveTeam = async () => {
    if (!user) {
      return;
    }
    try {
      const uploadedLogoUrl = logoUrl ? await uploadTeamLogo(user.uid, logoUrl) : undefined;
      const payload: Omit<Team, "id"> = {
        ownerId: user.uid,
        name: name.trim(),
        logoUrl: uploadedLogoUrl,
        skillLevel,
        preferredMatchTypes: selectedTypes,
        preferredPlayTime,
        locationName,
        city: "Zürich",
        latitude: 47.3769,
        longitude: 8.5417,
        radiusKm: 25,
        rankingScore: 1000,
        averageRating: 0,
        totalRatings: 0,
        createdAt: new Date().toISOString()
      };
      await createTeam(payload);
      navigation.replace("Main");
    } catch (error) {
      Alert.alert("Team creation failed", "Please try again.");
    }
  };

  return (
    <View style={commonStyles.screen}>
      <Text style={commonStyles.title}>Create Team</Text>
      <InputField label="Team Name" value={name} onChangeText={setName} />
      <InputField label="Preferred Play Time" value={preferredPlayTime} onChangeText={setPreferredPlayTime} />
      <InputField label="Preferred Location" value={locationName} onChangeText={setLocationName} />
      <Text style={styles.label}>Skill Level</Text>
      <View style={styles.row}>
        {skillLevels.map((level) => (
          <Pressable
            key={level}
            style={[styles.chip, skillLevel === level && styles.chipActive]}
            onPress={() => setSkillLevel(level)}
          >
            <Text style={styles.chipText}>{level}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.label}>Match Types</Text>
      <View style={styles.row}>
        {matchTypes.map((type) => (
          <Pressable
            key={type}
            style={[styles.chip, selectedTypes.includes(type) && styles.chipActive]}
            onPress={() => toggleType(type)}
          >
            <Text style={styles.chipText}>{type}</Text>
          </Pressable>
        ))}
      </View>
      <PrimaryButton label={logoUrl ? "Logo Selected" : "Upload Team Logo"} onPress={pickImage} />
      <View style={{ height: 12 }} />
      <PrimaryButton label="Save Team" onPress={onSaveTeam} />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: colors.textSecondary,
    marginBottom: 8,
    marginTop: 8
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12
  },
  chip: {
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12
  },
  chipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted
  },
  chipText: {
    color: colors.text
  }
});
