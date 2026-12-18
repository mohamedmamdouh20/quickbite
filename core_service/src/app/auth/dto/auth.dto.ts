// DTO: data transfer object
// it is type we define it to represent the data we want to send(response) or receive(request)
// we will define the request object shape

import {
  IsEnum,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from "class-validator";
import { IsEmail } from "class-validator";
import { SystemRole } from "../../user/enums.js";

// structural validation is to check if (empty, null, isEmail, >= 0)
// business validation is to check if (user exists, password match, email already exists, etc..)
// we will use class-validator package to do the structural validation
// in cmd: npm install class-transformer class-validator
export class RegisterRequestDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(11)
  phone!: string;

  @IsString()
  @MinLength(1)
  name!: string;

  @IsString()
  @MinLength(8)
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        "Password is too weak. It must contain at least 8 characters, including uppercase, lowercase, number, and symbol.",
    },
  )
  password!: string;

  @IsEnum(SystemRole)
  role!: SystemRole;
}
