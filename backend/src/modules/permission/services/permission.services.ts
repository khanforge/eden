import { PermissionRepository } from "../repositories/permission.repositories.js";
import { CompanyRepository } from "../../company/repositories/company.respository.js";
import { createPermissionDto } from "../dto/create-permission.dto.js";
import { updatePermissionDto } from "../dto/update-permission.dto.js";

export class PermissionServices{
    constructor(
        private readonly repo: PermissionRepository,
        private readonly companyRepo: CompanyRepository
    ) { }
    async create(companySlug: string, data: createPermissionDto) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exists.")
        const existingPermission = await this.repo.findByCode(company._id, data.code);
        if (existingPermission) {
            throw new Error("Permission with this code already exists");
        }
        return this.repo.create({
            ...data,
            companyId: company._id
        });
    }
    async getAll(companySlug: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exists.");
        return await this.repo.findAll(company._id);
    }
    async getByCode(companySlug: string, code: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exists.");
        return await this.repo.findByCode(company._id, code);
    }
    async update(companySlug: string, code: string, data: updatePermissionDto) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exists.");
        return await this.repo.update(company._id, code, data);
    }
    async delete(companySlug: string, code: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exists.");
        return await this.repo.softDelete(company._id, code);
    }
}