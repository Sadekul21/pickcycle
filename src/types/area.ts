export type Area = {
  _id: string;
  name: string;
  city: string;
  description: string;
  isActive: boolean;
};

export type AdminArea = Area & {
  requestCount: number;
};
