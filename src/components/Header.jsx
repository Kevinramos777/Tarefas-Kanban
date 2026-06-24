function Header({ theme, onToggleTheme, pendingCount, completedCount }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Fluxo diário</p>
        <h1>KcR Kanban</h1>
        <p className="subtext">Organize o seu dia com uma visão simples e visual.</p>
      </div>

      <div className="topbar-actions">
        <div className="summary-pill">
          <span>⏳ {pendingCount} pendentes</span>
          <span>✓ {completedCount} concluídas</span>
        </div>
        <button className="theme-toggle" onClick={onToggleTheme} type="button">
          {theme === 'dark' ? '☀️' : '🌙'}
          <span>{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
        </button>
      </div>
    </header>
  )
}

export default Header
