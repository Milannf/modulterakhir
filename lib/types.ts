export interface Item {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
}

export interface CartItem extends Item {
  qty: number;
}

export interface User {
  id?: number;
  name?: string;
  email: string;
}

export interface Transaction {
  id: number | string;
  status: "pending" | "paid" | string;
  total?: number;
}

export interface LoginResponse {
  token: string;
  user?: User;
}

export interface TransactionResponse {
  transaction?: Transaction;
  id?: number | string;
  status?: string;
}