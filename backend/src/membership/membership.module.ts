import { Module } from '@nestjs/common';
import { MembershipService } from './membership.service';
import { MembershipController } from './membership.controller';
import { PrismaModule } from '../prisma/prisma.module';

import { MembershipAutomationsService } from './membership-automations.service';
import { NotificationsModule } from '../notifications/notifications.module';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [PrismaModule, NotificationsModule, MailModule],
  controllers: [MembershipController],
  providers: [MembershipService, MembershipAutomationsService],
  exports: [MembershipService],
})
export class MembershipModule {}
