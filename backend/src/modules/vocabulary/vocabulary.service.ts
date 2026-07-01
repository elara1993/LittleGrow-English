import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vocabulary, VocabularyTheme } from '../../entities/vocabulary.entity';

@Injectable()
export class VocabularyService {
  constructor(
    @InjectRepository(Vocabulary)
    private readonly vocabRepo: Repository<Vocabulary>,
  ) {}

  async findByTheme(theme: VocabularyTheme) {
    return this.vocabRepo.find({
      where: { theme },
      order: { sortOrder: 'ASC' },
    });
  }

  async findOne(id: number) {
    const word = await this.vocabRepo.findOne({ where: { id } });
    if (!word) throw new NotFoundException(`Vocabulary ${id} not found`);
    return word;
  }

  async findAllThemes() {
    const themes: VocabularyTheme[] = ['animals', 'fruits', 'colors', 'family', 'numbers'];
    const result = await Promise.all(
      themes.map(async (theme) => ({
        theme,
        count: await this.vocabRepo.count({ where: { theme } }),
      })),
    );
    return result;
  }
}
