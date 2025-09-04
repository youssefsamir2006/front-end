export interface RealEstate {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  imageUrl: string;
  createdAt?: Date;
  updatedAt?: Date;
}
