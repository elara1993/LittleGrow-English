import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LearningRecord } from '../../entities/learning-record.entity';
import { Child } from '../../entities/child.entity';
import { ChildVocabulary } from '../../entities/child-vocabulary.entity';
import { LearningController } from './learning.controller';
import { LearningService } from './learning.service';

@Module({
  imports: [TypeOrmModule.forFeature([LearningRecord, Child, ChildVocabulary])],
  controllers: [LearningController],
  providers: [LearningService],
})
export class LearningModule {}
