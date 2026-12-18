// this functions will be used to validate the req.body against any DTO used in a generic way
// in the RegisterDto for example we set multiple decorators that need to be executed
// so here we will execute the decorators from any DTO
// these decorators will have errors for the input as result of validation
// so here we collect all these errors and make a structured response with them

import { validate } from "class-validator";
import { AppError } from "../error/AppError.js";

// it takes a generic type and this type must be extending the class Object
// cls: is the DTO class
// body is the user input body may be json or anything
export async function validateBody<T extends Object>(
  cls: new () => T,
  body: unknown,
): Promise<T> {
  // create instance of the input instance
  /* 
  for example the DTO object structure:
  {
    email, phone, password
  }
  the input body object:
  {
    email, phone, passport, system_role
  }
  he will put the email of body in the DTO email body and phone too
  and neglect passport and system_role
  */
  const instance = Object.assign(new cls(), body);
  // will use the validate function from the class-validate library
  // whitelist is to ignore and remove any attribute not defined in the DTO sent
  const errors = await validate(instance, { whitelist: true });
  if (errors.length > 0) {
    // loop over the errors from the validate function
    // messages is array that each index is the error message
    // e.constraints is the constraints that failed the validation
    // if no constraints failed we return empty object
    const messages: string[] = errors.flatMap((e) =>
      Object.values(e.constraints ?? {}),
    );
    throw new AppError(messages.join(","), 400);
  }
  return instance; // actual class after the validation
}
