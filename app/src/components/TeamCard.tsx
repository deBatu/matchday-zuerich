import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Team } from "@/types/firestore";
import { colors } from "@/theme/colors";

export function TeamCard({ team }: { team: Team }): JSX.Element {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{team.name}</Text>
      <Text style={styles.meta}>{team.skillLevel}</Text>
      <Text style={styles.meta}>Types: {team.preferredMatchTypes.join(", ")}</Text>
      <Text style={styles.meta}>Play time: {team.preferredPlayTime}</Text>
      <Text style={styles.meta}>Location: {team.locationName}</Text>
      <Text style={styles.score}>Ranking: {team.rankingScore}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 280,
    justifyContent: "center"
  },
  name: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 10
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 15,
    marginBottom: 6
  },
  score: {
    marginTop: 10,
    color: colors.primary,
    fontWeight: "700"
  }
});
