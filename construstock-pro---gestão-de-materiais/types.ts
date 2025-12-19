
export type UserRole = 'ADMIN' | 'ENGINEER' | 'STOREKEEPER' | 'MANAGER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  siteId?: string;
}

export type MaterialCategory = 'BASIC' | 'ELECTRICAL' | 'PLUMBING' | 'FINISHING' | 'TOOLS' | 'SAFETY';

export interface Material {
  id: string;
  name: string;
  category: MaterialCategory;
  sku: string;
  unit: string;
  isAsset: boolean; // Patrimônio
}

export type MovementType = 'ENTRY' | 'EXIT' | 'TRANSFER' | 'MAINTENANCE_IN' | 'MAINTENANCE_OUT' | 'LOSS';

export interface ConstructionSite {
  id: string;
  name: string;
  address: string;
}

export interface InventoryItem {
  materialId: string;
  siteId: string; // 'WAREHOUSE' for main stock
  quantity: number;
  availableForTransfer: number;
}

export interface MaintenanceItem {
  id: string;
  materialId: string;
  siteId: string;
  status: 'DAMAGED' | 'REPAIRING' | 'FIXED' | 'SCRAPPED';
  entryDate: string;
  description: string;
}

export interface Movement {
  id: string;
  timestamp: string;
  type: MovementType;
  materialId: string;
  fromSiteId: string;
  toSiteId?: string;
  quantity: number;
  responsibleId: string;
  signature?: string; // Base64
  notes: string;
  inspectionPassed: boolean;
}
