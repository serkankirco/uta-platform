import { Controller, Get, Post, Body, Param, Request, UseGuards } from '@nestjs/common';
import { MembershipService } from './membership.service';

@Controller('membership')
export class MembershipController {
  constructor(private readonly membershipService: MembershipService) {}

  @Get('status/:companyId')
  getStatus(@Param('companyId') companyId: string) {
    return this.membershipService.getMembershipStatus(companyId);
  }

  @Post('upgrade')
  upgrade(@Body() data: { companyId: string; planId: string }) {
    // In a real app, we would verify payment here
    return this.membershipService.upgradeMembership(data.companyId, data.planId);
  }
}
