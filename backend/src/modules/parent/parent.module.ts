import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Child } from '../../entities/child.entity';
import { ChildVocabulary } from '../../entities/child-vocabulary.entity';
import { LearningRecord } from '../../entities/learning-record.entity';
import { ParentController } from './parent.controller';
import { ParentService } from './parent.service';

@Module({
  imports: [TypeOrmModule.forFeature([Child, ChildVocabulary, LearningRecord])],
  controllers: [ParentController],
  providers: [ParentService],
})
export class ParentModule {}
