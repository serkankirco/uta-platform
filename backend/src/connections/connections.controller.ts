import { Controller, Get, Post, Body, Patch, Param, Req, UseGuards } from '@nestjs/common';
import { ConnectionsService } from './connections.service';

@Controller('connections')
export class ConnectionsController {
  constructor(private readonly connectionsService: ConnectionsService) {}

  @Post('request')
  async request(@Body() body: { senderId: string, receiverId: string }) {
    return this.connectionsService.sendRequest(body.senderId, body.receiverId);
  }

  @Patch('respond/:id')
  async respond(@Param('id') id: string, @Body() body: { status: 'ACCEPTED' | 'REJECTED' }) {
    return this.connectionsService.respondToRequest(id, body.status);
  }

  @Get('my-network/:companyId')
  async myNetwork(@Param('companyId') companyId: string) {
    return this.connectionsService.getMyNetwork(companyId);
  }

  @Get('pending/:companyId')
  async pending(@Param('companyId') companyId: string) {
    return this.connectionsService.getPendingRequests(companyId);
  }

  @Get('suggestions/:companyId')
  async suggestions(@Param('companyId') companyId: string) {
    return this.connectionsService.getSuggestions(companyId);
  }
}
