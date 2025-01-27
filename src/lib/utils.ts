import { twMerge } from "tailwind-merge";
import { type ClassValue, clsx } from "clsx";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const abbreviateNumber = (num: number) => {
  if (num >= 1e9) {
    const value = (num / 1e9).toFixed(1).replace(/\.0$/, "");
    return `${value}B`;
  } else if (num >= 1e6) {
    const value = (num / 1e6).toFixed(1).replace(/\.0$/, "");
    return `${value}M`;
  } else if (num >= 1e3) {
    const value = (num / 1e3).toFixed(1).replace(/\.0$/, "");
    return `${value}K`;
  }

  return num.toString();
};

export const abbreviateTime = (num: number, short = false) => {
  const hours = Math.floor(num / 3600000);
  const minutes = Math.floor((num % 3600000) / 60000);

  let result = "";
  if (hours > 0) {
    result += `${hours}${short ? "h" : "hr"} `;
  }
  if (minutes > 0) {
    result += `${minutes}${short ? "m" : "min"}`;
  }

  return result.trim();
};
