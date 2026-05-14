// src/types/pos.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  categoryId: number;
  stock: number;
  sku?: string;
}
export interface Category {
  id: number;
  name: string;
}

// export const MOCK_PRODUCTS: Product[] = [
//   {
//     id: 1,
//     name: "Espresso",
//     price: 2500,
//     image: "☕",
//     category: "Coffee",
//     stock: 50,
//   },
//   {
//     id: 2,
//     name: "Latte",
//     price: 3500,
//     image: "🥤",
//     category: "Coffee",
//     stock: 30,
//   },
//   {
//     id: 3,
//     name: "Cheese Cake",
//     price: 4500,
//     image: "🍰",
//     category: "Bakery",
//     stock: 10,
//   },
//   {
//     id: 4,
//     name: "Green Tea",
//     price: 3000,
//     image: "🍵",
//     category: "Tea",
//     stock: 20,
//   },
//   {
//     id: 5,
//     name: "Croissant",
//     price: 2800,
//     image: "🥐",
//     category: "Bakery",
//     stock: 15,
//   },
//   {
//     id: 6,
//     name: "Iced Americano",
//     price: 3200,
//     image: "🧊",
//     category: "Coffee",
//     stock: 40,
//   },
// ];

export interface CartItem extends Product {
  quantity: number;
}

export type PaymentMethod = "Cash" | "KBZPay" | "WavePay" | "Card";

export interface PaymentOption {
  id: PaymentMethod;
  label: string;
  icon: string;
  color: string;
}

export const PAYMENT_METHODS: PaymentOption[] = [
  { id: "Cash", label: "ငွေသား", icon: "💵", color: "bg-green-500" },
  { id: "KBZPay", label: "KBZPay", icon: "📱", color: "bg-blue-600" },
  { id: "WavePay", label: "WavePay", icon: "🌊", color: "bg-yellow-500" },
  { id: "Card", label: "Card", icon: "💳", color: "bg-indigo-600" },
];

export interface AuditLog {
  id: string;
  timestamp: string;
  total: number;
  itemsCount: number;
  paymentMethod: string;
  status: "Completed" | "Refunded" | "Voided";
  cashier: string;
}

export const MOCK_LOGS: AuditLog[] = [
  {
    id: "INV-001",
    timestamp: "2024-03-20 10:30 AM",
    total: 12500,
    itemsCount: 3,
    paymentMethod: "Cash",
    status: "Completed",
    cashier: "Admin",
  },
  {
    id: "INV-002",
    timestamp: "2024-03-20 11:15 AM",
    total: 8000,
    itemsCount: 1,
    paymentMethod: "KBZPay",
    status: "Completed",
    cashier: "Admin",
  },
];

export type UserRole = "Admin" | "Cashier";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}
