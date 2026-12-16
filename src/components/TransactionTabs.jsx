export default function TransactionTabs({
  activeType,
  onTypeChange,
  activePeriod,
  onPeriodChange,
  sortBy,
  onSortChange,
  counts,
}) {
  const typeTabs = [
    { id: 'all', label: `Все (${counts.all})` },
    { id: 'income', label: `Доходы (${counts.income})` },
    { id: 'expense', label: `Расходы (${counts.expense})` },
  ];

  const periodTabs = [
    { id: 'today', label: 'Сегодня' },
    { id: 'week', label: 'Неделя' },
    { id: 'month', label: 'Месяц' },
  ];

  return (
    <div className="tabs-bar">
      <div className="tabs-group">
        <div className="pill-tabs">
          {typeTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`pill-tab ${activeType === tab.id ? 'pill-tab--active' : ''}`}
              onClick={() => onTypeChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="period-tabs">
          {periodTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`period-tab ${activePeriod === tab.id ? 'period-tab--active' : ''}`}
              onClick={() => onPeriodChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <select
        className="sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Сортировка транзакций"
      >
        <option value="date">По дате (сначала новые)</option>
        <option value="amount">По сумме (сначала крупные)</option>
      </select>
    </div>
  );
}
