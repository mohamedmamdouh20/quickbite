import type { Request, Response, NextFunction } from "express";

import { AuthService } from "../service/auth.service.js";
import { RegisterRequestDto } from "../dto/auth.dto.js";
import type { SystemRole } from "../../user/enums.js";
import { AppError } from "../../../common/error/AppError.js";
import { catchAsync } from "../../../common/catchAsync/catchAsync.js";
import { validateBody } from "../../../common/validation/validate.js";

export class AuthController {
  private authServiceInstance: AuthService;

  constructor(private readonly authService: AuthService) {
    this.authServiceInstance = authService;
  }

  register: any = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      // 1- validate req.body
      const data = await validateBody<RegisterRequestDto>(
        RegisterRequestDto,
        req.body,
      );
      // 2- call service
      const result = await this.authServiceInstance.register(data);

      // 3 - response
      res.status(201).json(result);

      /*
      // const userId = req.user?.userId;
      // const role = req.user.role;
        if (!req.user) {
        throw new AppError("User not found", 400);
      }

      const email: string = req.user?.email;
      const phone = req.body.phone;
      const name = req.body.name;
      const password = req.body.password;
      const role: SystemRole = req.user?.role;

      const registerDtoObject: RegisterRequestDto = {
        email: email,
        phone: phone,
        name: name,
        password: password,
        role: role,
      };
      const resp = await this.authServiceInstance.register(registerDtoObject);

      if (!resp) {
        throw new AppError("bad request", 404);
      }

      res.status(200).json({
        resp,
      }); */
    },
  );
}

// export an instance of the authController
export const authController = new AuthController(new AuthService());
