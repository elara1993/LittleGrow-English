import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReadingBook, BookLevel } from '../../entities/reading-book.entity';
import { ReadingProgress } from '../../entities/reading-progress.entity';

@Injectable()
export class ReadingService {
  constructor(
    @InjectRepository(ReadingBook)
    private readonly bookRepo: Repository<ReadingBook>,
    @InjectRepository(ReadingProgress)
    private readonly progressRepo: Repository<ReadingProgress>,
  ) {}

  async findByLevel(level?: BookLevel) {
    const where = level ? { level } : {};
    return this.bookRepo.find({ where, order: { sortOrder: 'ASC' } });
  }

  async findOne(id: number) {
    const book = await this.bookRepo.findOne({ where: { id } });
    if (!book) throw new NotFoundException(`Book ${id} not found`);
    return book;
  }

  async getProgress(childId: number, level?: BookLevel) {
    const books = await this.findByLevel(level);
    const progressList = await this.progressRepo.find({ where: { childId } });
    const progressMap = new Map(progressList.map((p) => [p.readingBookId, p]));

    return books.map((book) => {
      const progress = progressMap.get(book.id);
      return {
        ...book,
        currentPage: progress?.currentPage ?? 0,
        completed: progress?.completed ?? false,
        progressPercent: progress
          ? Math.round((progress.currentPage / book.pageCount) * 100)
          : 0,
      };
    });
  }
}
