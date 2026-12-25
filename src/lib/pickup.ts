import type { Category } from "@/types/category";

export const timeSlots = ["9 am to 12 pm", "12 pm to 3 pm", "3 pm to 6 pm"];

export const maxWeight = 1000;

export type SelectedItem = {
  category: Category;
  weight: string;
  description: string;
  image: string | null;
};

export type PickupDetails = {
  address: string;
  areaId: string;
  date: string;
  slot: string;
  instructions: string;
};

export const getItemFee = (item: SelectedItem) => {
  const fee = (Number(item.weight) || 0) * item.category.pricePerKg;
  return Math.round((fee + Number.EPSILON) * 100) / 100;
};

export const getTotalFee = (items: SelectedItem[]) =>
  items.reduce((total, item) => total + getItemFee(item), 0);

export const getWeightError = (weight: string) => {
  if (!(Number(weight) > 0)) return "Enter a weight above 0.";
  if (Number(weight) > maxWeight) return `Enter ${maxWeight} kg or less.`;
};
