import {
  BookmarkCheck,
  BookOpen,
  CalendarDays,
  Disc3,
  MessageCircle,
  Search,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react'
import type { ReactNode } from 'react'

type Comic = {
  title: string
  publisher: string
  status: 'A lire' | 'En cours' | 'Termine'
  score: number
  issue: string
  tags: string[]
}

const featuredComics: Comic[] = [
  {
    title: 'Radiant Signal',
    publisher: 'Panel Forge',
    status: 'En cours',
    score: 92,
    issue: '#12',
    tags: ['Sci-fi', 'Mystere'],
  },
  {
    title: 'Midnight Borough',
    publisher: 'North Ink',
    status: 'A lire',
    score: 88,
    issue: '#03',
    tags: ['Noir', 'Urban'],
  },
  {
    title: 'The Last Lanterns',
    publisher: 'Arc House',
    status: 'Termine',
    score: 96,
    issue: 'Vol. 2',
    tags: ['Aventure', 'Equipe'],
  },
]

const discussions = [
  'Theories sur Radiant Signal #12',
  'Meilleurs arcs courts pour commencer',
  'Sorties VF a surveiller cette semaine',
]

function App() {
  const averageScore = Math.round(
    featuredComics.reduce((total, comic) => total + comic.score, 0) /
      featuredComics.length,
  )

  return (
    <main className="shell">
      <aside className="sidebar" aria-label="Navigation principale">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <Disc3 size={24} />
          </div>
          <div>
            <p>ComicDisc</p>
            <span>Local workspace</span>
          </div>
        </div>

        <nav className="nav-list">
          <a href="#decouvrir" className="active">
            <Sparkles size={18} />
            Decouvrir
          </a>
          <a href="#collection">
            <BookOpen size={18} />
            Collection
          </a>
          <a href="#discussions">
            <MessageCircle size={18} />
            Discussions
          </a>
          <a href="#planning">
            <CalendarDays size={18} />
            Planning
          </a>
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Prototype local</p>
            <h1>Organiser les lectures, suivre les sorties, lancer les discussions.</h1>
          </div>
          <label className="search" htmlFor="comic-search">
            <Search size={18} />
            <input
              id="comic-search"
              type="search"
              placeholder="Chercher un titre, editeur, tag..."
            />
          </label>
        </header>

        <section className="overview" aria-label="Indicateurs">
          <Metric
            icon={<BookmarkCheck size={18} />}
            label="A suivre"
            value="24"
            detail="+6 cette semaine"
          />
          <Metric
            icon={<TrendingUp size={18} />}
            label="Score moyen"
            value={`${averageScore}%`}
            detail="sur les titres actifs"
          />
          <Metric
            icon={<MessageCircle size={18} />}
            label="Discussions"
            value="12"
            detail="3 fils non lus"
          />
        </section>

        <section className="content-grid">
          <div className="panel" id="decouvrir">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Discovery board</p>
                <h2>Selection ComicDisc</h2>
              </div>
              <button type="button" className="icon-button" aria-label="Actualiser la selection">
                <Sparkles size={18} />
              </button>
            </div>

            <div className="comic-list">
              {featuredComics.map((comic) => (
                <article className="comic-row" key={comic.title}>
                  <div className="cover" aria-hidden="true">
                    <span>{comic.issue}</span>
                  </div>
                  <div className="comic-main">
                    <div>
                      <h3>{comic.title}</h3>
                      <p>{comic.publisher}</p>
                    </div>
                    <div className="tags">
                      {comic.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="score">
                    <Star size={16} />
                    {comic.score}
                  </div>
                  <span className="status">{comic.status}</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="panel side-panel" id="discussions">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Communaute</p>
                <h2>Discussions actives</h2>
              </div>
            </div>
            <ul className="discussion-list">
              {discussions.map((discussion, index) => (
                <li key={discussion}>
                  <span>{index + 1}</span>
                  <p>{discussion}</p>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </section>
    </main>
  )
}

type MetricProps = {
  icon: ReactNode
  label: string
  value: string
  detail: string
}

function Metric({ icon, label, value, detail }: MetricProps) {
  return (
    <article className="metric">
      <div className="metric-icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        <span>{detail}</span>
      </div>
    </article>
  )
}

export default App
