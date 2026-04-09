import { Controller, Post, Body } from '@nestjs/common';
import { MaintenanceService } from './maintenance.service';

@Controller('maintenance')
export class MaintenanceController {
  constructor(private readonly maintenanceService: MaintenanceService) {}

  @Post('optimize')
  optimizeDatabase() {
    return this.maintenanceService.optimizeDatabase();
  }

  @Post('clear-logs')
  clearLogs(@Body('days') days?: number) {
    return this.maintenanceService.clearOldLogs(days);
  }

  @Post('cleanup')
  systemCleanup() {
    return this.maintenanceService.systemCleanup();
  }
}
