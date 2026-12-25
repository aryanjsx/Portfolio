"use client";

import { ThemeProvider } from "../src/context/ThemeContext";
import ErrorBoundary from "../src/components/ErrorBoundary";

export default function Providers({ children }) {
  return (
    <ThemeProvider>
      <ErrorBoundary>{children}</ErrorBoundary>
    </ThemeProvider>
  );
}
