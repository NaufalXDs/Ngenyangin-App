import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const MAX_VISIBLE_INGREDIENTS = 4;

export function parseIngredients(raw) {
  if (!raw) return [];
  return raw
    .split(/\r?\n|,|(?:^|\s)-\s+/)
    .map((item) => item.trim().replace(/^-+\s*/, ""))
    .filter(Boolean);
}

export function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { short: "-", full: "" };
  return {
    short: date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    full: date.toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "short",
    }),
  };
}

export function timeAgo(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [unit, seconds] of units) {
    if (Math.abs(diffSec) >= seconds) {
      return rtf.format(Math.round(diffSec / seconds), unit);
    }
  }
  return "just now";
}

export const STATUS_STYLES = {
  APPROVED: {
    label: "Approved",
    badge: "bg-emerald-100 text-emerald-900",
    dot: "bg-emerald-600",
  },
  REJECTED: {
    label: "Rejected",
    badge: "bg-rose-100 text-rose-900",
    dot: "bg-rose-600",
  },
  PENDING: {
    label: "Pending review",
    badge: "bg-amber-100 text-amber-900",
    dot: "bg-amber-600",
  },
};