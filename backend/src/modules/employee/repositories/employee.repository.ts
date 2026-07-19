import { EmployeeModel } from "../models/employee.model.js";
import type { CreateEmployeeDto } from "../dto/create-employee.dto.js";
import type { UpdateEmployeeDto } from "../dto/update-employee.dto.js";
import { EmployeeStatus } from "../interfaces/employee.interface.js";

export class EmployeeRepository{
    async create(data: CreateEmployeeDto) {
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
    async findByEmployeeCode(employeeCode: string) {
        return EmployeeModel.findOne({
            employeeCode: employeeCode,
            isActive: true
        }).populate({
            path: "groups",
            populate: {
                path: "permissions"
            }
        });
    }
    async findAll() {
        return EmployeeModel.find({
            isActive: true
        }).populate({
            path: "groups",
            populate: {
                path: "permissions"
            }
        });
    }
    async update(employeeCode: string, data: UpdateEmployeeDto) {
        console.log("employee repo ", employeeCode)
        return EmployeeModel.findOneAndUpdate(
            { employeeCode: employeeCode },
            data,
            {
                new: true,
                runValidators: true
            }
        )
    }
    async softDelete(employeeCode:string) {
        return EmployeeModel.findOneAndUpdate(
            { employeeCode: employeeCode },
            { isActive:false },
            { new:true },
        )
    }
    async updateLastLogin(employeeCode: string) {
        const employee = EmployeeModel.findOneAndUpdate(
            { employeeCode: employeeCode },
            { lastLogin: new Date() },
            {new:true}
        )
        return employee
    }
    async count() {
        return EmployeeModel.countDocuments();
    }

    async countActive(){
        return EmployeeModel.countDocuments({
            status: EmployeeStatus.ACTIVE
        })
    }

    async countDeleted(){
        return EmployeeModel.countDocuments({
            isActive: false
        })
    }

    async assignGroups(employeeCode: string, groupIds: string[]) {
        return EmployeeModel.findOneAndUpdate(
            { employeeCode: employeeCode, isActive:true },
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