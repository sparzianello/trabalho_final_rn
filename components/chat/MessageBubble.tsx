import React from 'react';
import styled from 'styled-components/native';

const Bubble = styled.View<{ isUser?: boolean }>`
  max-width: 80%;
  padding: 12px;
  border-radius: 14px;
  margin-vertical: 6px;
  align-self: ${(p: any) => (p.isUser ? 'flex-end' : 'flex-start')};
  background-color: ${(p: any) =>
    p.isUser ? p.theme.colors.bubbleUser : p.theme.colors.bubbleBot};
`;

const BubbleText = styled.Text<{ isUser?: boolean }>`
  color: ${(p: any) =>
    p.isUser ? p.theme.colors.textLight : p.theme.colors.textDark};
`;

export const MessageBubble: React.FC<{ text: string; isUser?: boolean }> = ({
  text,
  isUser,
}) => {
  return (
    <Bubble isUser={isUser}>
      <BubbleText isUser={isUser}>{text}</BubbleText>
    </Bubble>
  );
};
