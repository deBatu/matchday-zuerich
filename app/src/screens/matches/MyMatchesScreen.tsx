import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { doc, getDoc } from "firebase/firestore";
import { Match } from "@/types/firestore";
import { listMyMatches } from "@/services/matchService";
import { useAuth } from "@/hooks/useAuth";
import { RootStackParamList } from "@/types/navigation";
import { commonStyles } from "@/theme/theme";
import { colors } from "@/theme/colors";
import { db } from "@/services/firebase";

export function MyMatchesScreen(): JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user } = useAuth();
  const [matches, setMatches] = useState<Match[]>([]);

  useEffect(() => {
    if (!user) {
      return;
    }
    const load = async () => {
      const userSnap = await getDoc(doc(db, "users", user.uid));
      const teamId = userSnap.data()?.teamId as string | undefined;
      if (!teamId) {
        setMatches([]);
        return;
      }
      const data = await listMyMatches(teamId);
      setMatches(data);
    };
    load();
  }, [user]);

  const { upcoming, past } = useMemo(() => {
    const now = new Date().toISOString();
    return {
      upcoming: matches.filter((match) => `${match.date}T${match.time}` >= now),
      past: matches.filter((match) => `${match.date}T${match.time}` < now)
    };
  }, [matches]);

  return (
    <View style={commonStyles.screen}>
      <Text style={commonStyles.title}>My Matches</Text>
      <Text style={styles.section}>Upcoming</Text>
      <FlatList
        data={upcoming}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate("Chat", { matchId: item.id, chatRoomId: item.chatRoomId })}
          >
            <Text style={styles.main}>{item.matchType} - {item.date} {item.time}</Text>
            <Text style={styles.meta}>{item.locationName}</Text>
          </Pressable>
        )}
      />

      <Text style={styles.section}>Past</Text>
      <FlatList
        data={past}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.main}>{item.matchType} - {item.date}</Text>
            <Text style={styles.meta}>Team Rating: {item.teamARating ?? "-"} / {item.teamBRating ?? "-"}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 6
  },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    backgroundColor: colors.surface
  },
  main: {
    color: colors.text,
    fontWeight: "700"
  },
  meta: {
    color: colors.textSecondary
  }
});
