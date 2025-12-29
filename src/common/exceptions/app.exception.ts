import { HttpException, HttpStatus } from '@nestjs/common';

export class AppException extends HttpException {
  constructor(
    public readonly errorCode: string,
    status: HttpStatus,
    public readonly args?: Record<string, any>,
  ) {
    super({ errorCode, args }, status);
  }
}
