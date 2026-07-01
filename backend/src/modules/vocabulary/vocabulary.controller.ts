import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { VocabularyTheme } from '../../entities/vocabulary.entity';
import { VocabularyService } from './vocabulary.service';

@Controller('vocabulary')
export class VocabularyController {
  constructor(private readonly vocabularyService: VocabularyService) {}

  @Get()
  findByTheme(@Query('theme') theme?: VocabularyTheme) {
    if (theme) {
      return this.vocabularyService.findByTheme(theme);
    }
    return this.vocabularyService.findAllThemes();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.vocabularyService.findOne(id);
  }
}
