import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Child } from './child.entity';
import { Vocabulary } from './vocabulary.entity';

@Entity('child_vocabulary')
export class ChildVocabulary {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ name: 'child_id', unsigned: true })
  childId: number;

  @Column({ name: 'vocabulary_id', unsigned: true })
  vocabularyId: number;

  @Column({ name: 'mastery_level', type: 'tinyint', unsigned: true, default: 1 })
  masteryLevel: number;

  @Column({ name: 'learned_at', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  learnedAt: Date;

  @ManyToOne(() => Child)
  @JoinColumn({ name: 'child_id' })
  child: Child;

  @ManyToOne(() => Vocabulary)
  @JoinColumn({ name: 'vocabulary_id' })
  vocabulary: Vocabulary;
}
