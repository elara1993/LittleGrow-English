import { IsEnum, IsInt, IsOptional, IsBoolean, Min } from 'class-validator';
import { ActivityType } from '../../../entities/learning-record.entity';

export class CreateLearningRecordDto {
  @IsInt()
  @Min(1)
  childId: number;

  @IsOptional()
  @IsInt()
  vocabularyId?: number;

  @IsOptional()
  @IsInt()
  readingBookId?: number;

  @IsEnum(['word_learn', 'word_repeat', 'game', 'reading', 'daily_task'])
  activityType: ActivityType;

  @IsOptional()
  @IsInt()
  @Min(0)
  durationSec?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  score?: number;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}
