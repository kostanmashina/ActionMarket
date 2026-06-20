import { useUser } from '../context/UserContext';

const ProfilePage = () => {
  const { profile } = useUser();

  const progressPercent = Math.min(100, Math.round((profile.points / profile.nextLevelPoints) * 100));

  return (
    <section className="page-grid">
      <div className="page-controls">
        <div>
          <h2 className="section-title">Профиль</h2>
          <p>Твой прогресс, достижения и история активности.</p>
        </div>
      </div>
      <div className="grid-2">
        <div className="profile-box card panel">
          <div className="header-actions">
            <img className="avatar" src={profile.avatar} alt="avatar" />
            <div>
              <h3>{profile.name}</h3>
              <p>Уровень {profile.level}</p>
            </div>
          </div>
          <div className="metric-card card">
            <h3>{profile.points}</h3>
            <p>Текущий баланс очков</p>
          </div>
          <div className="metric-card card">
            <h3>{profile.streak}</h3>
            <p>Дней серии</p>
          </div>
          <div className="metric-card card">
            <h3>{profile.nextLevelPoints}</h3>
            <p>Очков до следующего уровня</p>
          </div>
          <div className="panel card">
            <h3>Прогресс до следующего уровня</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <p>{progressPercent}%</p>
          </div>
        </div>
        <div className="card panel">
          <h3>Достижения</h3>
          <ul className="list-reset">
            {profile.achievements.map((achievement) => (
              <li key={achievement.id} className="action-card-footer">
                <div>
                  <strong>{achievement.title}</strong>
                  <p>{achievement.subtitle}</p>
                </div>
                <span className={`status-pill ${achievement.unlocked ? 'status-available' : 'status-locked'}`}>
                  {achievement.unlocked ? 'Открыт' : 'Закрыт'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
