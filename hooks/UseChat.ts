import { useCallback, useState } from "react";
import { fetchMusicSuggestions } from "../services/AiService";

export type Message = {
  id: string;
  author: "user" | "bot";
  text: string;
  timestamp?: number;
};

export function useChat(initial: Message[] = []) {
  const [messages, setMessages] = useState<Message[]>(initial);
  const [isLoading, setIsLoading] = useState(false);

  const sendUserMessage = useCallback(
    async (text: string) => {
      const userMsg: Message = {
        id: String(Date.now()),
        author: "user",
        text,
        timestamp: Date.now(),
      };
      setMessages((p) => [...p, userMsg]);

      const feelingMatch = text.match(/sentindo (.*?)(;|$)/i);
      const genresMatch = text.match(/gosto de (.*?)(;|$)/i);
      const bandsMatch = text.match(/bandas?: (.*?)(;|$)/i);

      const feeling = feelingMatch?.[1]?.trim() || text;
      const genres = genresMatch?.[1]?.trim();
      const bands = bandsMatch?.[1]?.trim();

      setIsLoading(true);
      try {
        const reply = await fetchMusicSuggestions({ feeling, genres, bands });
        const botMsg: Message = {
          id: String(Date.now() + 1),
          author: "bot",
          text: reply,
          timestamp: Date.now(),
        };
        setMessages((p) => [...p, botMsg]);
      } catch (e) {
        const errMsg: Message = {
          id: String(Date.now() + 2),
          author: "bot",
          text: "⚠️ Não consegui sugerir músicas agora, tente novamente.",
          timestamp: Date.now(),
        };
        setMessages((p) => [...p, errMsg]);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return { messages, sendUserMessage, isLoading } as const;
}
