export type RecyclingCenter = {
  _id: string;
  name: string;
  address: string;
  phone: string;
  materials: { _id: string; name: string }[];
  isActive: boolean;
};

export type AdminCenter = RecyclingCenter & {
  recordCount: number;
  receivedWeight: number;
  recycledWeight: number;
};
