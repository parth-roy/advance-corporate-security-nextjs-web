"use client";

import React from "react";
import { useCity } from "@/context/CityContext";
import { buildWhatsAppUrl, phoneToTelHref } from "@/lib/contactPolicy";

interface RegionalPhoneLinkProps {
  className?: string;
  prefix?: string;
  suffix?: string;
  variant?: "inline" | "list" | "card" | "whatsapp" | "display" | "text";
  whatsappText?: string;
}

export function RegionalPhoneLink({
  className = "",
  prefix = "",
  suffix = "",
  variant = "inline",
  whatsappText = "Hello ACS, I need a security guard quotation for my organisation. Please assist.",
}: RegionalPhoneLinkProps) {
  const { regionConfig } = useCity();
  const primaryPhone = regionConfig.primaryPhone;
  const telHref = phoneToTelHref(primaryPhone);

  if (variant === "display") {
    return (
      <span suppressHydrationWarning className={className}>
        {prefix}
        {regionConfig.phones.join(" / ")}
        {suffix}
      </span>
    );
  }

  if (variant === "text") {
    return (
      <span suppressHydrationWarning className={className}>
        {prefix}
        {primaryPhone}
        {suffix}
      </span>
    );
  }

  if (variant === "whatsapp") {
    return (
      <a
        href={buildWhatsAppUrl(whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {prefix || "WhatsApp us instantly"}
        {suffix}
      </a>
    );
  }

  if (variant === "card") {
    return (
      <a href={telHref} className={className}>
        <div>
          <p className="font-roboto font-black text-navy-dark text-base">Need Urgent Security?</p>
          <p className="text-navy-dark/70 text-xs mt-0.5">Call our 24×7 operations hotline</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span suppressHydrationWarning className="font-roboto font-black text-navy-dark text-sm">
            {primaryPhone}
          </span>
          <svg className="w-5 h-5 text-navy-dark group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </a>
    );
  }

  if (variant === "list") {
    return (
      <div className="space-y-1">
        {regionConfig.phones.map((p) => (
          <div key={p}>
            <a
              href={`tel:${p.replace(/[^+\d]/g, "")}`}
              suppressHydrationWarning
              className={className}
              aria-label={`Call ${p}`}
            >
              {p}
            </a>
          </div>
        ))}
      </div>
    );
  }

  return (
    <a href={telHref} suppressHydrationWarning className={className}>
      {prefix}
      {primaryPhone}
      {suffix}
    </a>
  );
}
