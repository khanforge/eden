
import { AuthenticatedUser } from "../../modules/employee/interfaces/authenticated-user.interface.js";

declare global{
    namespace Express{
        interface Request{
            user?: AuthenticatedUser
        }
    }
}
export { }