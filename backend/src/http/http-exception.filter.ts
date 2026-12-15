import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { STATUS_CODES } from 'node:http';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  constructor(private readonly adapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const isHttpException = exception instanceof HttpException;
    const statusCode = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;
    const reason = STATUS_CODES[statusCode] ?? 'Request failed';
    let message = reason;
    let details: string[] = [];

    if (isHttpException && statusCode < 500) {
      const response = exception.getResponse();
      const description =
        typeof response === 'string'
          ? response
          : 'message' in response
            ? response.message
            : undefined;
      if (typeof description === 'string') message = description;
      if (Array.isArray(description)) {
        message = 'Request validation failed';
        details = description.filter(
          (item): item is string => typeof item === 'string',
        );
      }
    }
    if (statusCode >= 500)
      this.logger.error(`Request failed with HTTP ${statusCode}`);

    const context = host.switchToHttp();
    this.adapterHost.httpAdapter.reply(
      context.getResponse(),
      {
        error: {
          statusCode,
          code: reason.toUpperCase().replace(/[^A-Z0-9]+/g, '_'),
          message,
          details,
        },
      },
      statusCode,
    );
  }
}
