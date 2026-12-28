"use client";

import { useEffect } from "react";
import { flushPendingLeadEvent } from "@/lib/lead-event";

export default function LeadSuccessEvent({ form = "contact" }: { form?: "contact" | "agency" }) {
  useEffect(() => {
    flushPendingLeadEvent(form);
  }, [form]);
  return null;
}
