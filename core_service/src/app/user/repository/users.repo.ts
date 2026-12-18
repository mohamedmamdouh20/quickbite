// Users Repository

import { catchAsync } from "../../../common/catchAsync/catchAsync.js";
import { db } from "../../../common/knex/knex.js";
import User from "../entity/User.js";
import { AppError } from "../../../common/error/AppError.js";
// used to implement the repository pattern for user entity using set of functions to perform CRUD operations on user entity

const userColumns = [
  "id",
  "email",
  "phone",
  "password_hash",
  "name",
  "system_role",
  "created_at",
  "updated_at",
  "deleted_at",
];

function toEntity(row: any): User {
  return new User({
    id: row.id,
    email: row.email,
    phone: row.phone,
    passwordHash: row.password_hash,
    name: row.name,
    systemRole: row.system_role,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  });
}

// note that repository functions should not throw errors, instead they should return undefined or null if the entity is not found or any other error occurs. The service layer and controller layer should handle the errors.

// repository function to find user by email
export async function findUserByEmail(
  email: string,
): Promise<User | undefined> {
  const row = await db("users")
    .select(userColumns)
    .where("email", email)
    .whereNull("deleted_at")
    .first();

  return row ? toEntity(row) : undefined;
}

export async function findUserByPhone(
  phone: string,
): Promise<User | undefined> {
  const row = await db("users")
    .select(userColumns)
    .where("phone", phone)
    .whereNull("deleted_at")
    .first();
  return row ? toEntity(row) : undefined;
}

export async function findUserByEmailOrPhone(
  phone: string,
  email: string,
): Promise<boolean> {
  const result = await db.raw(
    `SELECT EXISTS (SELECT 1 FROM users WHERE email = ? OR phone = ?) AS "exists";
    
    `,
    [email, phone],
  );

  return result.rows[0].exists;
}

export async function createUser(userData: Partial<User>): Promise<User> {
  const [row] = await db("users")
    .insert({
      email: userData.email,
      phone: userData.phone,
      password_hash: userData.passwordHash,
      name: userData.name,
      system_role: userData.systemRole,
      created_at: userData.createdAt ?? new Date(),
      updated_at: userData.updatedAt ?? new Date(),
      deleted_at: null,
    })
    .returning(userColumns);
  // .returning(userColumns) --> return the rows affected by the insert operation and the attribute specify the columns to be returned from the inserted row.
  return toEntity(row);
}

/* 
// repository function to get user by id
export async function getUserById(id: number): Promise<User | undefined> {
  const user = await db("users")
    .select(userColumns)
    .where("id", id)
    .whereNull("deleted_at")
    .first();

  return user ? toEntity(user) : undefined;
}

export async function isUserActive(id: number): Promise<boolean> {
  const user = await db("users").select("deleted_at").where("id", id).first();
  if (!user) {
    return false;
  }
  return !user.deleted_at;
}

// repository function to update user by id
export async function updateUserById(
  id: number,
  userData: Partial<User>,
): Promise<User | undefined> {
  const [row] = await db("users")
    .update({
      email: userData.email,
      phone: userData.phone,
      name: userData.name,
      updated_at: userData.updatedAt ?? new Date(),
    })
    .where("id", id)
    .returning(userColumns);

  return row ? toEntity(row) : undefined;
}
 */
