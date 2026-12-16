const CATEGORY_COLORS = {
  Продукты: '#10B981',
  Рестораны: '#F59E0B',
  Транспорт: '#3B82F6',
  Развлечения: '#8B5CF6',
  Жилье: '#EC4899',
  Остальное: '#94A3B8',
};

export default function CategoryChart({ transactions, onSelectCategory }) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  const grouped = Object.keys(CATEGORY_COLORS).map((cat) => {
    const sum = expenses
      .filter((t) => t.category === cat)
      .reduce((acc, t) => acc + t.amount, 0);
    const percent = totalExpense > 0 ? Math.round((sum / totalExpense) * 100) : 0;
    return {
      name: cat,
      amount: sum,
      percent,
      color: CATEGORY_COLORS[cat],
    };
  });

  // Формируем сегменты для круговой диаграммы conic-gradient
  let currentAngle = 0;
  const gradientParts = grouped
    .filter((item) => item.percent > 0)
    .map((item) => {
      const start = currentAngle;
      const end = currentAngle + (item.percent * 3.6);
      currentAngle = end;
      return `${item.color} ${start}deg ${end}deg`;
    });

  const chartBackground =
    gradientParts.length > 0
      ? `conic-gradient(${gradientParts.join(', ')})`
      : '#E2E8F0';

  return (
    <div className="panel-card">
      <h3 className="panel-card__title">Расходы по категориям</h3>

      <div className="chart-box">
        <div
          className="donut-chart"
          style={{ background: chartBackground }}
          role="img"
          aria-label="Диаграмма расходов по категориям"
        >
          <div className="donut-chart__hole">
            <strong>{totalExpense.toLocaleString('ru-RU')} ₽</strong>
            <span>Всего расходов</span>
          </div>
        </div>

        <ul className="chart-legend">
          {grouped.map((item) => (
            <li
              key={item.name}
              className="chart-legend__item"
              onClick={() => onSelectCategory(item.name)}
              title="Нажмите для фильтрации по категории"
            >
              <span
                className="chart-legend__dot"
                style={{ backgroundColor: item.color }}
              />
              <span className="chart-legend__name">{item.name}</span>
              <strong className="chart-legend__percent">{item.percent}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
