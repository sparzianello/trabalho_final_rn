import React from 'react';
import { ThemeProvider as Styled } from 'styled-components/native';
import { theme } from './Theme';


export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Styled theme={theme}>{children}</Styled>
);