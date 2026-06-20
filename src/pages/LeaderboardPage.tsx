import { useUser } from '../context/UserContext';

const LeaderboardPage = () => {
  const { leaderboard } = useUser();

  return (
    <section className="page-grid">
      <div className="page-controls">
        <div>
          <h2 className="section-title">Лидерборд</h2>
          <p>Топ пользователей по очкам и прогрессу.</p>
        </div>
      </div>
      <div className="leaderboard-card card panel">
        <div className="page-controls">
          <h3>Лучшие участники</h3>
        </div>
        <div>
          {leaderboard.map((user, index) => (
            <div key={user.id} className="leaderboard-row">
              <div>
                <strong>{index + 1}. {user.name}</strong>
                <p>Уровень {user.level}</p>
              </div>
              <div>
                <span className="reward-pill">{user.points} очков</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeaderboardPage;
