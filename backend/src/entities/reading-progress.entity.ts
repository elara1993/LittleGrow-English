import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Child } from './child.entity';
import { ReadingBook } from './reading-book.entity';

@Entity('reading_progress')
export class ReadingProgress {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ name: 'child_id', unsigned: true })
  childId: number;

  @Column({ name: 'reading_book_id', unsigned: true })
  readingBookId: number;

  @Column({ name: 'current_page', type: 'tinyint', unsigned: true, default: 0 })
  currentPage: number;

  @Column({ type: 'tinyint', default: 0 })
  completed: boolean;

  @Column({ name: 'last_read_at', type: 'datetime', nullable: true })
  lastReadAt: Date | null;

  @ManyToOne(() => Child)
  @JoinColumn({ name: 'child_id' })
  child: Child;

  @ManyToOne(() => ReadingBook)
  @JoinColumn({ name: 'reading_book_id' })
  readingBook: ReadingBook;
}
