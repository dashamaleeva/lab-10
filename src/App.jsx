import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import TransactionTabs from './components/TransactionTabs';
import AddTransactionButton from './components/AddTransactionButton';
import CategoryChart from './components/CategoryChart';
import './App.css';

const INITIAL_TRANSACTIONS = [
  { id: 1, date: '2026-10-16', dateLabel: '16 окт. 2026', title: 'Зарплата', category: 'Доходы', type: 'income', amount: 40400, period: 'today', icon: '💼' },
  { id: 2, date: '2026-10-15', dateLabel: '15 окт. 2026', title: 'Продукты в магазине', category: 'Продукты', type: 'expense', amount: 12240, period: 'week', icon: '🛒' },
  { id: 3, date: '2026-10-14', dateLabel: '14 окт. 2026', title: 'Подписка Netflix', category: 'Развлечения', type: 'expense', amount: 4590, period: 'week', icon: '🎬' },
  { id: 4, date: '2026-10-14', dateLabel: '14 окт. 2026', title: 'Кафе с друзьями', category: 'Рестораны', type: 'expense', amount: 6885, period: 'week', icon: '🍴' },
  { id: 5, date: '2026-10-13', dateLabel: '13 окт. 2026', title: 'Фриланс-проект', category: 'Доп. доход', type: 'income', amount: 12000, period: 'week', icon: '💻' },
  { id: 6, date: '2026-10-12', dateLabel: '12 окт. 2026', title: 'Транспорт', category: 'Транспорт', type: 'expense', amount: 5355, period: 'month', icon: '🚌' },
  { id: 7, date: '2026-10-10', dateLabel: '10 окт. 2026', title: 'Коммунальные услуги', category: 'Жилье', type: 'expense', amount: 3825, period: 'month', icon: '🏡' },
  { id: 8, date: '2026-10-08', dateLabel: '08 окт. 2026', title: 'Аптека и книги', category: 'Остальное', type: 'expense', amount: 5355, period: 'month', icon: '📦' },
];

const CATEGORIES = ['Доходы', 'Доп. доход', 'Продукты', 'Рестораны', 'Транспорт', 'Развлечения', 'Жилье', 'Остальное'];

