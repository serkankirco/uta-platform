import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { PostsModule } from './posts/posts.module';
import { PrismaModule } from './prisma/prisma.module';
import { BidsModule } from './bids/bids.module';
import { OrdersModule } from './orders/orders.module';
import { SettingsModule } from './settings/settings.module';
import { AdminUsersModule } from './admin-users/admin-users.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ConnectionsModule } from './connections/connections.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ScheduleModule } from '@nestjs/schedule';
import { MailModule } from './mail/mail.module';
import { HealthModule } from './health/health.module';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { join } from 'path';
import { UploadModule } from './upload/upload.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { MembershipPlansModule } from './membership-plans/membership-plans.module';
import { MembershipModule } from './membership/membership.module';
import { DocumentsModule } from './documents/documents.module';
import { MessagesModule } from './messages/messages.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    MailModule,
    HealthModule,
    MaintenanceModule,
    AuthModule, 
    CompaniesModule, 
    PostsModule, 
    PrismaModule, 
    BidsModule, 
    OrdersModule, 
    SettingsModule, 
    AdminUsersModule, 
    NotificationsModule,
    ConnectionsModule,
    UploadModule,
    AuditLogsModule,
    MembershipPlansModule,
    MembershipModule,
    DocumentsModule,
    MessagesModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      serveRoot: '/public',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
