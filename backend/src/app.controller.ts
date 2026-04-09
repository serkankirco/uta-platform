import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return {
       status: 'UTA_SYSTEM_CORE_ACTIVE',
       version: '1.0.0-PRO',
       message: '🚀 Ulusal Tedarik Ağı Backend Servisleri Yayında!'
    };
  }
}
