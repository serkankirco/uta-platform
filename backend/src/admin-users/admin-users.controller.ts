import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AdminUsersService } from './admin-users.service';
import { CreateAdminUserDto } from './dto/create-admin-user.dto';

@Controller('admin-users')
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  @Get()
  findAll() {
    return this.adminUsersService.findAll();
  }

  @Post()
  create(@Body() data: CreateAdminUserDto) {
    console.log('🚀 Admin User Creation Request:', data);
    return this.adminUsersService.create(data);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.adminUsersService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.adminUsersService.delete(id);
  }
}
