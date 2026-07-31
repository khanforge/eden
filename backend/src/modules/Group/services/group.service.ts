import { EmployeeRepository } from "../../employee/repositories/employee.repository.js";
import { GroupRepository } from "../repositories/group.repositroy.js";
import { PermissionRepository } from "../../permission/repositories/permission.repositories.js";
import { createGroupDto } from "../dto/create-group.dto.js";
import { updateGroupDto } from "../dto/update-group.dto.js";
import { CompanyRepository } from "../../company/repositories/company.respository.js";


export class GroupService{
    constructor(
        private readonly employeeRepo: EmployeeRepository,
        private readonly groupRepo: GroupRepository,
        private readonly permRepo: PermissionRepository,
        private readonly companyRepo: CompanyRepository
    ) { }

    async create(companySlug: string, data: createGroupDto) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exist.")
        const existingGroup = await this.groupRepo.findByName(company._id, data.name);

        if (existingGroup) {
            throw new Error("Group already exists.");
        }

        // Validate permissions
        for (const permissionId of data.permissions) {
            const permission =
                await this.permRepo.findById(permissionId);

            if (!permission) {
                throw new Error(`Permission ${permissionId} not found.`);
            }
        }

        return this.groupRepo.create({
            companyId: company._id,
            ...data,
            isActive: true,
        })
    }

    async getAll(companySlug: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exist.")
        return this.groupRepo.findAll(company._id);
    }

    async getById(id: string) {
        return this.groupRepo.findById(id);
    }

    async update(companySlug: string, name: string, data: updateGroupDto) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exist.")
        return this.groupRepo.update(company._id, name, data);
    }

    async delete(companySlug: string, name: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exist.")
        return this.groupRepo.softDelete(company._id, name);
    }

    async assignGroups(
        companySlug: string,
        employeeCode: string,
        groupIds: string[]
    ) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company)
            throw Error("Company does not exist.")

        const employee =
            await this.employeeRepo.findByEmployeeCode(company._id, employeeCode);

        if (!employee) {
            throw new Error("Employee not found.");
        }

        for (const groupId of groupIds) {
            const group = await this.groupRepo.findById(groupId);

            if (!group) {
                throw new Error(`Group ${groupId} not found.`);
            }
        }

        return this.employeeRepo.assignGroups(
            company._id,
            employeeCode,
            groupIds
        );
    }
}