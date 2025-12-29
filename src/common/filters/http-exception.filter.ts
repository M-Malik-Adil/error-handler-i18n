import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
  } from '@nestjs/common';
  import { I18nContext } from 'nestjs-i18n';
  
  @Catch()
  export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
      const ctx = host.switchToHttp();
      const response = ctx.getResponse();
      const request = ctx.getRequest();
  
      const i18n = I18nContext.current(host);
  
      let status = HttpStatus.INTERNAL_SERVER_ERROR;
      let errorCode = 'INTERNAL_ERROR';
  
      if (exception instanceof HttpException) {
        status = exception.getStatus();
        const res: any = exception.getResponse();
        errorCode = res?.errorCode || errorCode;
      }
  
      const message = i18n?.t(`error.${errorCode}`) || errorCode;
  
      response.status(status).json({
        statusCode: status,
        message,
        errorCode,
        path: request.url,
        timestamp: new Date().toISOString(),
      });
    }
  }
  