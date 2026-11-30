"use client";

import { useEffect } from "react";

// Loads the real widget on the dashboard so you can try it, and removes it on leave.
export default function WidgetPreview({ board }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/widget.js";
    script.async = true;
    script.dataset.board = board;
    document.body.appendChild(script);
    return () => {
      script.remove();
      window.__feedbackBoxDestroy?.();
    };
  }, [board]);

  return null;
}
