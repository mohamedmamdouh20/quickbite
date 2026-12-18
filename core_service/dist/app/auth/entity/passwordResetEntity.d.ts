declare class PasswordResetEntity {
    id: number;
    user_id: number;
    otphash: string;
    expires_at: Date;
    consumed_at: Date;
    created_at: Date;
    constructor(id: number, user_id: number, otphash: string, expires_at: Date, consumed_at: Date, created_at: Date);
    isExpired(): boolean;
}
export default PasswordResetEntity;
//# sourceMappingURL=passwordResetEntity.d.ts.map