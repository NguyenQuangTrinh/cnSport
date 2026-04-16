export enum UserStatus {
  ACTIVE = "ACTIVE",
  BANNED = "BANNED",
  PENDING_VERIFY = "PENDING_VERIFY",
}

export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  STAFF = "STAFF",
  VENDOR = "VENDOR",
  CUSTOMER = "CUSTOMER",
}

export interface Address {
  street: string;
  ward: string;
  district: string;
  city: string;
  is_default: boolean;
}

export interface UserProfile {
  full_name: string;
  phone: string;
  avatar?: string;
  gender?: string;
  birthday?: string; // ISO format
}

export interface User {
  id: string; // MongoDB ObjectID as string
  email: string;
  profile: UserProfile;
  addresses: Address[];
  roles: UserRole[];
  status: UserStatus;
  created_at: string; // ISO format
  updated_at: string; // ISO format
  last_login?: string; // ISO format
}
