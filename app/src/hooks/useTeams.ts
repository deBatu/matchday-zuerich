import { useEffect, useState } from "react";
import { Team, TeamFilters } from "@/types/firestore";
import { getNearbyTeams } from "@/services/teamService";

export function useTeams(filters: TeamFilters) {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getNearbyTeams(filters)
      .then((data) => {
        if (mounted) {
          setTeams(data);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, [filters.date, filters.matchType, filters.skillLevel]);

  return { teams, loading };
}
