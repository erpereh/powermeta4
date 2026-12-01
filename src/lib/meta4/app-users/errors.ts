export type Meta4AppUsersErrorCode =
  | "APP_USERS_FETCH_FAILED"
  | "APP_USER_NOT_FOUND"
  | "APP_USER_FORBIDDEN";

export class Meta4AppUsersError extends Error {
  readonly code: Meta4AppUsersErrorCode;

  constructor(code: Meta4AppUsersErrorCode, message: string) {
    super(message);
    this.name = "Meta4AppUsersError";
    this.code = code;
  }
}

export const isMeta4AppUsersError = (error: unknown): error is Meta4AppUsersError =>
  error instanceof Meta4AppUsersError;
