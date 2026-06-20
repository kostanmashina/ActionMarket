import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const ActionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { actions, completeAction } = useUser();
  const action = useMemo(() => actions.find((item) => item.id === id), [actions, id]);

  if (!action) {
    return (
      <section className="page-grid">
        <div className="card panel">
          <h2>Действие не найдено</h2>
          <button className="button-secondary" onClick={() => navigate('/catalog')}>
            Вернуться в каталог
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-grid">
      <div className="card panel">
        <div className="page-controls">
          <div>
            <span className={`status-pill status-${action.status}`}>{action.status === 'locked' ? 'Требуется уровень' : action.status === 'completed' ? 'Выполнено' : 'Готово'}</span>
            <h2 className="section-title">{action.title}</h2>
            <p>{action.description}</p>
          </div>
          <button className="button-secondary" onClick={() => navigate('/catalog')}>
            Вернуться назад
          </button>
        </div>
        <div className="grid-2">
          <div className="panel card">
            <h3>Условия выполнения</h3>
            <p>{action.details}</p>
            <ul className="list-reset">
              <li>Категория: {action.category}</li>
              <li>Сложность: {action.difficulty}</li>
              <li>Время: {action.duration}</li>
              <li>Награда: {action.reward} очков</li>
            </ul>
          </div>
          <div className="panel card">
            <h3>Прогресс</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${action.progress}%` }} />
            </div>
            <p>{action.progress}% выполнено</p>
            <button className="button-primary" disabled={action.status !== 'available'} onClick={() => completeAction(action.id)}>
              {action.status === 'completed' ? 'Уже выполнено' : 'Подтвердить результат'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActionDetailPage;
