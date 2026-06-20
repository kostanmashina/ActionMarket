import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ActionItem } from '../types';
import { useUser } from '../context/UserContext';

const CreateActionPage = () => {
  const navigate = useNavigate();
  const { addAction } = useUser();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [category, setCategory] = useState('productivity');
  const [reward, setReward] = useState(40);
  const [duration, setDuration] = useState(20);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newAction: ActionItem = {
      id: `a-${Date.now()}`,
      title: title || 'Новое действие',
      category: category as any,
      description: description || 'Описание нового задания.',
      reward,
      difficulty,
      duration: `${duration} мин`,
      status: 'available',
      progress: 0,
      tags: [category, difficulty],
      details: description || 'Добавьте подробное условие выполнения.'
    };

    addAction(newAction);
    navigate('/catalog');
  };

  return (
    <section className="page-grid">
      <div className="page-controls">
        <div>
          <h2 className="section-title">Создать собственное действие</h2>
          <p>Добавь задачу, она появится в каталоге и принесёт очки другим участникам.</p>
        </div>
      </div>
      <div className="create-card card panel">
        <form onSubmit={handleSubmit} className="page-grid">
          <label>
            Название действия
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Например, Утренняя медитация" />
          </label>
          <label>
            Краткое описание
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={4} placeholder="Опиши, что нужно сделать" />
          </label>
          <div className="filters-row">
            <label>
              Категория
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="productivity">Productivity</option>
                <option value="wellness">Wellness</option>
                <option value="social">Social</option>
                <option value="learning">Learning</option>
                <option value="creative">Creative</option>
              </select>
            </label>
            <label>
              Сложность
              <select value={difficulty} onChange={(event) => setDifficulty(event.target.value as any)}>
                <option value="easy">Лёгкая</option>
                <option value="medium">Средняя</option>
                <option value="hard">Сложная</option>
              </select>
            </label>
            <label>
              Вознаграждение
              <input type="number" value={reward} onChange={(event) => setReward(Number(event.target.value))} min={10} max={200} />
            </label>
          </div>
          <label>
            Время выполнения (минуты)
            <input type="number" value={duration} onChange={(event) => setDuration(Number(event.target.value))} min={5} max={480} />
          </label>
          <div className="page-controls">
            <button type="submit" className="button-primary">
              Опубликовать действие
            </button>
            <button type="button" className="button-secondary" onClick={() => navigate('/catalog')}>
              Отмена
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CreateActionPage;
