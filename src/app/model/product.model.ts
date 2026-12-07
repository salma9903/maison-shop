export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;           // prix en DT
  oldPrice?: number | null; // prix barré (promo)
  quantity: number;        // stock disponible
  categoryId: number;
  image: string;
  rating: number;          // note sur 5
  selected: boolean;       // produit mis en avant sur l'accueil
  available: boolean;      // visible dans la boutique
}
