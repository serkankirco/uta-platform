import { Controller, Get, Post, Body, Param, Patch, Query } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  async findByCompany(@Query('companyId') companyId: string) {
    return this.notificationsService.findByCompany(companyId);
  }

  @Post()
  async create(@Body() data: { companyId: string; type: string; message: string }) {
    return this.notificationsService.create(data);
  }

  @Patch(':id/read')
  async markAsRead(@Param('id') id: string) {
    return this.notificationsService.markAsRead(id);
  }

  @Post('read-all')
  async markAllAsRead(@Body('companyId') companyId: string) {
    return this.notificationsService.markAllAsRead(companyId);
  }
}
