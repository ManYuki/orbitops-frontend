import { useMemo, useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Review the new landing page', project: 'Website refresh', tag: 'Design', done: false },
  { id: 2, title: 'Update deployment checklist', project: 'Platform', tag: 'Ops', done: true },
  { id: 3, title: 'Write API integration tests', project: 'Mobile app', tag: 'Engineering', done: false },
  { id: 4, title: 'Share sprint notes with the team', project: 'Platform', tag: 'Teamwork', done: false }
];

const activity = [
  { icon: '↗', tone: 'violet', title: 'Website refresh moved to review', detail: 'Maya Chen · 18 minutes ago' },
  { icon: '✓', tone: 'green', title: 'Platform checklist completed', detail: 'You · 1 hour ago' },
  { icon: '✦', tone: 'orange', title: 'A new milestone was added', detail: 'Jordan Lee · 3 hours ago' }
];

function App() {
  const [activeNav, setActiveNav] = useState('Overview');
  const [filter, setFilter] = useState('All');
  const [tasks, setTasks] = useState(initialTasks);
  const [showAllActivity, setShowAllActivity] = useState(false);

  const visibleTasks = useMemo(() => {
    if (filter === 'Open') return tasks.filter((task) => !task.done);
    if (filter === 'Completed') return tasks.filter((task) => task.done);
    return tasks;
  }, [filter, tasks]);

  const completedCount = tasks.filter((task) => task.done).length;

  function toggleTask(id) {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="OrbitOps home" onClick={() => setActiveNav('Overview')}>
          <span className="brand-mark"><span>◒</span></span>
          <span>orbit<span className="brand-light">ops</span></span>
        </a>

        <div className="workspace-switcher">
          <div className="workspace-avatar">N</div>
          <div className="workspace-copy">
            <strong>Northstar Studio</strong>
            <span>Free workspace</span>
          </div>
          <span className="switch-chevron">⌄</span>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav className="main-nav" aria-label="Main navigation">
          {[
            ['Overview', '◫'],
            ['My tasks', '☑'],
            ['Projects', '▦'],
            ['Calendar', '▤']
          ].map(([label, icon]) => (
            <button
              className={`nav-item ${activeNav === label ? 'active' : ''}`}
              key={label}
              onClick={() => setActiveNav(label)}
            >
              <span className="nav-icon">{icon}</span>{label}
              {label === 'My tasks' && <span className="nav-count">{tasks.filter((task) => !task.done).length}</span>}
            </button>
          ))}
        </nav>

        <p className="nav-label projects-label">YOUR PROJECTS <button aria-label="Add project">＋</button></p>
        <div className="project-links">
          <button onClick={() => setActiveNav('Website refresh')}><i className="project-dot purple" />Website refresh</button>
          <button onClick={() => setActiveNav('Platform')}><i className="project-dot green" />Platform</button>
          <button onClick={() => setActiveNav('Mobile app')}><i className="project-dot orange" />Mobile app</button>
        </div>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-spark">✧</div>
            <strong>Make room for big ideas.</strong>
            <p>Bring your team's work together in one place.</p>
            <button onClick={() => setActiveNav('Explore plans')}>Explore plans <span>→</span></button>
          </div>
          <button className="profile-button">
            <div className="profile-avatar">O</div>
            <span><strong>Osayuki</strong><small>Personal workspace</small></span>
            <span className="profile-menu">•••</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{activeNav}</strong></div>
          <div className="top-actions">
            <button className="icon-button search-button" aria-label="Search">⌕ <span>Search</span><kbd>⌘ K</kbd></button>
            <button className="icon-button notification-button" aria-label="Notifications">♧<i /></button>
            <div className="top-avatar">O</div>
          </div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div>
              <p className="eyebrow"><span className="sun-icon">☀</span> MONDAY, OCTOBER 21, 2026</p>
              <h1>Good morning, Osayuki <span className="wave">✦</span></h1>
              <p className="welcome-subtitle">A fresh week, a clear mind. Here's what's happening in your orbit.</p>
            </div>
            <button className="primary-button" onClick={() => setActiveNav('New task')}><span>＋</span> New task</button>
          </section>

          <section className="stats-grid" aria-label="Workspace summary">
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon lavender">▦</span><span className="trend positive">↗ 12.8%</span></div>
              <p className="stat-label">Active projects</p>
              <div className="stat-number">08</div>
              <p className="stat-foot">Compared to last month</p>
              <div className="mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon mint">✓</span><span className="trend positive">↗ 8.4%</span></div>
              <p className="stat-label">Tasks completed</p>
              <div className="stat-number">{String(completedCount + 24).padStart(2, '0')}</div>
              <p className="stat-foot">You've been on a roll</p>
              <div className="progress-track"><span style={{ width: '72%' }} /></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon peach">◷</span><span className="trend neutral">This week</span></div>
              <p className="stat-label">Focus time</p>
              <div className="stat-number">18<span className="stat-unit">h</span> 40<span className="stat-unit">m</span></div>
              <p className="stat-foot">A little progress every day</p>
              <div className="focus-line"><span /><span /><span /><span /><span /><span /><span /></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span className="stat-icon blue">✧</span><span className="trend positive">On track</span></div>
              <p className="stat-label">Team momentum</p>
              <div className="stat-number">94<span className="stat-unit">%</span></div>
              <p className="stat-foot">Your team is doing great</p>
              <div className="avatar-stack"><i>MC</i><i>JL</i><i>AK</i><b>+3</b></div>
            </article>
          </section>

          <section className="content-grid">
            <article className="panel tasks-panel">
              <div className="panel-heading">
                <div><p className="eyebrow">STAY IN YOUR FLOW</p><h2>Today's priorities <span className="heading-count">{tasks.filter((task) => !task.done).length}</span></h2></div>
                <button className="text-button" onClick={() => setActiveNav('My tasks')}>View all <span>→</span></button>
              </div>
              <div className="task-filters" role="group" aria-label="Filter tasks">
                {['All', 'Open', 'Completed'].map((item) => (
                  <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>
                ))}
              </div>
              <div className="task-list">
                {visibleTasks.map((task) => (
                  <div className={`task-row ${task.done ? 'task-done' : ''}`} key={task.id}>
                    <button className={`task-check ${task.done ? 'checked' : ''}`} aria-label={`${task.done ? 'Mark incomplete' : 'Complete'} ${task.title}`} onClick={() => toggleTask(task.id)}>{task.done ? '✓' : ''}</button>
                    <div className="task-copy"><strong>{task.title}</strong><span>{task.project}</span></div>
                    <span className={`task-tag tag-${task.tag.toLowerCase()}`}>{task.tag}</span>
                    <button className="more-button" aria-label={`More options for ${task.title}`}>···</button>
                  </div>
                ))}
                {visibleTasks.length === 0 && <p className="empty-state">Nothing here right now. Enjoy the breathing room.</p>}
              </div>
              <button className="add-task-button" onClick={() => setActiveNav('New task')}><span>＋</span> Add a task</button>
            </article>

            <article className="panel progress-panel">
              <div className="panel-heading">
                <div><p className="eyebrow">THE BIG PICTURE</p><h2>Weekly progress</h2></div>
                <button className="period-button">This week⌄</button>
              </div>
              <div className="progress-summary"><div><strong>76<span>%</span></strong><p>of weekly goals reached</p></div><span className="progress-badge">↗ 6.2%</span></div>
              <div className="chart" role="img" aria-label="Weekly progress bar chart from Monday to Sunday">
                <div className="chart-grid"><i /><i /><i /><i /></div>
                <div className="chart-bars">
                  {[42, 65, 52, 82, 68, 94, 76].map((height, index) => <div className="chart-column" key={index}><span style={{ height: `${height}%` }} className={index === 5 ? 'highlight-bar' : ''} /><small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small></div>)}
                </div>
              </div>
              <div className="chart-legend"><span><i /> Completed</span><span><i /> Remaining</span></div>
            </article>
          </section>

          <section className="panel activity-panel">
            <div className="panel-heading">
              <div><p className="eyebrow">AROUND THE WORKSPACE</p><h2>Recent activity</h2></div>
              <button className="text-button" onClick={() => setShowAllActivity((value) => !value)}>{showAllActivity ? 'Show less' : 'See all'} <span>→</span></button>
            </div>
            <div className="activity-list">
              {(showAllActivity ? [...activity, ...activity.slice(0, 2)] : activity).map((item, index) => (
                <div className="activity-item" key={`${item.title}-${index}`}>
                  <span className={`activity-icon ${item.tone}`}>{item.icon}</span>
                  <div><strong>{item.title}</strong><p>{item.detail}</p></div>
                  <button aria-label="Activity options" className="more-button">···</button>
                </div>
              ))}
            </div>
          </section>

          <footer className="footer"><span>Made for momentum <b>✦</b></span><span>OrbitOps workspace · All systems looking good</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
