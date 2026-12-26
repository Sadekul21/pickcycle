const timeZone = "Asia/Kuala_Lumpur";

export const formatPrice = (amount: number) =>
  `RM ${amount.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const formatNumber = (value: number) =>
  value.toLocaleString("en-GB", { maximumFractionDigits: 2 });

export const formatWeight = (weight: number) => `${formatNumber(weight)} kg`;

export const formatDate = (date: string, month: "long" | "short" = "long") =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month,
    year: "numeric",
    timeZone,
  });

export const formatDateTime = (date: string) =>
  new Date(date).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  });

export const formatTime = (date: string) =>
  new Date(date).toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  });

export const formatMonth = (month: string) =>
  new Date(`${month}-01`).toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });

export const getToday = () =>
  new Date().toLocaleDateString("en-CA", { timeZone });

export const getTomorrow = () => {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return tomorrow.toLocaleDateString("en-CA", { timeZone });
};

export const formatCount = (
  count: number,
  word: string,
  plural = `${word}s`
) => `${count} ${count === 1 ? word : plural}`;
