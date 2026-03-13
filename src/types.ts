export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  productName: string;
  productPrice: number;
  productImageUrl: string;
}
