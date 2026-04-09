import { Controller, Get, Post, Body, Delete, Param } from '@nestjs/common';
import { SettingsService } from './settings.service';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('categories')
  getCategories() {
    return this.settingsService.getCategories();
  }

  @Post('categories')
  createCategory(@Body('name') name: string) {
    return this.settingsService.createCategory(name);
  }

  @Delete('categories/:id')
  deleteCategory(@Param('id') id: string) {
    return this.settingsService.deleteCategory(id);
  }

  @Get('sectors')
  getSectors() {
    return this.settingsService.getSectors();
  }

  @Post('sectors')
  createSector(@Body('name') name: string) {
    return this.settingsService.createSector(name);
  }

  @Delete('sectors/:id')
  deleteSector(@Param('id') id: string) {
    return this.settingsService.deleteSector(id);
  }

  @Get('config')
  getConfig() {
    return this.settingsService.getConfig();
  }

  @Post('config')
  setConfig(@Body('key') key: string, @Body('value') value: string) {
    return this.settingsService.setConfig(key, value);
  }
}
