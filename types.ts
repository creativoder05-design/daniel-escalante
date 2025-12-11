export interface QuotationItem {
  id: string;
  quantity: number;
  description: string;
  unitPrice: number;
}

export interface QuotationData {
  folio: string;
  date: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientRfc: string;
  paymentMethod: string;
  items: QuotationItem[];
  ivaRate: number; // 0.16 for 16%, 0 for 0%
  downPayment: number;
  deliveryDate: string;
  referenceImages: string[]; // Base64 strings
  companyLogo?: string;
}