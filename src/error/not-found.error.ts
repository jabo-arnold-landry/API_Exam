import CustomError from "./errorObject.error";

export default class NotFound extends CustomError {
  constructor(message = "no resources found!") {
    super(message, 404, "not found");
  }
}
