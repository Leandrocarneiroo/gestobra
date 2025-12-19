
import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Building2, 
  ArrowLeftRight, 
  Wrench, 
  ClipboardList, 
  Users, 
  BarChart3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  HardHat
} from 'lucide-react';
import { UserRole, MaterialCategory } from './types';

export const CATEGORY_LABELS: Record<MaterialCategory, string> = {
  BASIC: 'Básico',
  ELECTRICAL: 'Elétrico',
  PLUMBING: 'Hidráulico',
  FINISHING: 'Acabamento',
  TOOLS: 'Ferramentas',
  SAFETY: 'Segurança / EPI'
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  ADMIN: ['ALL'],
  MANAGER: ['DASHBOARD', 'REPORTS', 'INVENTORY_VIEW', 'SITES_VIEW'],
  ENGINEER: ['DASHBOARD', 'SITES_VIEW', 'MOVEMENT_REQUEST', 'INVENTORY_VIEW'],
  STOREKEEPER: ['MOVEMENT_EXECUTE', 'INVENTORY_MANAGE', 'MAINTENANCE_MANAGE']
};

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Painel', icon: <LayoutDashboard size={20} />, roles: ['ADMIN', 'MANAGER', 'ENGINEER', 'STOREKEEPER'] },
  { id: 'inventory', label: 'Estoque Geral', icon: <Package size={20} />, roles: ['ADMIN', 'MANAGER', 'STOREKEEPER'] },
  { id: 'sites', label: 'Obras', icon: <Building2 size={20} />, roles: ['ADMIN', 'MANAGER', 'ENGINEER'] },
  { id: 'movements', label: 'Movimentações', icon: <ArrowLeftRight size={20} />, roles: ['ADMIN', 'STOREKEEPER', 'ENGINEER'] },
  { id: 'maintenance', label: 'Manutenção', icon: <Wrench size={20} />, roles: ['ADMIN', 'STOREKEEPER'] },
  { id: 'reports', label: 'Relatórios', icon: <BarChart3 size={20} />, roles: ['ADMIN', 'MANAGER'] },
];
