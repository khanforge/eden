import { EmployeeRepository } from "@modules/employee/repositories/employee.repository.js";
import { GroupRepository } from "../repositories/group.repositroy.js";
import { PermissionRepository } from "@modules/permission/repositories/permission.repositories.js";
import { createGroupDto } from "../dto/create-group.dto.js";
import { updateGroupDto } from "../dto/update-group.dto.js";


export class GroupService{
    constructor(
        private readonly employeeRepo: EmployeeRepository,
        private readonly groupRepo: GroupRepository,
        private readonly permRepo: PermissionRepository
    ) { }

    async create(data: createGroupDto) {
        const existingGroup = await this.groupRepo.findByName(data.name);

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
            ...data,
            isActive: true,
        })
    }

    async getAll() {
        return this.groupRepo.findAll();
    }

    async getById(id: string) {
        return this.groupRepo.findById(id);
    }

    async update(id: string, data: updateGroupDto) {
        return this.groupRepo.update(id, data);
    }

    async delete(id: string) {
        return this.groupRepo.softDelete(id);
    }

    async assignGroups(
        employeeCode: string,
        groupIds: string[]
    ) {
        const employee =
            await this.employeeRepo.findByEmployeeCode(employeeCode);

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
            employeeCode,
            groupIds
        );
    }
}