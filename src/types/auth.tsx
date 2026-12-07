export type UserRole = 'BUYER' | 'ADMIN';

export interface CompanyUser {
  cnpj: string;
  companyName: string;
  email: string;
  segment: string;
  role: UserRole;
  billingEmail?: string;
  phone?: string;
  address?: string;
  documentStatus?: 'Pendente' | 'Enviado' | 'Verificado';
}