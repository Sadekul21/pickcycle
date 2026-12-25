export type Category = {
  _id: string;
  name: string;
  slug: string;
  description: string;
  examples: string[];
  pricePerKg: number;
  image: string;
  isActive: boolean;
};
