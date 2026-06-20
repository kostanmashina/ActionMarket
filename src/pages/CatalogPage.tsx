import { useMemo } from 'react';
import { useUser } from '../context/UserContext';
import ActionCard from '../components/ActionCard';
import FilterPanel from '../components/FilterPanel';

const CatalogPage = () => {
  const { actions, searchTerm, filters } = useUser();

  const filteredActions = useMemo(() => {
    return actions.filter((action) => {
      const matchesSearch = [action.title, action.description, ...action.tags].some((text) =>
        text.toLowerCase().includes(searchTerm.toLowerCase())
      );
      const matchesCategory = filters.category === 'all' || action.category === filters.category;
      const matchesDifficulty = filters.difficulty === 'all' || action.difficulty === filters.difficulty;
      const matchesReward = action.reward <= filters.maxReward;
      return matchesSearch && matchesCategory && matchesDifficulty && matchesReward;
    });
  }, [actions, searchTerm, filters]);

  return (
    <section className="page-grid">
      <div className="page-controls">
        <div>
          <h2 className="section-title">Каталог действий</h2>
          <p>Найди цель, подходящий уровень и забери награду за выполнение.</p>
        </div>
      </div>
      <FilterPanel />
      <div className="grid-2">
        {filteredActions.map((action) => (
          <ActionCard key={action.id} action={action} />
        ))}
      </div>
      {filteredActions.length === 0 && <p>Ничего не найдено. Попробуйте изменить фильтры.</p>}
    </section>
  );
};

export default CatalogPage;
