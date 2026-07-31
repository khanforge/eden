import { PermissionModel } from "../models/permission.models.js";
import { createPermissionData } from "../dto/create-permission.dto.js";
import { updatePermissionDto } from "../dto/update-permission.dto.js";
import { Types } from "mongoose";

export class PermissionRepository {
    async create(data: createPermissionData) {
        return PermissionModel.create(data);
    }
    async findById(id: string) {
        return PermissionModel.findOne({
            _id: id,
            isActive: true
        });
    }
    async findAll(companyId: Types.ObjectId) {
        return PermissionModel.find({
            companyId: companyId,
            isActive: true
        }).sort({
            module: 1,
            code: 1
        });
    }
    async findByCode(companyId: Types.ObjectId, code: string) {
        return PermissionModel.findOne(
            {
                code: code,
                companyId: companyId
            },
        )
    }
    async update(companyId: Types.ObjectId, code: string, data:updatePermissionDto) {
        return PermissionModel.findOneAndUpdate(
            {
                code: code,
                companyId: companyId
            },
            data,
            {
                new: true,
                runValidators: true
            }
        )
    }
    async softDelete(companyId: Types.ObjectId, code: string) {
        return PermissionModel.findOneAndUpdate(
            {
                code: code,
                companyId: companyId
             },
            { isActive: false },
            {new: true}
        )
    }
}