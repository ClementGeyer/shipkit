"use client";

import { createContext, useContext, ReactNode } from "react";
import content from "@/content/content.json";

export type Content = typeof content;

const ContentContext = createContext<Content>(content);

type ContentProviderProps = {
  children: ReactNode;
};

export function ContentProvider({ children }: ContentProviderProps) {
  return (
    <ContentContext.Provider value={content}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent(): Content {
  return useContext(ContentContext);
}