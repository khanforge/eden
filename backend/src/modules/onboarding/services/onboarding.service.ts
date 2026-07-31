import { onboardingDto } from "../dto/onboarding-create.dto.js";
// import { CompanyRepository } from "../../company/repositories/company.respository.js";
// import { EmployeeRepository } from "../../employee/repositories/employee.repository.js";
// import { GroupRepository } from "../../Group/repositories/group.repositroy.js";
// import { PermissionRepository } from "../../permission/repositories/permission.repositories.js";
import { CompanyService } from "../../company/services/company.services.js";
import { EmployeeService } from "../../employee/services/employee.service.js";
import { GroupService } from "../../Group/services/group.service.js";
import { PermissionServices } from "../../permission/services/permission.services.js";
import { PERMISSIONS } from "../Constants/permissions.js";
import { GROUPS } from "../Constants/groups.js"

export class OnboardingService{
    constructor(
        private readonly companyService: CompanyService,
        private readonly employeeService: EmployeeService,
        private readonly groupService: GroupService,
        private readonly permissionService: PermissionServices,
    ) { };
    async create(data: onboardingDto) {
        const companyData = data.companyData;
        const company = await this.companyService.create(companyData);
        for (const permission of PERMISSIONS)
            await this.permissionService.create(company.slug, permission);
        
        const permissionMap: Record<string, string> = {}
        const permissions = await this.permissionService.getAll(company.slug);
        for (const permission of permissions)
            permissionMap[permission.code] = permission._id.toString()

        let superAdminGrpId:string|undefined;

        for (const grp of GROUPS) {
            const permissionIds = []
            for (const code of grp.permissionCode) {
                const permissionId = permissionMap[code];
                if (!permissionId) {
                    throw new Error(`Permission '${code}' not found`);
                }
                permissionIds.push(permissionId);
            }
            const group = await this.groupService.create(company.slug, {
                name: grp.name,
                description: grp.description,
                permissions: permissionIds,
                isActive:true
            })
            if (group.name == "Super Admin")
                superAdminGrpId = group._id.toString()
        }
        if (!superAdminGrpId) {
            throw new Error("Super Admin group was not created.");
        }

        const employeeData = data.employeeData;
        const employee = await this.employeeService.create(
            company.slug,
            employeeData
        )

        await this.groupService.assignGroups(
            company.slug,
            employee.employeeCode,
            [superAdminGrpId]
        )
        
    }
}

