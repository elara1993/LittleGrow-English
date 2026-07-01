USE littlegrow_english;

-- 示例家长
INSERT INTO users (email, password_hash, name) VALUES
('parent@littlegrow.com', '$2b$10$placeholder_hash', '小明妈妈');

-- 示例儿童
INSERT INTO children (user_id, name, avatar, age, pet_type, pet_level, pet_exp, streak_days, last_learn_date, speaking_level, reading_level, total_minutes) VALUES
(1, '小明', NULL, 5, 'bunny', 3, 240, 7, CURDATE(), 'elementary', 'B', 320);

-- 动物主题词汇
INSERT INTO vocabulary (word, phonetic, translation, theme, image_url, example_en, example_zh, difficulty, sort_order) VALUES
('cat', '/kæt/', '猫', 'animals', '/images/words/cat.png', 'The cat is sleeping.', '猫咪在睡觉。', 1, 1),
('dog', '/dɒɡ/', '狗', 'animals', '/images/words/dog.png', 'I have a dog.', '我有一只狗。', 1, 2),
('bird', '/bɜːd/', '鸟', 'animals', '/images/words/bird.png', 'The bird can fly.', '鸟儿会飞。', 1, 3),
('fish', '/fɪʃ/', '鱼', 'animals', '/images/words/fish.png', 'Fish live in water.', '鱼生活在水里。', 1, 4),
('rabbit', '/ˈræbɪt/', '兔子', 'animals', '/images/words/rabbit.png', 'The rabbit hops.', '兔子在跳。', 1, 5);

-- 水果主题
INSERT INTO vocabulary (word, phonetic, translation, theme, image_url, example_en, example_zh, difficulty, sort_order) VALUES
('apple', '/ˈæpl/', '苹果', 'fruits', '/images/words/apple.png', 'I like apples.', '我喜欢苹果。', 1, 1),
('banana', '/bəˈnɑːnə/', '香蕉', 'fruits', '/images/words/banana.png', 'The banana is yellow.', '香蕉是黄色的。', 1, 2),
('orange', '/ˈɒrɪndʒ/', '橙子', 'fruits', '/images/words/orange.png', 'An orange is round.', '橙子是圆的。', 1, 3);

-- 颜色主题
INSERT INTO vocabulary (word, phonetic, translation, theme, image_url, example_en, example_zh, difficulty, sort_order) VALUES
('red', '/red/', '红色', 'colors', '/images/words/red.png', 'The apple is red.', '苹果是红色的。', 1, 1),
('blue', '/bluː/', '蓝色', 'colors', '/images/words/blue.png', 'The sky is blue.', '天空是蓝色的。', 1, 2),
('yellow', '/ˈjeləʊ/', '黄色', 'colors', '/images/words/yellow.png', 'The sun is yellow.', '太阳是黄色的。', 1, 3);

-- 家庭主题
INSERT INTO vocabulary (word, phonetic, translation, theme, image_url, example_en, example_zh, difficulty, sort_order) VALUES
('mom', '/mɒm/', '妈妈', 'family', '/images/words/mom.png', 'I love my mom.', '我爱妈妈。', 1, 1),
('dad', '/dæd/', '爸爸', 'family', '/images/words/dad.png', 'My dad is tall.', '爸爸很高。', 1, 2),
('baby', '/ˈbeɪbi/', '宝宝', 'family', '/images/words/baby.png', 'The baby is cute.', '宝宝很可爱。', 1, 3);

-- 数字主题
INSERT INTO vocabulary (word, phonetic, translation, theme, image_url, example_en, example_zh, difficulty, sort_order) VALUES
('one', '/wʌn/', '一', 'numbers', '/images/words/one.png', 'I have one cat.', '我有一只猫。', 1, 1),
('two', '/tuː/', '二', 'numbers', '/images/words/two.png', 'Two birds fly.', '两只鸟在飞。', 1, 2),
('three', '/θriː/', '三', 'numbers', '/images/words/three.png', 'Three apples.', '三个苹果。', 1, 3);

-- 分级阅读绘本
INSERT INTO reading_books (title, title_zh, level, cover_url, page_count, word_count, description, sort_order) VALUES
('My Pet Cat', '我的宠物猫', 'A', '/images/books/my-pet-cat.png', 8, 32, '认识可爱的小猫咪', 1),
('Red Apple', '红苹果', 'A', '/images/books/red-apple.png', 6, 24, '学习颜色和水果', 2),
('At the Zoo', '在动物园', 'B', '/images/books/at-the-zoo.png', 12, 80, '认识各种动物', 1),
('My Family', '我的家人', 'B', '/images/books/my-family.png', 10, 60, '介绍家庭成员', 2),
('Count to Ten', '数到十', 'C', '/images/books/count-to-ten.png', 14, 120, '学习数字 1-10', 1),
('A Day at School', '在学校的一天', 'D', '/images/books/day-at-school.png', 16, 200, '学校生活故事', 1);

-- 示例学习记录
INSERT INTO learning_records (child_id, vocabulary_id, activity_type, duration_sec, score, completed) VALUES
(1, 1, 'word_learn', 120, 90, 1),
(1, 2, 'word_learn', 90, 85, 1),
(1, 1, 'word_repeat', 60, 95, 1),
(1, NULL, 'daily_task', 300, NULL, 1);

-- 已掌握词汇
INSERT INTO child_vocabulary (child_id, vocabulary_id, mastery_level) VALUES
(1, 1, 3),
(1, 2, 2);

-- 阅读进度
INSERT INTO reading_progress (child_id, reading_book_id, current_page, completed, last_read_at) VALUES
(1, 1, 8, 1, NOW()),
(1, 2, 4, 0, NOW());
