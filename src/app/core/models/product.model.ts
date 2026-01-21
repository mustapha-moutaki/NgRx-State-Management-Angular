export interface Product {
  id: string;
  name: string;
  data: {
    color?: string;
    capacity?: string;
  } | null;
}
