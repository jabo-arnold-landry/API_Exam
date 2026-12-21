import { ErrorRequestHandler } from "express";
import CustomError from "../error/errorObject.error";

export const errorHandler: ErrorRequestHandler = (
  err,
  _Req,
  res,
  _next,
): void => {
  const error = err as CustomError;
  const errorMessage = error.message;
  const status = error.status || 500;

  res.status(status).json({
    status: error.name,
    message: errorMessage,
  });
};
