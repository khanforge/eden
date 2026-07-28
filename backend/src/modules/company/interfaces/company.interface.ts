export interface company {
    _id: string;
    name?: string;
    slug: string;
    email: string;
    phone: string;
    website?: string;
    logo?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}