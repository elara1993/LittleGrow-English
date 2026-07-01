import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Child } from './child.entity';
import { Vocabulary } from './vocabulary.entity';
import { ReadingBook } from './reading-book.entity';

export type ActivityType = 'word_learn' | 'word_repeat' | 'game' | 'reading' | 'daily_task';

@Entity('learning_records')
export class LearningRecord {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ name: 'child_id', unsigned: true })
  childId: number;

  @Column({ name: 'vocabulary_id', type: 'int', unsigned: true, nullable: true })
  vocabularyId: number | null;

  @Column({ name: 'reading_book_id', type: 'int', unsigned: true, nullable: true })
  readingBookId: number | null;

  @Column({ name: 'activity_type', type: 'enum', enum: ['word_learn', 'word_repeat', 'game', 'reading', 'daily_task'] })
  activityType: ActivityType;

  @Column({ name: 'duration_sec', type: 'int', unsigned: true, default: 0 })
  durationSec: number;

  @Column({ type: 'tinyint', unsigned: true, nullable: true })
  score: number | null;

  @Column({ type: 'tinyint', default: 1 })
  completed: boolean;

  @Column({ name: 'learned_at', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  learnedAt: Date;

  @ManyToOne(() => Child, (child) => child.learningRecords)
  @JoinColumn({ name: 'child_id' })
  child: Child;

  @ManyToOne(() => Vocabulary, { nullable: true })
  @JoinColumn({ name: 'vocabulary_id' })
  vocabulary: Vocabulary | null;

  @ManyToOne(() => ReadingBook, { nullable: true })
  @JoinColumn({ name: 'reading_book_id' })
  readingBook: ReadingBook | null;
}
