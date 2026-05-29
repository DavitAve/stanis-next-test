export interface TileItem {
  id: string;
  name: string;
  collection: string;
  image: string;
  quantity: number;
  unitPrice: number;
}

export type PaymentMethod =
  | "credit_card"
  | "paypal"
  | "apple_pay"
  | "bank_transfer";

export interface OrderFormValues {
  customerName: string;
  phone: string;
  email: string;
  shippingAddress: string;
  projectNotes: string;
  paymentMethod: PaymentMethod;
}
