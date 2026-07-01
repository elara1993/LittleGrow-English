import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from './user.entity';
import { LearningRecord } from './learning-record.entity';

export type PetType = 'bunny' | 'cat' | 'dog' | 'dragon';
export type SpeakingLevel = 'beginner' | 'elementary' | 'intermediate';
export type ReadingLevel = 'A' | 'B' | 'C' | 'D';

@Entity('children')
export class Child {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ name: 'user_id', unsigned: true })
  userId: number;

  @Column({ length: 50 })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  avatar: string | null;

  @Column({ type: 'tinyint', unsigned: true, default: 4 })
  age: number;

  @Column({ name: 'pet_type', type: 'enum', enum: ['bunny', 'cat', 'dog', 'dragon'], default: 'bunny' })
  petType: PetType;

  @Column({ name: 'pet_level', type: 'tinyint', unsigned: true, default: 1 })
  petLevel: number;

  @Column({ name: 'pet_exp', type: 'int', unsigned: true, default: 0 })
  petExp: number;

  @Column({ name: 'streak_days', type: 'int', unsigned: true, default: 0 })
  streakDays: number;

  @Column({ name: 'last_learn_date', type: 'date', nullable: true })
  lastLearnDate: string | null;

  @Column({ name: 'speaking_level', type: 'enum', enum: ['beginner', 'elementary', 'intermediate'], default: 'beginner' })
  speakingLevel: SpeakingLevel;

  @Column({ name: 'reading_level', type: 'enum', enum: ['A', 'B', 'C', 'D'], default: 'A' })
  readingLevel: ReadingLevel;

  @Column({ name: 'total_minutes', type: 'int', unsigned: true, default: 0 })
  totalMinutes: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.children)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => LearningRecord, (record) => record.child)
  learningRecords: LearningRecord[];
}
