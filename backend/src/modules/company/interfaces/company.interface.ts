export interface company = {
    id: string,
    name?: string,
    slug: string,
    email: string,
    phone: string,
    website?: string,
    logo?: string,
    isActive: bool,
    createdAt: Date,
    updatedAt: Date,
}