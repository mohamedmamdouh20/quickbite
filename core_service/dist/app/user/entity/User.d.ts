import type { SystemRole } from "../enums.js";
declare class User {
    id: number;
    email: string;
    phone: string;
    password: string;
    name: string;
    system_role: SystemRole;
    created_at: Date;
    updated_at: Date;
    deleted_at: Date;
    constructor(id: number, email: string, phone: string, password: string, name: string, system_role: SystemRole, created_at: Date, updated_at: Date, deleted_at: Date);
}
export default User;
//# sourceMappingURL=User.d.ts.map