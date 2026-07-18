import { PermissionRepository } from "../repositories/permission.repositories.js";
import { createPermissionDto } from "../dto/create-permission.dto.js";
import { updatePermissionDto } from "../dto/update-permission.dto.js";

export class PermissionServices{
    constructor(
        private readonly repo: PermissionRepository
    ) { }
    async create(data: createPermissionDto) {
        const existingPermission = await this.repo.findByCode(data.code);
        if (existingPermission) {
            throw new Error("Permission with this code already exists");
        }
        return this.repo.create(data);
    }
    async getAll() {
        return await this.repo.findAll();
    }
    async getByCode(code:string) {
        return await this.repo.findByCode(code);
    }
    async update(code: string, data: updatePermissionDto) {
        return await this.repo.update(code, data);
    }
    async delete(code: string){
        return await this.repo.softDelete(code);
    }
}