export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Food' | 'Toys' | 'Beds' | 'Grooming';
  petType: 'Dog' | 'Cat' | 'Bird' | 'Fish';
  rating: number;
  reviews: {
    user: string;
    comment: string;
    rating: number;
  }[];
  dataAiHint?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
