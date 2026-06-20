import { useUser } from '../context/UserContext';

const HistoryPage = () => {
  const { profile } = useUser();

  return (
    <section className="page-grid">
      <div className="page-controls">
        <div>
          <h2 className="section-title">История выполненных действий</h2>
          <p>Смотрим, какие задачи уже закрыты и сколько очков заработано.</p>
        </div>
      </div>
      <div className="history-card card panel">
        <div className="page-controls">
          <div>
            <h3>Выполнено целей: {profile.completedActions.length}</h3>
            <p>Последние завершённые действия отображаются ниже.</p>
          </div>
        </div>
        {profile.completedActions.length > 0 ? (
          profile.completedActions.map((record) => (
            <div key={`${record.actionId}-${record.date}`} className="history-row">
              <div>
                <strong>{record.title}</strong>
                <p>{record.date}</p>
              </div>
              <span className="reward-pill">+{record.reward}</span>
            </div>
          ))
        ) : (
          <p>Пока нет завершённых действий.</p>
        )}
      </div>
    </section>
  );
};

export default HistoryPage;
