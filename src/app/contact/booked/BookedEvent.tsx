"use client";

import { useEffect } from "react";
// A redirect or referrer alone does not attest to a completed booking.
export default function BookedEvent() {
  useEffect(() => {
    try {
      if (window.location.search) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    } catch {
      /* ignore */
    }

  }, []);
  return null;
}
