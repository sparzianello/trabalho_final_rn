import React, { useEffect, useRef } from "react";
import { Platform, ScrollView } from "react-native";
import { KeyboardAwareFlatList } from "react-native-keyboard-aware-scroll-view";
import type { Message } from "../../hooks/UseChat";
import { MessageBubble } from "./MessageBubble";

export const MessageList: React.FC<{ messages: Message[] }> = ({ messages }) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const listRef = useRef<any>(null);

  useEffect(() => {
    if (Platform.OS === "web") {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    } else {
      setTimeout(() => {
        listRef.current?.scrollToEnd?.({ animated: true });
      }, 100);
    }
  }, [messages]);

  if (Platform.OS === "web") {
    return (
      <ScrollView
        ref={scrollViewRef}
        style={{
          flex: 1,
          height: "100%",
        }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 120,
          flexGrow: 1,
          justifyContent: "flex-start",
        }}
      >
        {messages.map((item) => (
          <MessageBubble
            key={item.id}
            text={item.text}
            isUser={item.author === "user"}
          />
        ))}
      </ScrollView>
    );
  }

  return (
    <KeyboardAwareFlatList
      ref={listRef}
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <MessageBubble text={item.text} isUser={item.author === "user"} />
      )}
      contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
      style={{ flex: 1 }}
      keyboardShouldPersistTaps="handled"
      enableOnAndroid={true}
      extraScrollHeight={20}
    />
  );
};
