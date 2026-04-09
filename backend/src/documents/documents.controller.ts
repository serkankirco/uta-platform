import { Controller, Get, Post, Body, Param, Delete, Patch } from '@nestjs/common';
import { DocumentsService } from './documents.service';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  create(@Body() data: { title: string; type: string; fileUrl: string; companyId: string }) {
    return this.documentsService.create(data);
  }

  @Get('company/:companyId')
  findByCompany(@Param('companyId') companyId: string) {
    return this.documentsService.findByCompany(companyId);
  }

  @Delete(':id/:companyId')
  remove(@Param('id') id: string, @Param('companyId') companyId: string) {
    return this.documentsService.remove(id, companyId);
  }

  @Patch(':id/verify')
  verify(@Param('id') id: string) {
    return this.documentsService.verify(id);
  }
}
