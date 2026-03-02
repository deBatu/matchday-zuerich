import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Message } from "@/types/firestore";
import { RootStackParamList } from "@/types/navigation";
import { subscribeToChat, sendChatMessage } from "@/services/chatService";
import { useAuth } from "@/hooks/useAuth";
import { commonStyles } from "@/theme/theme";
import { colors } from "@/theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Chat">;

export function ChatScreen({ route }: Props): JSX.Element {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const { chatRoomId } = route.params;

  useEffect(() => subscribeToChat(chatRoomId, setMessages), [chatRoomId]);

  const onSend = async () => {
    if (!user || !text.trim()) {
      return;
    }
    await sendChatMessage(chatRoomId, user.uid, text.trim());
    setText("");
  };

  return (
    <View style={commonStyles.screen}>
      <Text style={commonStyles.title}>Match Chat</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.bubble}>
            <Text style={styles.sender}>{item.senderId}</Text>
            <Text style={styles.message}>{item.text}</Text>
          </View>
        )}
      />
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Type message"
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
      />
      <PrimaryButton label="Send" onPress={onSend} />
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 10,
    marginBottom: 8
  },
  sender: {
    color: colors.primary,
    fontSize: 11
  },
  message: {
    color: colors.text
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10
  }
});
