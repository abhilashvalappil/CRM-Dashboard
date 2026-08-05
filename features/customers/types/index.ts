export type CustomerStatus = "active" | "inactive";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: CustomerStatus;
  value?: number;
  lastContact: string;
  avatarUrl?: string;
  notes?: string;
}
