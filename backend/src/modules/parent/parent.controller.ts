import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ParentService } from './parent.service';

@Controller('parent')
export class ParentController {
  constructor(private readonly parentService: ParentService) {}

  @Get('stats/:childId')
  getStats(@Param('childId', ParseIntPipe) childId: number) {
    return this.parentService.getStats(childId);
  }
}
