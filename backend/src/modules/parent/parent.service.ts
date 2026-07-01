import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Child } from '../../entities/child.entity';
import { ChildVocabulary } from '../../entities/child-vocabulary.entity';
import { LearningRecord } from '../../entities/learning-record.entity';

@Injectable()
export class ParentService {
  constructor(
    @InjectRepository(Child)
    private readonly childRepo: Repository<Child>,
    @InjectRepository(ChildVocabulary)
    private readonly childVocabRepo: Repository<ChildVocabulary>,
    @InjectRepository(LearningRecord)
    private readonly recordRepo: Repository<LearningRecord>,
  ) {}

  async getStats(childId: number) {
    const child = await this.childRepo.findOne({ where: { id: childId } });
    if (!child) throw new NotFoundException(`Child ${childId} not found`);

    const vocabularyCount = await this.childVocabRepo.count({ where: { childId } });

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const weeklyRecords = await this.recordRepo
      .createQueryBuilder('r')
      .where('r.child_id = :childId', { childId })
      .andWhere('r.learned_at >= :weekAgo', { weekAgo })
      .getMany();

    const weeklyMinutes = Math.round(
      weeklyRecords.reduce((sum, r) => sum + r.durationSec, 0) / 60,
    );

    const speakingLabels = {
      beginner: { label: '启蒙级', stars: 1, description: '能跟读简单单词' },
      elementary: { label: '基础级', stars: 2, description: '能说出简单句子' },
      intermediate: { label: '进阶级', stars: 3, description: '能进行简单对话' },
    };

    const readingLabels = {
      A: { label: 'Level A', description: '认识基础词汇，简单句型' },
      B: { label: 'Level B', description: '能阅读短句绘本' },
      C: { label: 'Level C', description: '能阅读简单故事' },
      D: { label: 'Level D', description: '能独立阅读章节书' },
    };

    const recentActivity = await this.recordRepo.find({
      where: { childId },
      order: { learnedAt: 'DESC' },
      take: 7,
      relations: ['vocabulary'],
    });

    return {
      child: {
        id: child.id,
        name: child.name,
        age: child.age,
      },
      vocabularyCount,
      totalMinutes: child.totalMinutes,
      weeklyMinutes,
      streakDays: child.streakDays,
      speakingLevel: {
        level: child.speakingLevel,
        ...speakingLabels[child.speakingLevel],
      },
      readingLevel: {
        level: child.readingLevel,
        ...readingLabels[child.readingLevel],
      },
      weeklyActivity: this.buildWeeklyChart(weeklyRecords),
      recentActivity: recentActivity.map((r) => ({
        id: r.id,
        type: r.activityType,
        word: r.vocabulary?.word ?? null,
        durationSec: r.durationSec,
        learnedAt: r.learnedAt,
      })),
    };
  }

  private buildWeeklyChart(records: LearningRecord[]) {
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    const chart = days.map((day, index) => ({ day, minutes: 0, index }));

    for (const record of records) {
      const d = new Date(record.learnedAt);
      const dayIndex = d.getDay();
      chart[dayIndex].minutes += Math.round(record.durationSec / 60);
    }

    return chart;
  }
}
