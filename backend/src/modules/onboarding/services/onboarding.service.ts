import { CompanyService } from "../../company/services/company.services.js";
import { PermissionServices } from "../../permission/services/permission.services.js";
import { GroupService } from "../../Group/services/group.service.js";
import { EmployeeService } from "../../employee/services/employee.service.js";


export class OnboardingService {
    constructor(
        private readonly companeyService: CompanyService,
        private readonly permissionServices: PermissionServices,
        private readonly groupService: GroupService,
        private readonly employeeService: EmployeeService,
    ) { };

    // async create()
}