/** An API failure that keeps the HTTP status, so callers can tell a 404 apart. */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}