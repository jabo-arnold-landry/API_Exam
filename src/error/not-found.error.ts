export default class NotFound extends Error {
  status: number;
  constructor(message = "no resources found!") {
    super(message);
    this.name = "not found";
    this.status = 404;
  }
}
