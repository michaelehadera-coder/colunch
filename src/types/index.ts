import type {
  Company,
  User,
  VendorRestaurant,
  LunchMenu,
  MealItem,
  LunchPool,
  EmployeeOrder,
} from "@prisma/client";

export type { Company, User, VendorRestaurant, LunchMenu, MealItem, LunchPool, EmployeeOrder };

export type PoolStatus = "OPEN" | "LOCKED" | "DISPATCHED";
export type UserRole = "COMPANY_ADMIN" | "EMPLOYEE" | "RESTAURANT_PARTNER";
export type PaymentMethod = "CORPORATE_SUBSIDY" | "TELEBIRR" | "PERSONAL_BALANCE";

export interface SessionPayload {
  userId: string;
  email: string;
  role: UserRole;
  companyId: string | null;
  firstName: string;
  lastName: string;
}

export interface LunchPoolWithDetails extends LunchPool {
  company: Company;
  employeeOrders: EmployeeOrderWithDetails[];
}

export interface EmployeeOrderWithDetails extends EmployeeOrder {
  user: Pick<User, "id" | "firstName" | "lastName" | "avatarUrl">;
  mealItem: MealItem & {
    lunchMenu: LunchMenu & {
      vendorRestaurant: VendorRestaurant;
    };
  };
}

export interface LunchMenuWithItems extends LunchMenu {
  vendorRestaurant: VendorRestaurant;
  mealItems: MealItem[];
}

export interface BulkPrepItem {
  mealName: string;
  vendorName: string;
  quantity: number;
  customNotes: string[];
  mealItemId: string;
}

export interface DeliveryManifestEntry {
  companyName: string;
  deliveryAddress: string;
  totalMeals: number;
  orders: {
    employeeName: string;
    mealName: string;
    customNotes: string | null;
  }[];
}

export interface AggregatedManifest {
  pools: {
    poolId: string;
    companyName: string;
    deliveryAddress: string;
    totalOrders: number;
    bulkPrepList: BulkPrepItem[];
    orders: DeliveryManifestEntry["orders"];
  }[];
  generatedAt: string;
}

export interface DashboardStats {
  totalOrders: number;
  activePoolStatus: PoolStatus;
  uniqueOrderers: number;
  totalSubsidy: number;
}
