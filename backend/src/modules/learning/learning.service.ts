import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LearningRecord } from '../../entities/learning-record.entity';
import { Child } from '../../entities/child.entity';
import { ChildVocabulary } from '../../entities/child-vocabulary.entity';
import { CreateLearningRecordDto } from './dto/create-learning-record.dto';

@Injectable()
export class LearningService {
  constructor(
    @InjectRepository(LearningRecord)
    private readonly recordRepo: Repository<LearningRecord>,
    @InjectRepository(Child)
    private readonly childRepo: Repository<Child>,
    @InjectRepository(ChildVocabulary)
    private readonly childVocabRepo: Repository<ChildVocabulary>,
  ) {}

  async createRecord(dto: CreateLearningRecordDto) {
    const record = this.recordRepo.create({
      childId: dto.childId,
      vocabularyId: dto.vocabularyId ?? null,
      readingBookId: dto.readingBookId ?? null,
      activityType: dto.activityType,
      durationSec: dto.durationSec ?? 0,
      score: dto.score ?? null,
      completed: dto.completed ?? true,
    });

    const saved = await this.recordRepo.save(record);

    if (dto.vocabularyId && dto.activityType === 'word_learn') {
      const existing = await this.childVocabRepo.findOne({
        where: { childId: dto.childId, vocabularyId: dto.vocabularyId },
      });
      if (!existing) {
        await this.childVocabRepo.save(
          this.childVocabRepo.create({
            childId: dto.childId,
            vocabularyId: dto.vocabularyId,
            masteryLevel: 1,
          }),
        );
      }
    }

    const durationMin = Math.ceil((dto.durationSec ?? 0) / 60);
    if (durationMin > 0) {
      await this.childRepo.increment({ id: dto.childId }, 'totalMinutes', durationMin);
    }

    await this.childRepo.increment({ id: dto.childId }, 'petExp', 10);
    await this.childRepo.update(dto.childId, {
      lastLearnDate: new Date().toISOString().split('T')[0],
    });

    return saved;
  }

  async getRecordsByChild(childId: number, limit = 20) {
    return this.recordRepo.find({
      where: { childId },
      order: { learnedAt: 'DESC' },
      take: limit,
      relations: ['vocabulary'],
    });
  }
}
