"use client";

import { createContext, useContext } from "react";
import content from "@/data/content.json";

const ContentContext = createContext(content);

export function ContentProvider({ children }) {
  return (
    <ContentContext.Provider value={content}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}