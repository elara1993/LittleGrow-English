import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Child } from '../../entities/child.entity';
import { LearningRecord } from '../../entities/learning-record.entity';
import { ChildVocabulary } from '../../entities/child-vocabulary.entity';

@Injectable()
export class ChildrenService {
  constructor(
    @InjectRepository(Child)
    private readonly childRepo: Repository<Child>,
    @InjectRepository(LearningRecord)
    private readonly recordRepo: Repository<LearningRecord>,
    @InjectRepository(ChildVocabulary)
    private readonly childVocabRepo: Repository<ChildVocabulary>,
  ) {}

  async findOne(id: number) {
    const child = await this.childRepo.findOne({ where: { id } });
    if (!child) throw new NotFoundException(`Child ${id} not found`);
    return child;
  }

  async getDashboard(childId: number) {
    const child = await this.findOne(childId);

    const vocabCount = await this.childVocabRepo.count({ where: { childId } });
    const totalVocab = 18; // from seed data; could be dynamic

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayRecords = await this.recordRepo
      .createQueryBuilder('r')
      .where('r.child_id = :childId', { childId })
      .andWhere('r.learned_at >= :today', { today: todayStart })
      .getMany();

    const dailyTasks = [
      { id: 1, title: '学习 3 个新单词', icon: '📚', completed: todayRecords.filter((r) => r.activityType === 'word_learn').length >= 3, target: 3, current: Math.min(todayRecords.filter((r) => r.activityType === 'word_learn').length, 3) },
      { id: 2, title: '跟读练习 2 次', icon: '🎤', completed: todayRecords.filter((r) => r.activityType === 'word_repeat').length >= 2, target: 2, current: Math.min(todayRecords.filter((r) => r.activityType === 'word_repeat').length, 2) },
      { id: 3, title: '阅读 1 本绘本', icon: '📖', completed: todayRecords.some((r) => r.activityType === 'reading'), target: 1, current: todayRecords.some((r) => r.activityType === 'reading') ? 1 : 0 },
    ];

    const petEmojis: Record<string, string> = { bunny: '🐰', cat: '🐱', dog: '🐶', dragon: '🐉' };
    const expToNextLevel = child.petLevel * 100;

    const mapThemes = [
      { id: 'animals', name: '动物', emoji: '🦁', color: '#FFB347', unlocked: true, progress: 40 },
      { id: 'fruits', name: '水果', emoji: '🍎', color: '#FF6B6B', unlocked: true, progress: 20 },
      { id: 'colors', name: '颜色', emoji: '🌈', color: '#4ECDC4', unlocked: true, progress: 30 },
      { id: 'family', name: '家庭', emoji: '👨‍👩‍👧', color: '#A78BFA', unlocked: vocabCount >= 5, progress: 10 },
      { id: 'numbers', name: '数字', emoji: '🔢', color: '#60A5FA', unlocked: vocabCount >= 8, progress: 0 },
    ];

    return {
      child: {
        id: child.id,
        name: child.name,
        avatar: child.avatar,
        age: child.age,
      },
      pet: {
        type: child.petType,
        emoji: petEmojis[child.petType] || '🐰',
        level: child.petLevel,
        exp: child.petExp,
        expToNextLevel,
        expPercent: Math.min(100, Math.round((child.petExp / expToNextLevel) * 100)),
      },
      streakDays: child.streakDays,
      dailyTasks,
      learningProgress: {
        vocabularyLearned: vocabCount,
        vocabularyTotal: totalVocab,
        percent: Math.round((vocabCount / totalVocab) * 100),
        readingLevel: child.readingLevel,
        speakingLevel: child.speakingLevel,
      },
      mapThemes,
    };
  }
}
