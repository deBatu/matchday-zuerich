import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { doc, getDoc } from "firebase/firestore";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { MatchType, SkillLevel } from "@/types/firestore";
import { createMatchRequest } from "@/services/matchService";
import { useAuth } from "@/hooks/useAuth";
import { commonStyles } from "@/theme/theme";
import { colors } from "@/theme/colors";
import { db } from "@/services/firebase";

export function CreateMatchRequestScreen(): JSX.Element {
  const { user } = useAuth();
  const [matchType, setMatchType] = useState<MatchType>("5v5");
  const [date, setDate] = useState("2026-03-10");
  const [time, setTime] = useState("19:30");
  const [location, setLocation] = useState("Zürich HB");

  const onCreate = async () => {
    if (!user) {
      return;
    }
    try {
      const userSnap = await getDoc(doc(db, "users", user.uid));
      const teamId = userSnap.data()?.teamId as string | undefined;
      if (!teamId) {
        Alert.alert("Missing team", "Please create your team profile first.");
        return;
      }
      await createMatchRequest({
        teamId,
        matchType,
        skillLevel: "Intermediate" as SkillLevel,
        preferredDate: date,
        preferredTime: time,
        suggestedLocation: location,
        latitude: 47.3769,
        longitude: 8.5417,
        city: "Zürich"
      });
      Alert.alert("Created", "Match request posted.");
    } catch (error) {
      Alert.alert("Error", "Could not create request.");
    }
  };

  return (
    <View style={commonStyles.screen}>
      <Text style={commonStyles.title}>Create Match Request</Text>
      <InputField label="Match Type (5v5/6v6/8v8/11v11)" value={matchType} onChangeText={(value) => setMatchType(value as MatchType)} />
      <InputField label="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} />
      <InputField label="Time (HH:mm)" value={time} onChangeText={setTime} />
      <InputField label="Suggested Location" value={location} onChangeText={setLocation} />

      <Text style={styles.mapLabel}>Zürich map preview</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 47.3769,
          longitude: 8.5417,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08
        }}
      >
        <Marker coordinate={{ latitude: 47.3769, longitude: 8.5417 }} title="Zürich" />
      </MapView>
      <View style={{ height: 12 }} />
      <PrimaryButton label="Post Request" onPress={onCreate} />
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    height: 180,
    borderRadius: 12
  },
  mapLabel: {
    color: colors.textSecondary,
    marginBottom: 8
  }
});
