import { MessageList } from "@/components/chat/MessageList";
import { useChat } from "@/hooks/UseChat";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import styled from "styled-components/native";

const Footer = styled.View`
  padding: 12px;
  background-color: #f9fafb;
`;

export const ChatScreen: React.FC = () => {
  const { messages, sendUserMessage, isLoading } = useChat([
    {
      id: "init",
      author: "bot",
      text: "🎵 Olá! Me diga como você está se sentindo e seus gêneros ou bandas favoritas (opcional).",
    },
  ]);

  const [text, setText] = useState("");

  const onSend = async () => {
    if (!text.trim()) return;
    await sendUserMessage(text.trim());
    setText("");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View style={{ flex: 1 }}>
        {/* Mensagens */}
        <MessageList messages={messages} />

        {/* Footer fixo */}
        <Footer
          style={{
            ...(Platform.OS === "web"
              ? {
                  position: "fixed",
                  bottom: 0,
                  left: 0,
                  right: 0,
                }
              : {
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                }),
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Digite como está se sentindo..."
              style={{
                flex: 1,
                backgroundColor: "#fff",
                borderRadius: 24,
                paddingHorizontal: 16,
                height: 48,
                borderWidth: 1,
                borderColor: "#ddd",
              }}
              onSubmitEditing={onSend}
              returnKeyType="send"
            />

            <TouchableOpacity onPress={onSend} style={{ marginLeft: 8 }}>
              <View
                style={{
                  backgroundColor: "#6366F1",
                  padding: 12,
                  borderRadius: 24,
                }}
              >
                <Text style={{ color: "white" }}>
                  {isLoading ? "..." : "Enviar"}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </Footer>
      </View>
    </KeyboardAvoidingView>
  );
};
