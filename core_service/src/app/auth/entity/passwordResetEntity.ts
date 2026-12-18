class PasswordResetEntity {
  id: number;
  user_id: number;
  otphash: string;
  expiresAt: Date;
  consumedAt: Date;
  createdAt: Date;

  constructor(data: PasswordResetEntity) {
    this.id = data.id;
    this.otphash = data.otphash;
    this.user_id = data.user_id;
    this.consumedAt = data.consumedAt;
    this.createdAt = data.createdAt;
    this.expiresAt = data.expiresAt;
  }

  isExpired(): boolean {
    const now = new Date();
    return this.expiresAt < now;
  }
}
export default PasswordResetEntity;
