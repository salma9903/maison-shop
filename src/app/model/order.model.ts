export type OrderStatus = 'en attente' | 'confirmée' | 'expédiée' | 'livrée' | 'annulée';

export const ORDER_STATUSES: OrderStatus[] = ['en attente', 'confirmée', 'expédiée', 'livrée', 'annulée'];

/** Classe Bootstrap du badge selon le statut */
export const STATUS_BADGE: Record<OrderStatus, string> = {
  'en attente': 'text-bg-warning',
  'confirmée': 'text-bg-info',
  'expédiée': 'text-bg-primary',
  'livrée': 'text-bg-success',
  'annulée': 'text-bg-secondary',
};

export interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: number;
  userId: number | null;
  customer: { fullName: string; email: string; phone: string; address: string; city: string };
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  payment: 'livraison' | 'carte';
  status: OrderStatus;
  date: string;
}
