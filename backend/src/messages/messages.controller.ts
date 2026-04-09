import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { SendMessageDto } from './dto/send-message.dto';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('send')
  send(@Query('senderId') senderId: string, @Body() dto: SendMessageDto) {
    return this.messagesService.send(senderId, dto);
  }

  @Get('conversations')
  getConversations(@Query('companyId') companyId: string) {
    return this.messagesService.getConversations(companyId);
  }

  @Get('conversations/:id')
  getMessages(@Param('id') conversationId: string, @Query('companyId') companyId: string) {
    return this.messagesService.getMessages(conversationId, companyId);
  }
}