const BUDGET_LIMITS = [
  { category: 'Продукты', limit: 15000, icon: '🛒', color: '#10B981' },
  { category: 'Развлечения', limit: 9500, icon: '🎬', color: '#8B5CF6' },
  { category: 'Транспорт', limit: 7000, icon: '🚌', color: '#3B82F6' },
  { category: 'Рестораны', limit: 9000, icon: '🍴', color: '#F59E0B' },
];

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_tracker_tx');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [activeSection, setActiveSection] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeType, setActiveType] = useState('all');
  const [activePeriod, setActivePeriod] = useState('month');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    localStorage.setItem('finance_tracker_tx', JSON.stringify(transactions));
    document.title = `FinanceTracker (${transactions.length} операций)`;
  }, [transactions]);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const budgetTotal = 47800;
  const budgetPercent = Math.min(100, Math.round((totalExpense / budgetTotal) * 100));

  const handleAddTransaction = (newTx) => {
    const formattedDate = new Date(newTx.date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const created = {
      id: Date.now(),
      date: newTx.date,
      dateLabel: formattedDate,
      title: newTx.title,
      category: newTx.category,
      type: newTx.type,
      amount: newTx.amount,
      period: 'today',
      icon: newTx.type === 'income' ? '💰' : '🧾',
    };

    setTransactions((prev) => [created, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredTransactions = transactions
    .filter((t) => {
      const matchesSearch =
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === 'all' || t.category === selectedCategory;
      const matchesType = activeType === 'all' || t.type === activeType;
      const matchesPeriod =
        activePeriod === 'month' ||
        (activePeriod === 'week' && (t.period === 'week' || t.period === 'today')) ||
        (activePeriod === 'today' && t.period === 'today');

      return matchesSearch && matchesCat && matchesType && matchesPeriod;
    })
    .sort((a, b) => (sortBy === 'amount' ? b.amount - a.amount : b.date.localeCompare(a.date)));

  const counts = {
    all: transactions.length,
    income: transactions.filter((t) => t.type === 'income').length,
    expense: transactions.filter((t) => t.type === 'expense').length,
  };
  return (
    <div className="app-layout">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className="main-area">
        <header className="topbar">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={CATEGORIES}
          />

          <div className="topbar__right">
            <AddTransactionButton
              categories={CATEGORIES}
              onAddTransaction={handleAddTransaction}
            />

            <button type="button" className="notif-btn" aria-label="Уведомления">
              🔔
              <span className="notif-btn__badge">3</span>
            </button>

            <div className="topbar-user">
              <div className="user-avatar">МД</div>
              <div className="topbar-user__info">
                <strong>Малеева Дарья</strong>
                <span>Студент</span>
              </div>
              <span className="topbar-user__arrow">⌄</span>
            </div>
          </div>
        </header>

        <div className="workspace-grid">
          <div className="workspace-left">
            <section className="summary-grid" aria-label="Финансовая сводка">
              <div className="summary-card">
                <div className="summary-card__head">
                  <span className="summary-card__icon summary-card__icon--green">↗</span>
                  <span className="summary-card__trend summary-card__trend--green">+12%</span>
                </div>
                <p className="summary-card__label">Доходы</p>
                <strong className="summary-card__value">{totalIncome.toLocaleString('ru-RU')} ₽</strong>
              </div>

              <div className="summary-card">
                <div className="summary-card__head">
                  <span className="summary-card__icon summary-card__icon--red">↘</span>
                  <span className="summary-card__trend summary-card__trend--red">+8%</span>
                </div>
                <p className="summary-card__label">Расходы</p>
                <strong className="summary-card__value">{totalExpense.toLocaleString('ru-RU')} ₽</strong>
              </div>

              <div className="summary-card">
                <div className="summary-card__head">
                  <span className="summary-card__icon summary-card__icon--blue">💳</span>
                  <span className="summary-card__trend summary-card__trend--green">+24%</span>
                </div>
                <p className="summary-card__label">Баланс</p>
                <strong className="summary-card__value">{balance.toLocaleString('ru-RU')} ₽</strong>
              </div>

              <div className="summary-card">
                <div className="summary-card__head">
                  <span className="summary-card__icon summary-card__icon--purple">🎯</span>
                  <span className="summary-card__trend summary-card__trend--green">{budgetPercent}%</span>
                </div>
                <p className="summary-card__label">Выполнено бюджета</p>
                <strong className="summary-card__value">{budgetPercent}%</strong>
              </div>
            </section>

            <TransactionTabs
              activeType={activeType}
              onTypeChange={setActiveType}
              activePeriod={activePeriod}
              onPeriodChange={setActivePeriod}
              sortBy={sortBy}
              onSortChange={setSortBy}
              counts={counts}
            />

            <section className="panel-card">
              <div className="panel-card__head">
                <h2 className="panel-card__title">Последние транзакции</h2>
                <span className="panel-card__badge">Всего: {filteredTransactions.length}</span>
              </div>

              {filteredTransactions.length === 0 ? (
                <div className="empty-state">
                  <p>Ничего не найдено по выбранным фильтрам</p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setActiveType('all');
                      setActivePeriod('month');
                    }}
                  >
                    Сбросить фильтры
                  </button>
                </div>
              ) : (
                <div className="table-wrap">
                  <table className="tx-table">
                    <thead>
                      <tr>
                        <th>Дата</th>
                        <th>Описание</th>
                        <th>Категория</th>
                        <th className="text-right">Сумма</th>
                        <th className="text-right">Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.map((tx) => (
                        <tr key={tx.id}>
                          <td className="tx-date">{tx.dateLabel}</td>
                          <td>
                            <div className="tx-title-cell">
                              <span className="tx-icon">{tx.icon}</span>
                              <strong>{tx.title}</strong>
                            </div>
                          </td>
                          <td>
                            <span className={`cat-badge cat-badge--${tx.type}`} data-cat={tx.category}>
                              {tx.category}
                            </span>
                          </td>
                          <td className={`text-right tx-amount tx-amount--${tx.type}`}>
                            {tx.type === 'income' ? '+' : '-'}
                            {tx.amount.toLocaleString('ru-RU')} ₽
                          </td>
                          <td className="text-right">
                            <div className="action-btns">
                              <button
                                type="button"
                                className="edit-btn"
                                onClick={() => {
                                  const newTitle = prompt('Изменить описание:', tx.title);
                                  if (newTitle && newTitle.trim()) {
                                    setTransactions((prev) =>
                                      prev.map((item) =>
                                        item.id === tx.id ? { ...item, title: newTitle.trim() } : item
                                      )
                                    );
                                  }
                                }}
                                title="Редактировать"
                                aria-label="Редактировать"
                              >
                                ✏️
                              </button>
                              <button
                                type="button"
                                className="delete-btn"
                                onClick={() => handleDeleteTransaction(tx.id)}
                                title="Удалить операцию"
                                aria-label="Удалить операцию"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>

          <aside className="side-widgets">
            <CategoryChart
              transactions={transactions}
              onSelectCategory={(cat) =>
                setSelectedCategory((prev) => (prev === cat ? 'all' : cat))
              }
            />

            <div className="panel-card">
              <h3 className="panel-card__title">Бюджет на месяц</h3>
              <div className="budget-list">
                {BUDGET_LIMITS.map((b) => {
                  const spent = transactions
                    .filter((t) => t.type === 'expense' && t.category === b.category)
                    .reduce((sum, t) => sum + t.amount, 0);
                  const pct = Math.min(100, Math.round((spent / b.limit) * 100));

                  return (
                    <div key={b.category} className="budget-item">
                      <div className="budget-item__top">
                        <span>
                          {b.icon} <strong>{b.category}</strong>
                        </span>
                        <span className="budget-item__nums">
                          {spent.toLocaleString('ru-RU')} / {b.limit.toLocaleString('ru-RU')} ₽ ({pct}%)
                        </span>
                      </div>
                      <div className="budget-bar">
                        <div
                          className="budget-bar__fill"
                          style={{ width: `${pct}%`, backgroundColor: b.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
