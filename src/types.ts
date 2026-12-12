export type CategoryName =
  | 'Divanlar'
  | 'Karavotlar'
  | 'Shkaflar'
  | 'Stollar'
  | 'Stullar'
  | 'Ovqatlanish mebellari'
  | 'Ofis mebellari'
  | 'Yoritish'
  | 'Javonlar'
  | 'Oshxona mebellari'
  | 'Uy dekori'
  | "Bog' va terrasa mebellari";

export type RoomName =
  | 'Mehmonxona'
  | 'Yotoqxona'
  | 'Ovqatlanish xonasi'
  | 'Ish xonasi'
  | 'Oshxona'
  | "Terrasa va bog'";

export type CollectionId =
  | 'sokin-minimalizm'
  | 'issiq-travertin'
  | 'qora-yong-oq'
  | 'buxoro-bukle'
  | 'quyoshli-terrasa';

export type StockStatus =
  | 'Sotuvda mavjud'
  | 'Buyurtma asosida (7–14 kun)'
  | 'Cheklangan seriya';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: CategoryName;
  room: RoomName;
  collection: CollectionId;
  priceUZS: number;
  dimensions: string;
  materials: string[];
  colors: ProductColor[];
  description: string;
  stockStatus: StockStatus;
  images: string[];
  featured?: boolean;
  isNew?: boolean;
}

export interface CollectionInfo {
  id: CollectionId;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  materialsSummary: string;
}

export interface InspirationScene {
  id: string;
  title: string;
  room: RoomName;
  location: string;
  description: string;
  image: string;
  productIds: string[];
}

export interface CartItem {
  productId: string;
  selectedColor: string;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  deliveryMethod: 'courier' | 'showroom';
  paymentMethod: 'cash_on_delivery' | 'card_online' | 'installment';
  notes: string;
  items: {
    productId: string;
    name: string;
    sku: string;
    selectedColor: string;
    quantity: number;
    unitPriceUZS: number;
    image: string;
  }[];
  subtotalUZS: number;
  deliveryFeeUZS: number;
  totalUZS: number;
}

export type AppView =
  | 'home'
  | 'catalog'
  | 'collections'
  | 'inspiration'
  | 'favorites'
  | 'product'
  | 'cart'
  | 'checkout';
