export default class CustomError extends Error {
  status: number;

  constructor(
    message = "something went wrong please try again",
    status: number,
    name: string,
  ) {
    super(message);
    this.status = status;
    this.name = name;
  }
}
