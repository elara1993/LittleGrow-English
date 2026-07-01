-- LittleGrow English Database Schema
-- MySQL 8.0+

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS littlegrow_english
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE littlegrow_english;

-- 家长用户表
CREATE TABLE users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(100) NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 儿童档案表
CREATE TABLE children (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id         INT UNSIGNED NOT NULL,
  name            VARCHAR(50)  NOT NULL,
  avatar          VARCHAR(255) DEFAULT NULL,
  age             TINYINT UNSIGNED NOT NULL DEFAULT 4,
  pet_type        ENUM('bunny','cat','dog','dragon') NOT NULL DEFAULT 'bunny',
  pet_level       TINYINT UNSIGNED NOT NULL DEFAULT 1,
  pet_exp         INT UNSIGNED NOT NULL DEFAULT 0,
  streak_days     INT UNSIGNED NOT NULL DEFAULT 0,
  last_learn_date DATE DEFAULT NULL,
  speaking_level  ENUM('beginner','elementary','intermediate') NOT NULL DEFAULT 'beginner',
  reading_level   ENUM('A','B','C','D') NOT NULL DEFAULT 'A',
  total_minutes   INT UNSIGNED NOT NULL DEFAULT 0,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_children_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_children_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 词汇表
CREATE TABLE vocabulary (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  word          VARCHAR(100) NOT NULL,
  phonetic      VARCHAR(100) DEFAULT NULL,
  translation   VARCHAR(100) NOT NULL,
  theme         ENUM('animals','fruits','colors','family','numbers') NOT NULL,
  image_url     VARCHAR(500) DEFAULT NULL,
  audio_url     VARCHAR(500) DEFAULT NULL,
  example_en    VARCHAR(255) DEFAULT NULL,
  example_zh    VARCHAR(255) DEFAULT NULL,
  difficulty    TINYINT UNSIGNED NOT NULL DEFAULT 1,
  sort_order    INT UNSIGNED NOT NULL DEFAULT 0,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_vocabulary_theme (theme),
  INDEX idx_vocabulary_word (word)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 学习记录表
CREATE TABLE learning_records (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  child_id        INT UNSIGNED NOT NULL,
  vocabulary_id   INT UNSIGNED DEFAULT NULL,
  reading_book_id INT UNSIGNED DEFAULT NULL,
  activity_type   ENUM('word_learn','word_repeat','game','reading','daily_task') NOT NULL,
  duration_sec    INT UNSIGNED NOT NULL DEFAULT 0,
  score           TINYINT UNSIGNED DEFAULT NULL,
  completed       TINYINT(1) NOT NULL DEFAULT 1,
  learned_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_records_child FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
  CONSTRAINT fk_records_vocab FOREIGN KEY (vocabulary_id) REFERENCES vocabulary(id) ON DELETE SET NULL,
  INDEX idx_records_child (child_id),
  INDEX idx_records_date (learned_at),
  INDEX idx_records_type (activity_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 分级阅读绘本表
CREATE TABLE reading_books (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title         VARCHAR(200) NOT NULL,
  title_zh      VARCHAR(200) DEFAULT NULL,
  level         ENUM('A','B','C','D') NOT NULL,
  cover_url     VARCHAR(500) DEFAULT NULL,
  page_count    TINYINT UNSIGNED NOT NULL DEFAULT 8,
  word_count    INT UNSIGNED NOT NULL DEFAULT 0,
  description   TEXT DEFAULT NULL,
  sort_order    INT UNSIGNED NOT NULL DEFAULT 0,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_books_level (level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 阅读进度表（扩展）
CREATE TABLE reading_progress (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  child_id        INT UNSIGNED NOT NULL,
  reading_book_id INT UNSIGNED NOT NULL,
  current_page    TINYINT UNSIGNED NOT NULL DEFAULT 0,
  completed       TINYINT(1) NOT NULL DEFAULT 0,
  last_read_at    DATETIME DEFAULT NULL,
  CONSTRAINT fk_progress_child FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
  CONSTRAINT fk_progress_book FOREIGN KEY (reading_book_id) REFERENCES reading_books(id) ON DELETE CASCADE,
  UNIQUE KEY uk_child_book (child_id, reading_book_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 儿童已掌握词汇（扩展）
CREATE TABLE child_vocabulary (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  child_id        INT UNSIGNED NOT NULL,
  vocabulary_id   INT UNSIGNED NOT NULL,
  mastery_level   TINYINT UNSIGNED NOT NULL DEFAULT 1,
  learned_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cv_child FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
  CONSTRAINT fk_cv_vocab FOREIGN KEY (vocabulary_id) REFERENCES vocabulary(id) ON DELETE CASCADE,
  UNIQUE KEY uk_child_vocab (child_id, vocabulary_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 补充 learning_records 外键到 reading_books
ALTER TABLE learning_records
  ADD CONSTRAINT fk_records_book FOREIGN KEY (reading_book_id) REFERENCES reading_books(id) ON DELETE SET NULL;

SET FOREIGN_KEY_CHECKS = 1;
