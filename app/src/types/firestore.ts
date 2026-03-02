export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";
export type MatchType = "5v5" | "6v6" | "8v8" | "11v11";
export type MatchStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  teamId?: string;
  city: "Zürich";
  createdAt: string;
}

export interface Team {
  id: string;
  ownerId: string;
  name: string;
  logoUrl?: string;
  description?: string;
  skillLevel: SkillLevel;
  preferredMatchTypes: MatchType[];
  preferredPlayTime: string;
  locationName: string;
  city: "Zürich";
  latitude: number;
  longitude: number;
  radiusKm: 25;
  rankingScore: number;
  averageRating: number;
  totalRatings: number;
  createdAt: string;
}

export interface MatchRequest {
  id: string;
  teamId: string;
  matchType: MatchType;
  skillLevel: SkillLevel;
  preferredDate: string;
  preferredTime: string;
  suggestedLocation: string;
  latitude: number;
  longitude: number;
  city: "Zürich";
  status: "open" | "accepted" | "closed";
  createdAt: string;
}

export interface Match {
  id: string;
  requestId: string;
  teamAId: string;
  teamBId: string;
  matchType: MatchType;
  skillLevel: SkillLevel;
  date: string;
  time: string;
  locationName: string;
  latitude: number;
  longitude: number;
  status: MatchStatus;
  chatRoomId: string;
  teamARating?: number;
  teamBRating?: number;
  createdAt: string;
}

export interface Message {
  id: string;
  chatRoomId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface TeamFilters {
  matchType?: MatchType;
  skillLevel?: SkillLevel;
  date?: string;
}
