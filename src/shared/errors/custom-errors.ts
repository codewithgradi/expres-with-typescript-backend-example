export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}
export class NotFoundError extends AppError {
  constructor(message: string = "Resource not found") {
    super(message, 404);
  }
}
export class BadReuest extends AppError {
  constructor(message: string = "Bad Request") {
    super(message, 400);
  }
}

export class Unauthorized extends AppError {
  constructor(message: string = "Unauthorised") {
    super(message, 401);
  }
}
