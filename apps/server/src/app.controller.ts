import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { vesper } from '@basement/shared';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/health')
  healthCheck(): string {
    console.log(vesper);

    return 'OK';
  }
}
