import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { AppException } from './common/exceptions/app.exception';
import { HttpStatus } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('error')
  throwError() {
    throw new AppException('USER_NOT_FOUND', HttpStatus.NOT_FOUND);
  }
}
