import './load-env';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChildrenModule } from './modules/children/children.module';
import { VocabularyModule } from './modules/vocabulary/vocabulary.module';
import { LearningModule } from './modules/learning/learning.module';
import { ReadingModule } from './modules/reading/reading.module';
import { ParentModule } from './modules/parent/parent.module';
import { User } from './entities/user.entity';
import { Child } from './entities/child.entity';
import { Vocabulary } from './entities/vocabulary.entity';
import { LearningRecord } from './entities/learning-record.entity';
import { ReadingBook } from './entities/reading-book.entity';
import { ReadingProgress } from './entities/reading-progress.entity';
import { ChildVocabulary } from './entities/child-vocabulary.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USERNAME || 'littlegrow',
      password: process.env.DB_PASSWORD || 'littlegrow123',
      database: process.env.DB_DATABASE || 'littlegrow_english',
      entities: [
        User,
        Child,
        Vocabulary,
        LearningRecord,
        ReadingBook,
        ReadingProgress,
        ChildVocabulary,
      ],
      synchronize: false,
    }),
    ChildrenModule,
    VocabularyModule,
    LearningModule,
    ReadingModule,
    ParentModule,
  ],
})
export class AppModule {}
