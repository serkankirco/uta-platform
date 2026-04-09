import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MembershipPlansService } from './membership-plans.service';

@Controller('membership-plans')
export class MembershipPlansController {
  constructor(private readonly membershipPlansService: MembershipPlansService) {}

  @Get()
  findAll() {
    return this.membershipPlansService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.membershipPlansService.findOne(id);
  }

  @Post()
  create(@Body() data: { name: string; price: number; interval: string; features: string }) {
    return this.membershipPlansService.create(data);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: { name?: string; price?: number; interval?: string; features?: string; isActive?: boolean }) {
    return this.membershipPlansService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.membershipPlansService.remove(id);
  }
}
