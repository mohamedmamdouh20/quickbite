import type { SystemRole } from "../../app/user/enums.ts";

// extend the interface Request with some variables and data that we will need
// importing the SystemRole changed the .d.ts from global script to a external module so we redeclare it as global
declare global {
  namespace Express {
    interface Request {
      correlationId?: string;
      user?: {
        userId: number;
        role: SystemRole;
        email: string;
      };
    }
  }
}
export {};
// so we can always access this data from the request object as we go in our middlewares
