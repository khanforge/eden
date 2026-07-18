import { PermissionModel } from "../models/permission.models.js";
import { createPermissionDto } from "../dto/create-permission.dto.js";
import { updatePermissionDto } from "../dto/update-permission.dto.js";

export class PermissionRepository {
    async create(data: createPermissionDto) {
        return PermissionModel.create(data);
    }
    async findById(id: string) {
        return PermissionModel.findOne({
            _id: id,
            isActive: true
        });
    }
    async findAll() {
        return PermissionModel.find({
            isActive: true
        }).sort({
            module: 1,
            code: 1
        });
    }
    async findByCode(code: string) {
        return PermissionModel.findOne(
            { code: code },
        )
    }
    async update(code: string, data:updatePermissionDto) {
        return PermissionModel.findOneAndUpdate(
            { code: code },
            data,
            {
                new: true,
                runValidators: true
            }
        )
    }
    async softDelete(code: string) {
        return PermissionModel.findOneAndUpdate(
            { code: code },
            { isActive: false },
            {new: true}
        )
    }
}