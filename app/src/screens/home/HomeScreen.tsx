import React, { useEffect, useMemo, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import Swiper from "react-native-deck-swiper";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { doc, getDoc } from "firebase/firestore";
import { MatchRequest, TeamFilters } from "@/types/firestore";
import { TeamCard } from "@/components/TeamCard";
import { FilterModal } from "@/components/FilterModal";
import { useTeams } from "@/hooks/useTeams";
import { RootStackParamList } from "@/types/navigation";
import { commonStyles } from "@/theme/theme";
import { colors } from "@/theme/colors";
import { useAuth } from "@/hooks/useAuth";
import { acceptMatchRequest, listOpenMatchRequests } from "@/services/matchService";
import { db } from "@/services/firebase";

export function HomeScreen(): JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user } = useAuth();
  const [filters, setFilters] = useState<TeamFilters>({});
  const [showFilters, setShowFilters] = useState(false);
  const [openRequests, setOpenRequests] = useState<MatchRequest[]>([]);
  const { teams, loading } = useTeams(filters);

  const cards = useMemo(() => teams, [teams]);

  useEffect(() => {
    listOpenMatchRequests().then(setOpenRequests);
  }, []);

  const onAcceptFirstOpenRequest = async () => {
    if (!user || openRequests.length === 0) {
      return;
    }
    const userSnap = await getDoc(doc(db, "users", user.uid));
    const teamId = userSnap.data()?.teamId as string | undefined;
    if (!teamId) {
      Alert.alert("Missing team", "Please create your team profile first.");
      return;
    }
    const selectedRequest = openRequests[0];
    if (selectedRequest.teamId === teamId) {
      Alert.alert("Unavailable", "You cannot accept your own request.");
      return;
    }
    await acceptMatchRequest(selectedRequest, teamId);
    Alert.alert("Confirmed", "Match accepted and chat room opened.");
    setOpenRequests((prev) => prev.slice(1));
  };

  return (
    <View style={commonStyles.screen}>
      <View style={styles.header}>
        <Text style={commonStyles.title}>Nearby Teams in Zürich</Text>
        <Pressable onPress={() => setShowFilters(true)} style={styles.filterButton}>
          <Text style={styles.filterText}>Filter</Text>
        </Pressable>
      </View>
      {loading ? (
        <Text style={styles.info}>Loading teams...</Text>
      ) : cards.length === 0 ? (
        <Text style={styles.info}>No nearby teams found for selected filters.</Text>
      ) : (
        <Swiper
          cards={cards}
          renderCard={(team) => <TeamCard team={team} />}
          stackSize={3}
          backgroundColor="transparent"
          cardIndex={0}
          onSwipedRight={() => navigation.navigate("CreateMatchRequest")}
        />
      )}
      <FilterModal
        visible={showFilters}
        filters={filters}
        onChange={setFilters}
        onClose={() => setShowFilters(false)}
      />
      {openRequests.length > 0 && (
        <Pressable style={styles.acceptButton} onPress={onAcceptFirstOpenRequest}>
          <Text style={styles.acceptText}>Accept Open Request ({openRequests[0].matchType})</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  filterButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  filterText: {
    color: colors.text
  },
  info: {
    color: colors.textSecondary,
    marginTop: 24
  },
  acceptButton: {
    marginTop: 10,
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: 12
  },
  acceptText: {
    color: "#041008",
    fontWeight: "700",
    textAlign: "center"
  }
});
