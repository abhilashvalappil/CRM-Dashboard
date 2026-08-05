import { Customer } from "./index";

export interface CustomerDetailsDialogProps {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
}

export interface UseCustomerDetailsReturn {
  selectedCustomer: Customer | null;
  isOpen: boolean;
  openCustomerDetails: (customer: Customer) => void;
  closeCustomerDetails: () => void;
  setSelectedCustomer: (customer: Customer | null) => void;
}
