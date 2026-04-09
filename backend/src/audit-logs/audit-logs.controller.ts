import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';

@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly auditService: AuditLogsService) {}

  @Get()
  async getLogs(@Query('limit') limitStr: string) {
    const limit = limitStr ? parseInt(limitStr) : 20;
    return this.auditService.getRecentLogs(limit);
  }

  // Not: Normalde audit loglar API ucundan değil,
  // sistem içi servislerden (CompanyService vb.) çağrılarak oluşturulmalı.
  // Bu endpoint sadece test veya script amaçlı açık tutulabilir.
  @Post()
  async createManualLog(@Body() body: any) {
    return this.auditService.createLog(
      body.action, 
      body.entity, 
      body.entityId, 
      body.details, 
      body.adminId
    );
  }
}
