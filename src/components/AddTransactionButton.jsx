import { useState } from 'react';

export default function AddTransactionButton({ categories, onAddTransaction }) {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Продукты');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('2026-10-17');

  const handleSubmit = (e) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!title.trim() || numAmount <= 0) return;

    onAddTransaction({
      type,
      title: title.trim(),
      category: type === 'income' ? 'Доходы' : category,
      amount: numAmount,
      date,
    });

    setTitle('');
    setAmount('');
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="add-btn"
        onClick={() => setIsOpen(true)}
      >
        + Добавить транзакцию
      </button>

      {isOpen && (
        <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="modal-window__head">
              <h3>Новая транзакция</h3>
              <button
                type="button"
                className="modal-window__close"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="type-switch">
                <button
                  type="button"
                  className={`type-switch__btn ${type === 'expense' ? 'active' : ''}`}
                  onClick={() => setType('expense')}
                >
                  Расход
                </button>
                <button
                  type="button"
                  className={`type-switch__btn ${type === 'income' ? 'active' : ''}`}
                  onClick={() => setType('income')}
                >
                  Доход
                </button>
              </div>

              <label className="form-field">
                <span>Описание</span>
                <input
                  type="text"
                  placeholder="Например: Продукты в магазине"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </label>

              {type === 'expense' && (
                <label className="form-field">
                  <span>Категория</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {categories
                      .filter((c) => c !== 'Доходы' && c !== 'Доп. доход')
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                  </select>
                </label>
              )}

              <label className="form-field">
                <span>Сумма (₽)</span>
                <input
                  type="number"
                  min="1"
                  placeholder="1500"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </label>

              <label className="form-field">
                <span>Дата</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </label>

              <div className="modal-form__actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsOpen(false)}
                >
                  Отмена
                </button>
                <button type="submit" className="add-btn">
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
