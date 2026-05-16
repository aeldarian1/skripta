"use client";

import { useState, useEffect } from "react";

type ViewType = "card" | "table";

const STORAGE_KEY = "forum-view-preference";

export function useViewPreference(
  defaultView: ViewType = "card",
): [ViewType, (view: ViewType) => void] {
  const [view, setView] = useState<ViewType>(() => {
    try {
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === "card" || stored === "table") return stored as ViewType;
      }
    } catch (error) {
      // ignore
    }
    return defaultView;
  });

  // Save preference to localStorage when it changes
  const updateView = (newView: ViewType) => {
    setView(newView);
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, newView);
      }
    } catch (error) {
      console.warn("Failed to save view preference:", error);
    }
  };

  return [view, updateView];
}
