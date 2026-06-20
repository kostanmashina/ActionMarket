import { ActionItem, LeaderboardUser, UserProfile } from '../types';

export const mockActions: ActionItem[] = [
  {
    id: 'a1',
    title: 'Утренний ритуал продуктивности',
    category: 'productivity',
    description: 'Проведи 15 минут на планирование дня и настройку задач.',
    reward: 45,
    difficulty: 'easy',
    duration: '15 мин',
    status: 'available',
    progress: 0,
    tags: ['утро', 'фокус', 'планирование'],
    details:
      'Запиши 3 ключевые цели дня, выбери 1 приоритетную задачу и раздели её на шаги. Это действие повышает концентрацию и готовит тебя к успеху.'
  },
  {
    id: 'a2',
    title: 'Победить 30-минутный креативный марафон',
    category: 'creative',
    description: 'Создай визуальную идею, набросок или короткий сценарий за полчаса.',
    reward: 90,
    difficulty: 'medium',
    duration: '30 мин',
    status: 'available',
    progress: 0,
    tags: ['креатив', 'дизайн', 'контент'],
    details:
      'Выбери тему, нарисуй схему, сделай стилизованный набросок или придумай сюжет для мини-поста. Важно завершить минимум одну идею.'
  },
  {
    id: 'a3',
    title: 'Звонок другу для мотивации',
    category: 'social',
    description: 'Свяжись с близким человеком и поддержи его в важном деле.',
    reward: 35,
    difficulty: 'easy',
    duration: '10 мин',
    status: 'available',
    progress: 0,
    tags: ['общение', 'эмпатия', 'поддержка'],
    details:
      'Проведи короткий разговор, узнай, как у человека дела, и предложи практическую помощь или мотивацию.'
  },
  {
    id: 'a4',
    title: 'Час самообразования: новый навык',
    category: 'learning',
    description: 'Изучи новый навык за 60 минут с помощью видео или статьи.',
    reward: 110,
    difficulty: 'hard',
    duration: '60 мин',
    status: 'available',
    progress: 0,
    tags: ['обучение', 'рост', 'развитие'],
    details:
      'Выбери тему, посмотри обучающее видео или прочитай статью, затем запиши 3 ключевые вывода и шаги для практики.'
  },
  {
    id: 'a5',
    title: 'Мини-детокс: 20 минут без соцсетей',
    category: 'wellness',
    description: 'Отключись от телефона и посвяти время отдыху или прогулке.',
    reward: 55,
    difficulty: 'easy',
    duration: '20 мин',
    status: 'available',
    progress: 0,
    tags: ['здоровье', 'фокус', 'детокс'],
    details:
      'Выключи уведомления, оставь телефон в другой комнате и займись дыхательными упражнениями, прогулкой или чтением.'
  }
];

export const mockProfile: UserProfile = {
  id: 'u1',
  name: 'Алексей',
  avatar: 'https://api.dicebear.com/6.x/avataaars/svg?seed=action-market',
  level: 1,
  points: 0,
  streak: 0,
  nextLevelPoints: 500,
  achievements: [
    { id: 'ach1', title: 'Начало пути', subtitle: 'Зарегистрирован и готов к действию', unlocked: true },
    { id: 'ach2', title: 'Серия из 3', subtitle: 'Выполнил 3 задания подряд', unlocked: false },
    { id: 'ach3', title: 'Креативный поток', subtitle: 'Выполнил 5 творческих действий', unlocked: false }
  ],
  completedActions: []
};

export const mockLeaderboard: LeaderboardUser[] = [
  { id: 'u2', name: 'Мария', points: 1920, level: 9 },
  { id: 'u3', name: 'Иван', points: 1760, level: 8 },
  { id: 'u4', name: 'Екатерина', points: 1140, level: 5 },
  { id: 'u5', name: 'Дмитрий', points: 980, level: 5 },
  { id: 'u1', name: 'Алексей', points: 0, level: 1 }
];
