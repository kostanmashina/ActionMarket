import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import ActionCard from '../components/ActionCard';

const HomePage = () => {
  const { profile, actions } = useUser();
  const featured = actions.slice(0, 3);

  return (
    <section className="page-grid">
      <div className="hero-panel card">
        <div>
          <div className="badge">Action Market</div>
          <h1>Действуй. Получай очки. Расти каждый день.</h1>
          <p>
            Маркетплейс действий, где каждое задание — это шаг к новому уровню. Выполняй задачи,
            зарабатывай очки, открывай комбинации и попадай в топ.
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="button-primary">
              Перейти в каталог
            </Link>
            <Link to="/profile" className="button-secondary">
              Мой профиль
            </Link>
          </div>
        </div>
        <div className="metric-card card">
          <div>
            <h3>{profile.points}</h3>
            <p>Очков на балансе</p>
          </div>
          <div>
            <h3>{profile.level}</h3>
            <p>Уровень</p>
          </div>
          <div>
            <h3>{profile.streak}</h3>
            <p>Дней подряд</p>
          </div>
        </div>
      </div>
      <div className="page-section">
        <div className="page-controls">
          <h2 className="section-title">Рекомендуемые действия</h2>
          <Link to="/catalog" className="button-ghost">
            Смотреть все
          </Link>
        </div>
        <div className="grid-2">
          {featured.map((action) => (
            <ActionCard key={action.id} action={action} />
          ))}
        </div>
      </div>
      <div className="page-section">
        <div className="card panel">
          <h2 className="section-title">Ежедневные задания</h2>
          <div className="stats-row">
            <div className="metric-card card">
              <h3>+25 очков</h3>
              <p>За выполнение утреннего задания</p>
            </div>
            <div className="metric-card card">
              <h3>+40 очков</h3>
              <p>За серию из 3 действий подряд</p>
            </div>
            <div className="metric-card card">
              <h3>+10 очков</h3>
              <p>За добавление своего действия</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
