import { useUser } from '../context/UserContext';

const FilterPanel = () => {
  const { filters, setFilters } = useUser();

  return (
    <div className="card panel">
      <div className="page-controls">
        <h2 className="section-title">Фильтры</h2>
      </div>
      <div className="filters-row">
        <label>
          Категория
          <select value={filters.category} onChange={(event) => setFilters({ category: event.target.value })}>
            <option value="all">Все категории</option>
            <option value="wellness">Wellness</option>
            <option value="productivity">Productivity</option>
            <option value="social">Social</option>
            <option value="learning">Learning</option>
            <option value="creative">Creative</option>
          </select>
        </label>
        <label>
          Сложность
          <select value={filters.difficulty} onChange={(event) => setFilters({ difficulty: event.target.value })}>
            <option value="all">Все уровни</option>
            <option value="easy">Лёгкие</option>
            <option value="medium">Средние</option>
            <option value="hard">Сложные</option>
          </select>
        </label>
        <label>
          Награда до: {filters.maxReward}
          <input
            type="range"
            min="0"
            max="150"
            value={filters.maxReward}
            onChange={(event) => setFilters({ maxReward: Number(event.target.value) })}
          />
        </label>
      </div>
      <div className="filter-summary">
        <span>Категория: {filters.category === 'all' ? 'Все' : filters.category}</span>
        <span>Сложность: {filters.difficulty === 'all' ? 'Любая' : filters.difficulty}</span>
        <span>Макс. очков: {filters.maxReward}</span>
      </div>
    </div>
  );
};

export default FilterPanel;
