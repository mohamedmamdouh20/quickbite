class PasswordResetEntity {
    id;
    user_id;
    otphash;
    expires_at;
    consumed_at;
    created_at;
    constructor(id, user_id, otphash, expires_at, consumed_at, created_at) {
        this.consumed_at = consumed_at;
        this.created_at = created_at;
        this.expires_at = expires_at;
        this.id = id;
        this.otphash = otphash;
        this.user_id = user_id;
    }
    isExpired() {
        const now = new Date();
        return this.expires_at < now;
    }
}
export default PasswordResetEntity;
//# sourceMappingURL=passwordResetEntity.js.map