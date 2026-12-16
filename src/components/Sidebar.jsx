const MENU_ITEMS = [
  { id: 'overview', label: 'Обзор', icon: '🏠' },
  { id: 'transactions', label: 'Транзакции', icon: '📄' },
  { id: 'budgets', label: 'Бюджеты', icon: '💼' },
  { id: 'categories', label: 'Категории', icon: '🏷️' },
  { id: 'reports', label: 'Отчёты', icon: '📊' },
  { id: 'goals', label: 'Цели', icon: '🎯' },
  { id: 'settings', label: 'Настройки', icon: '⚙️' },
];

export default function Sidebar({ activeSection, onSelectSection }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">🏠</div>
        <div>
          <strong className="sidebar__title">FinanceTracker</strong>
          <span className="sidebar__subtitle">Учёт личных финансов</span>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Основное меню">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar__link ${activeSection === item.id ? 'sidebar__link--active' : ''}`}
            onClick={() => onSelectSection(item.id)}
          >
            <span className="sidebar__icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar__user">
        <div className="user-avatar">МД</div>
        <div className="user-info">
          <strong>Малеева Дарья</strong>
          <span>Студент</span>
        </div>
        <span className="sidebar__logout" title="Выйти">↪</span>
      </div>
    </aside>
  );
}
