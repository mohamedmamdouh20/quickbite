class User {
    id;
    email;
    phone;
    password;
    name;
    system_role;
    created_at;
    updated_at;
    deleted_at;
    constructor(id, email, phone, password, name, system_role, created_at, updated_at, deleted_at) {
        this.id = id;
        this.email = email;
        this.phone = phone;
        this.password = password;
        this.name = name;
        this.system_role = system_role;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.deleted_at = deleted_at;
    }
}
export default User;
//# sourceMappingURL=User.js.map