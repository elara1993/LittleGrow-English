import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { BookLevel } from '../../entities/reading-book.entity';
import { ReadingService } from './reading.service';

@Controller('reading')
export class ReadingController {
  constructor(private readonly readingService: ReadingService) {}

  @Get('books')
  findBooks(@Query('level') level?: BookLevel) {
    return this.readingService.findByLevel(level);
  }

  @Get('books/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.readingService.findOne(id);
  }

  @Get('progress/:childId')
  getProgress(
    @Param('childId', ParseIntPipe) childId: number,
    @Query('level') level?: BookLevel,
  ) {
    return this.readingService.getProgress(childId, level);
  }
}
