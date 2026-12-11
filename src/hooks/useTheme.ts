"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "jp-theme";

export function useTheme() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* private mode */
    }
    setDark(next);
  }, []);

  return { dark, toggle };
}
