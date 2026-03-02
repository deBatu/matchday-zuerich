export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  CreateTeam: undefined;
  Main: undefined;
  Chat: { matchId: string; chatRoomId: string };
  CreateMatchRequest: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  MyMatches: undefined;
};
