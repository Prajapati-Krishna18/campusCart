export type UserRole = "buyer" | "seller";

export interface AuthUser {
  _id: string;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}
