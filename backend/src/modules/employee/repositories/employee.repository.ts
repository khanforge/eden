import { EmployeeModel } from "../models/employee.model.js";
import type { CreateEmployeeData } from "../dto/create-employee.dto.js";
import type { UpdateEmployeeDto } from "../dto/update-employee.dto.js";
import { EmployeeStatus } from "../interfaces/employee.interface.js";
import { Types } from "mongoose";

export class EmployeeRepository{
    async create(data: CreateEmployeeData) {
        return EmployeeModel.create(data);
    }
    async findById(id: string) {
        return EmployeeModel.findOne({
            _id: id,
            isActive: true
        }).populate({
            path: "groups",
            populate: {
                path: "permissions"
            }
        });
    }
    async findByEmail(email: string, isPasswordIncluded = false) {
        const query = EmployeeModel.findOne({
            email: email,
            isActive: true
        })
        if (isPasswordIncluded) {
            query.select("+password");
        }
        return query.populate({
            path: "groups",
            populate: {
                path: "permissions"
            }
        });
    }
    async findByEmployeeCode(companyId: Types.ObjectId, employeeCode: string) {
        return EmployeeModel.findOne({
            employeeCode: employeeCode,
            companyId: companyId,
            isActive: true
        }).populate({
            path: "groups",
            populate: {
                path: "permissions"
            }
        });
    }
    async findAll(companyId: Types.ObjectId) {
        return EmployeeModel.find({
            companyId: companyId,
            isActive: true
        }).populate({
            path: "groups",
            populate: {
                path: "permissions"
            }
        });
    }
    async update(companyId: Types.ObjectId, employeeCode: string, data: UpdateEmployeeDto) {
        return EmployeeModel.findOneAndUpdate(
            {
                employeeCode: employeeCode,
                companyId: companyId
             },
            data,
            {
                new: true,
                runValidators: true
            }
        )
    }
    async softDelete(companyId: Types.ObjectId, employeeCode:string) {
        return EmployeeModel.findOneAndUpdate(
            {
                employeeCode: employeeCode,
                companyId: companyId
             },
            { isActive:false },
            { new:true },
        )
    }
    async updateLastLogin(companyId: Types.ObjectId, employeeCode: string) {
        const employee = EmployeeModel.findOneAndUpdate(
            {
                employeeCode: employeeCode,
                companyId: companyId
            },
            { lastLogin: new Date() },
            {new:true}
        )
        return employee
    }
    async count(companyId: Types.ObjectId) {
        return EmployeeModel.countDocuments({
            companyId: companyId
        });
    }

    async countActive(companyId: Types.ObjectId){
        return EmployeeModel.countDocuments({
            companyId:companyId,
            status: EmployeeStatus.ACTIVE
        })
    }

    async countDeleted(companyId: Types.ObjectId){
        return EmployeeModel.countDocuments({
            companyId:companyId,
            isActive: false
        })
    }

    async assignGroups(companyId: Types.ObjectId, employeeCode: string, groupIds: string[]) {
        return EmployeeModel.findOneAndUpdate(
            { companyId: companyId, employeeCode: employeeCode, isActive:true },
            { groups: groupIds },
            {
                new: true,
                runValidators: true
            }
        )
    }
}

// keep it for later
// export class DepartmentRegistry{
//     async create(data: CreateDepartmentDto) {
//         return DepartmentModel.create(data);
//     }
//     async findById(id: string) {
//         return DepartmentModel.findOne({
//             _id: id,
//             isActive: true
//         })
//     }
//     async findByCode(code: string) {
//         return DepartmentModel.findOne({
//             code: code,
//             isActive: true
//         })
//     }
//     async findAll() {
//         return DepartmentModel.find({
//             isActive: true
//         });
//     }
//     async update(id:string, data: UpdateDepartmentDto) {
//         return DepartmentModel.findByIdAndUpdate(id, data,
//             {
//                 new: true,
//                 runValidators: true
//             }
//         )
//     } 
//     async softDelete(id: string) {
//         return DepartmentModel.findByIdAndUpdate(
//             id,
//             { isActive: false },
//             { new: true }
//     );
// }
// }