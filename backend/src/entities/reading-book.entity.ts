import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export type BookLevel = 'A' | 'B' | 'C' | 'D';

@Entity('reading_books')
export class ReadingBook {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ length: 200 })
  title: string;

  @Column({ name: 'title_zh', type: 'varchar', length: 200, nullable: true })
  titleZh: string | null;

  @Column({ type: 'enum', enum: ['A', 'B', 'C', 'D'] })
  level: BookLevel;

  @Column({ name: 'cover_url', type: 'varchar', length: 500, nullable: true })
  coverUrl: string | null;

  @Column({ name: 'page_count', type: 'tinyint', unsigned: true, default: 8 })
  pageCount: number;

  @Column({ name: 'word_count', type: 'int', unsigned: true, default: 0 })
  wordCount: number;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ name: 'sort_order', type: 'int', unsigned: true, default: 0 })
  sortOrder: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
