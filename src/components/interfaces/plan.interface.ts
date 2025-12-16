export interface Plan {
  name: string;
  price: string;
  badge: string;
  strike?: string | null;
  features: string[];
  msg: string;
  featured: boolean;
}
