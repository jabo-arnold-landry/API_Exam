import CustomError from "./errorObject.error";

export default class BadRequestError extends CustomError {
  constructor(message: string) {
    super(message, 400, "bad request!");
  }
}
