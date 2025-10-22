import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...input: ClassValue[]) => {
  return twMerge(clsx(input));
};

export const useFormatDate = (date: Date | null | string): string => {
  if (!date) return "";

  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
};

export function useFormatToRp(value: number | string): string {
  if (value === null || value === undefined || value === "") return "";

  const number =
    typeof value === "string"
      ? parseInt(value.replace(/[^\d]/g, ""), 10)
      : value;

  if (isNaN(number)) return "";
  const formattedNumber = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);

  return `Rp. ${formattedNumber}`;
}
