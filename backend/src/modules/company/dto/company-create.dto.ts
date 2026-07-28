export interface CompanyCreateDto {
    name: string;
    slug: string;
    email: string;
    phone: string;
    website?: string;
    logo?: string;
    isActive: boolean;
}