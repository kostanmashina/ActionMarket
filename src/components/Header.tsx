import type { KeyboardEvent } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const Header = () => {
  const { profile, searchTerm, setSearchTerm } = useUser();
  const navigate = useNavigate();

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      navigate('/catalog');
    }
  };

  return (
    <header className="app-header card">
      <div className="header-inner">
        <div className="brand" onClick={() => navigate('/')}> 
          <span>Action</span>Market
        </div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Главная
          </NavLink>
          <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Каталог
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Выполненные
          </NavLink>
          <NavLink to="/leaderboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Рейтинг
          </NavLink>
        </div>
        <div className="header-actions">
          <input
            className="search-input"
            type="search"
            placeholder="Поиск действий"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            onKeyDown={handleSearchKeyDown}
          />
          <div className="badge">{profile.points} очков</div>
          <button className="button-secondary" onClick={() => navigate('/create')}>
            + Добавить действие
          </button>
          <div className="profile-chip" onClick={() => navigate('/profile')} role="button" aria-label="Перейти в профиль">
            <img className="avatar" src={profile.avatar} alt="avatar" />
            <span>{profile.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
