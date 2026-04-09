import { Controller, Post, Body, Get, Put, Param, Query, Delete } from '@nestjs/common';
import { BidsService } from './bids.service';
import { CreateBidDto } from './dto/create-bid.dto';

@Controller('bids')
export class BidsController {
  constructor(private readonly bidsService: BidsService) {}

  @Post()
  create(@Body() createBidDto: CreateBidDto) {
    return this.bidsService.create(createBidDto);
  }

  @Get()
  findAll(@Query('companyId') companyId?: string) {
    return this.bidsService.findAll(companyId);
  }

  @Put(':id/counter')
  updateCounter(
    @Param('id') id: string,
    @Body('counterAmount') counterAmount: number,
    @Body('counterNote') counterNote?: string,
  ) {
    return this.bidsService.updateCounter(id, counterAmount, counterNote);
  }

  @Put(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    return this.bidsService.updateStatus(id, status);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bidsService.remove(id);
  }
}
