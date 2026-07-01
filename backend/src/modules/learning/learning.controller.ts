import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { LearningService } from './learning.service';
import { CreateLearningRecordDto } from './dto/create-learning-record.dto';

@Controller('learning')
export class LearningController {
  constructor(private readonly learningService: LearningService) {}

  @Post('records')
  createRecord(@Body() dto: CreateLearningRecordDto) {
    return this.learningService.createRecord(dto);
  }

  @Get('records')
  getRecords(
    @Query('childId', ParseIntPipe) childId: number,
    @Query('limit') limit?: string,
  ) {
    return this.learningService.getRecordsByChild(childId, limit ? parseInt(limit, 10) : 20);
  }
}
