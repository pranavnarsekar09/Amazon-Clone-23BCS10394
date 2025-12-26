import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const EXCHANGE_RATE = 83;

export function convertPrice(priceInUSD: number): number {
  return Math.round(priceInUSD * EXCHANGE_RATE);
}

export function formatPrice(priceInUSD: number): string {
  const priceInINR = convertPrice(priceInUSD);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(priceInINR);
}
