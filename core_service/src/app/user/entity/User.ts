import type { SystemRole } from "../enums.js";

class User {
  id: number;
  email: string;
  phone: string;
  passwordHash: string;
  name: string;
  systemRole: SystemRole;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  constructor(data: Partial<User>) {
    this.id = data.id!;
    this.email = data.email!;
    this.phone = data.phone!;
    this.passwordHash = data.passwordHash!;
    this.name = data.name!;
    this.systemRole = data.systemRole!;
    this.deletedAt = data.deletedAt ?? null;
    this.updatedAt = data.updatedAt ?? new Date();
    this.createdAt = data.createdAt ?? new Date();
  }
}
export default User;
