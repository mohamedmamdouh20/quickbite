import { AppError } from "../../../common/error/AppError.js";
import { SystemRole } from "../../user/enums.js";
import {
  createUser,
  findUserByEmail,
  findUserByEmailOrPhone,
  findUserByPhone,
} from "../../user/repository/users.repo.js";
import type { RegisterRequestDto } from "../dto/auth.dto.js";
import {
  CannotSignUpAsSystemAdmin,
  UserAlreadyExistsError,
} from "../errors/errors.js";
import {
  createAccessToken,
  createRefreshToken,
  hashPassword,
} from "../utils/utils.js";

export class AuthService {
  // DTO: data transfer object
  // it is type we define it to represent the data we want to send(response) or receive(request)
  register = async (data: RegisterRequestDto) => {
    if (data.role == SystemRole.SYSTEM_ADMIN) {
      throw CannotSignUpAsSystemAdmin;
    }

    // 1- check if user exists by email or by phone number

    /* const [emailUser, phoneUser] = await Promise.all([
      findUserByEmail(data.email),
      findUserByPhone(data.phone),
    ]);
    */

    const existing: boolean = await findUserByEmailOrPhone(
      data.phone,
      data.email,
    );

    // 2- if user exists, throw error

    /* if (emailUser || phoneUser) {
      throw new AppError("Email or phone already exists", 409);
     */

    if (existing) {
      throw UserAlreadyExistsError;
    }

    // 3- if user does not exist:
    // 3.1- hash the password
    // we will use bcrypt and jwt
    // in cmd: npm i jsonwebtoken @types/jsonwebtoken bcrypt @types/bcrypt
    const hashedPassword = await hashPassword(data.password);

    // 3.2- create the user in the database
    const now = new Date();
    const user = await createUser({
      email: data.email,
      phone: data.phone,
      name: data.name,
      passwordHash: hashedPassword,
      systemRole: data.role,
      createdAt: now,
      updatedAt: now,
    });
    // 3.3 create a JWT token for the user
    const payload = {
      userId: user.id,
      role: user.systemRole,
      email: user.email,
    };
    const accessToken = createAccessToken(payload);
    const refreshToken = createRefreshToken(payload);
    // 3.4- return the JWT token and the user data
    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        systemRole: user.systemRole,
      },
    };
  };
}
