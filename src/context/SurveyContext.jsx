/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const SurveyCtx = createContext(null);

export function SurveyProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const value = {
    isOpen,
    openSurvey: () => setIsOpen(true),
    closeSurvey: () => setIsOpen(false),
  };
  return <SurveyCtx.Provider value={value}>{children}</SurveyCtx.Provider>;
}

export function useSurvey() {
  const ctx = useContext(SurveyCtx);
  if (!ctx) throw new Error("useSurvey must be used within <SurveyProvider>");
  return ctx;
}
