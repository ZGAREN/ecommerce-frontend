export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: number;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  createdAt: string;
}