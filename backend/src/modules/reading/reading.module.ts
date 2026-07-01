import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReadingBook } from '../../entities/reading-book.entity';
import { ReadingProgress } from '../../entities/reading-progress.entity';
import { ReadingController } from './reading.controller';
import { ReadingService } from './reading.service';

@Module({
  imports: [TypeOrmModule.forFeature([ReadingBook, ReadingProgress])],
  controllers: [ReadingController],
  providers: [ReadingService],
})
export class ReadingModule {}
