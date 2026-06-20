import { useNavigate } from 'react-router-dom';
import { ActionItem } from '../types';
import { useUser } from '../context/UserContext';

interface Props {
  action: ActionItem;
}

const difficultyLabel = {
  easy: 'Легко',
  medium: 'Средне',
  hard: 'Сложно'
};

const ActionCard = ({ action }: Props) => {
  const navigate = useNavigate();
  const { completeAction } = useUser();

  return (
    <article className="action-card card">
      <div className="action-card-body">
        <div className={`status-pill status-${action.status}`}>{action.status === 'locked' ? 'Требуется уровень' : action.status === 'completed' ? 'Выполнено' : 'Готово'}</div>
        <h3 className="action-title">{action.title}</h3>
        <p>{action.description}</p>
        <div className="action-tags">
          <span className="tag">{difficultyLabel[action.difficulty]}</span>
          <span className="tag">{action.duration}</span>
          <span className="tag">{action.reward} очков</span>
        </div>
      </div>
      <div className="action-card-footer">
        <button
          className="button-primary"
          disabled={action.status !== 'available'}
          onClick={() => completeAction(action.id)}
        >
          Выполнить
        </button>
        <button className="button-secondary" onClick={() => navigate(`/catalog/${action.id}`)}>
          Подробнее
        </button>
      </div>
    </article>
  );
};

export default ActionCard;
