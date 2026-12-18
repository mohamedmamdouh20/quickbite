import { AppError } from "../../../common/error/AppError.js";

export const UserAlreadyExistsError = new AppError(
  "User Already Exists with same phone or email",
  400,
);

export const CannotSignUpAsSystemAdmin = new AppError(
  "Cant Register As System Admin ",
  403,
);
