"use client";

import { useEffect } from "react";

export default function ClearDarkClass() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  return null;
}
