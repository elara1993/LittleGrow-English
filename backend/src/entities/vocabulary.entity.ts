import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export type VocabularyTheme = 'animals' | 'fruits' | 'colors' | 'family' | 'numbers';

@Entity('vocabulary')
export class Vocabulary {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ length: 100 })
  word: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  phonetic: string | null;

  @Column({ length: 100 })
  translation: string;

  @Column({ type: 'enum', enum: ['animals', 'fruits', 'colors', 'family', 'numbers'] })
  theme: VocabularyTheme;

  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  imageUrl: string | null;

  @Column({ name: 'audio_url', type: 'varchar', length: 500, nullable: true })
  audioUrl: string | null;

  @Column({ name: 'example_en', type: 'varchar', length: 255, nullable: true })
  exampleEn: string | null;

  @Column({ name: 'example_zh', type: 'varchar', length: 255, nullable: true })
  exampleZh: string | null;

  @Column({ type: 'tinyint', unsigned: true, default: 1 })
  difficulty: number;

  @Column({ name: 'sort_order', type: 'int', unsigned: true, default: 0 })
  sortOrder: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
