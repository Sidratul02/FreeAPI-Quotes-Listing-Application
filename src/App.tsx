import { useEffect, useState } from 'react'
import './index.css'

interface Quote {
  id: number
  content: string
  author: string
  tags: string[]
}

interface ApiResponse {
  data: {
    data: Quote[]
    page: number
    limit: number
    totalPages: number
    totalItems: number
  }
}

export default function App() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    fetch(`https://api.freeapi.app/api/v1/public/quotes?page=${page}&limit=12`)
      .then(r => r.json())
      .then((json: ApiResponse) => {
        setQuotes(json.data.data)
        setTotalPages(json.data.totalPages)
      })
      .catch(() => setError('Failed to load quotes. Please try again.'))
      .finally(() => setLoading(false))
  }, [page])

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="header-icon">❝</span>
          <div>
            <h1>Quote Gallery</h1>
            <p className="subtitle">Discover wisdom, one quote at a time</p>
          </div>
        </div>
      </header>

      <main className="main">
        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <p>Loading quotes…</p>
          </div>
        )}

        {error && !loading && (
          <div className="state-box error">
            <p>{error}</p>
            <button onClick={() => setPage(p => p)}>Retry</button>
          </div>
        )}

        {!loading && !error && (
          <div className="grid">
            {quotes.map(q => (
              <article key={q.id} className="card">
                <span className="quote-mark">❝</span>
                <p className="quote-text">{q.content}</p>
                <footer className="card-footer">
                  <span className="quote-author">— {q.author}</span>
                  {q.tags.length > 0 && (
                    <div className="tags">
                      {q.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                    </div>
                  )}
                </footer>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
              ← Prev
            </button>
            <span className="page-info">
              Page {page} of {totalPages}
            </span>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
              Next →
            </button>
          </div>
        )}
      </main>

      <footer className="footer">
        Powered by <a href="https://freeapi.app" target="_blank" rel="noreferrer">FreeAPI.app</a>
      </footer>
    </div>
  )
}
