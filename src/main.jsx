import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BarChart3, CalendarDays, ChevronDown, Clock3, Flame, Info, MapPin,
  MessageSquare, Moon, Star, Sun, Sunrise, ThumbsUp, Utensils, UtensilsCrossed,
} from 'lucide-react'
import { camps, meals, menus, sampleFeedback, sampleRatings } from './data'
import './styles.css'

const navigation = [
  { id: 'menu', label: 'Menu', icon: Utensils },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
]
const mealIcons = { breakfast: Sunrise, lunch: Sun, dinner: Moon }
const singaporeDateKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Singapore' })
const dayLabel = new Intl.DateTimeFormat('en-SG', { weekday: 'short', timeZone: 'Asia/Singapore' })
const sampleDailyResponses = { ridgeview: [4, 7, 6, 8, 5, 6, 8], pinegrove: [5, 6, 5, 9, 5, 6, 6], tamarind: [3, 5, 7, 6, 5, 8, 6] }
const demoDate = new Intl.DateTimeFormat('en-SG', {
  weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Singapore',
}).format(new Date())

function useStoredState(key, fallback) {
  const storageKey = 'cookhouse-connect:' + key
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) ?? fallback }
    catch { return fallback }
  })

  function save(next) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setValue(next)
      return true
    } catch {
      return false
    }
  }

  return [value, save]
}

function CampSelector({ camp, onChange }) {
  return (
    <label className="camp-select">
      <MapPin size={18} aria-hidden="true" />
      <span className="sr-only">Select camp</span>
      <select value={camp} onChange={event => onChange(event.target.value)}>
        {camps.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <ChevronDown size={15} aria-hidden="true" />
    </label>
  )
}

function Menu({ camp, meal, setMeal, votes, onVote }) {
  const mealInfo = meals.find(item => item.id === meal)
  const voteKey = camp + ':' + meal
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-content">
          <div className="hero-date"><CalendarDays size={16} /> {demoDate}</div>
          <h1 id="hero-heading">Today’s Menu</h1>
          <p>See what’s cooking, explore meal options and vote for your favourite.</p>
        </div>
      </section>
      <div className="meal-tabs" aria-label="Meal periods">
        {meals.map(({ id, label }) => {
          const Icon = mealIcons[id]
          return <button key={id} aria-pressed={meal === id} onClick={() => setMeal(id)}><Icon size={20} />{label}</button>
        })}
      </div>
      <section aria-labelledby="meal-heading">
        <div className="section-heading">
          <div><h2 id="meal-heading">{mealInfo.label} Menu</h2><p><Clock3 size={15} /> {mealInfo.hours}</p></div>
          <div className="nutrition-note"><Info size={16} /> Illustrative nutrition</div>
        </div>
        <div className="dish-grid">
          {menus[camp][meal].map(dish => {
            const selected = votes[voteKey] === dish.id
            const count = dish.votes + Number(selected)
            return (
              <article className="dish-card" key={dish.id}>
                <div className={'dish-photo photo-' + (dish.image ?? 'placeholder')}>
                  {dish.image ? <img src={`${import.meta.env.BASE_URL}images/${dish.image}.webp`} alt="" /> : <UtensilsCrossed size={42} aria-hidden="true" />}
                  <div className="calories"><Flame size={15} /> {dish.calories} kcal</div>
                </div>
                <div className="dish-content">
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <dl className="macros">
                    <div><dd>{dish.protein} g</dd><dt>Protein</dt></div>
                    <div><dd>{dish.carbs} g</dd><dt>Carbs</dt></div>
                    <div><dd>{dish.fat} g</dd><dt>Fat</dt></div>
                  </dl>
                  <button className="vote-button" aria-pressed={selected} aria-label={(selected ? 'Remove vote for ' : 'Vote for ') + dish.name} onClick={() => onVote(voteKey, selected ? null : dish.id)}>
                    <span><ThumbsUp size={17} /> {selected ? 'Voted' : 'Vote'}</span>
                    <span>{count} votes</span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}

function Feedback({ camp, meal, onSave }) {
  const [selectedMeal, setSelectedMeal] = useState(meal)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState('')
  const campName = camps.find(item => item.id === camp).name

  function submit(event) {
    event.preventDefault()
    if (!rating) {
      setStatus('Choose a star rating to submit your feedback.')
      return
    }
    if (onSave({ camp, meal: selectedMeal, rating, comment: comment.trim(), date: singaporeDateKey.format(new Date()) })) {
      setRating(0)
      setComment('')
      setStatus('Thanks. Your feedback was saved in this browser.')
    } else {
      setStatus('Feedback could not be saved. Check your browser storage settings and try again.')
    }
  }

  return (
    <section className="inner-page" aria-labelledby="feedback-title">
      <div className="page-intro"><h1 id="feedback-title">Meal feedback</h1><p>Share how your meal went at {campName}.</p></div>
      <form className="panel feedback-form" onSubmit={submit}>
        <label className="field">Meal
          <select value={selectedMeal} onChange={event => setSelectedMeal(event.target.value)}>
            {meals.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <fieldset>
          <legend>How was your meal?</legend>
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map(value => (
              <label key={value} className={value <= rating ? 'filled' : ''}>
                <input className="sr-only" type="radio" name="rating" value={value} checked={rating === value} onChange={() => { setRating(value); setStatus('') }} />
                <Star size={28} aria-hidden="true" />
                <span className="sr-only">{value} {value === 1 ? 'star' : 'stars'}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="field">Comments <span>(optional)</span>
          <textarea value={comment} onChange={event => setComment(event.target.value)} rows={4} maxLength={500} placeholder="What worked well? What could improve?" />
        </label>
        <button className="primary-button" type="submit">Submit feedback</button>
        <p className="form-status" role="status">{status}</p>
      </form>
    </section>
  )
}

function Dashboard({ camp, votes, feedback }) {
  const localFeedback = feedback.filter(item => item.camp === camp)
  const ratings = sampleRatings[camp].map((count, index) => count + localFeedback.filter(item => item.rating === index + 1).length)
  const total = ratings.reduce((sum, count) => sum + count, 0)
  const average = ratings.reduce((sum, count, index) => sum + count * (index + 1), 0) / total
  const standings = meals.flatMap(({ id, label }) => menus[camp][id].map(dish => ({
    id: id + ':' + dish.id, name: dish.name, meal: label,
    count: dish.votes + Number(votes[camp + ':' + id] === dish.id),
  }))).sort((a, b) => b.count - a.count)
  const totalVotes = standings.reduce((sum, dish) => sum + dish.count, 0)
  const comments = [...localFeedback].reverse().filter(item => item.comment).concat(sampleFeedback[camp]).slice(0, 4)
  const campName = camps.find(item => item.id === camp).name
  const now = Date.now()
  const dailyResponses = sampleDailyResponses[camp].map((sampleCount, index) => {
    const date = new Date(now - (6 - index) * 86_400_000)
    const key = singaporeDateKey.format(date)
    return { key, label: dayLabel.format(date), count: sampleCount + localFeedback.filter(item => item.date === key).length }
  })
  const peakResponses = Math.max(...dailyResponses.map(day => day.count))
  return (
    <section className="inner-page" aria-labelledby="dashboard-title">
      <div className="page-intro"><h1 id="dashboard-title">Cookhouse dashboard</h1><p>{campName} · Sample activity and submissions from this browser</p></div>
      <div className="stats-grid">
        <div className="panel stat"><ThumbsUp size={21} /><strong>{totalVotes}</strong><span>Total votes</span></div>
        <div className="panel stat"><Star size={21} /><strong>{average.toFixed(1)} <small>/ 5</small></strong><span>Average rating</span></div>
        <div className="panel stat"><MessageSquare size={21} /><strong>{total}</strong><span>Feedback responses</span></div>
      </div>
      <div className="dashboard-grid">
        <section className="panel report"><h2>Most popular meals</h2>
          <ol className="standings">{standings.slice(0, 5).map(dish => <li key={dish.id}><span><strong>{dish.name}</strong><small>{dish.meal}</small></span><span className="count">{dish.count} votes</span></li>)}</ol>
        </section>
        <section className="panel report"><h2>Rating distribution</h2>
          <ul className="ratings-chart">{ratings.map((count, index) => ({ count, stars: index + 1 })).reverse().map(({ count, stars }) => (
            <li key={stars}><span>{stars} <Star size={14} /></span><div className="bar-track"><div className="bar-fill" style={{ width: (count / total * 100) + '%' }} /></div><span>{count}</span></li>
          ))}</ul>
        </section>
      </div>
      <section className="panel report feedback-trend">
        <h2>Feedback over the last 7 days</h2>
        <ul className="trend-chart" aria-label="Daily feedback responses">
          {dailyResponses.map(day => (
            <li key={day.key}>
              <span className="sr-only">{day.count} responses on </span>
              <div className="trend-column" aria-hidden="true">
                <div className="trend-bar" style={{ height: (day.count / peakResponses * 100) + '%' }}><span>{day.count}</span></div>
              </div>
              <span>{day.label}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="panel report recent-feedback"><h2>Recent feedback</h2>
        <ul className="comment-list">{comments.map((item, index) => <li key={index}><div><strong>{'★'.repeat(item.rating)}<span className="sr-only"> {item.rating} out of 5</span></strong><span>{meals.find(meal => meal.id === item.meal).label}</span></div><p>{item.comment}</p></li>)}</ul>
      </section>
    </section>
  )
}

function App() {
  const [camp, setCamp] = useState(camps[0].id)
  const [meal, setMeal] = useState('lunch')
  const [page, setPage] = useState('menu')
  const [votes, saveVotes] = useStoredState('votes', {})
  const [feedback, saveFeedback] = useStoredState('feedback', [])
  const [storageError, setStorageError] = useState('')

  function toggleVote(key, dish) {
    const next = { ...votes }
    if (dish) next[key] = dish
    else delete next[key]
    setStorageError(saveVotes(next) ? '' : 'Vote could not be saved. Check your browser storage settings and try again.')
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <button className="brand" onClick={() => setPage('menu')}>
            <span className="brand-icon"><UtensilsCrossed size={23} /></span>
            <span>Cookhouse Connect<small>Cookhouse meal portal</small></span>
          </button>
          <nav className="site-nav" aria-label="Main navigation">
            {navigation.map(({ id, label, icon: Icon }) => (
              <button key={id} aria-current={page === id ? 'page' : undefined} onClick={() => setPage(id)}><Icon size={19} />{label}</button>
            ))}
          </nav>
          <CampSelector camp={camp} onChange={setCamp} />
        </div>
      </header>
      <main id="main" className="main-shell">
        {storageError && <p role="alert" className="storage-error">{storageError}</p>}
        {page === 'menu' && <Menu camp={camp} meal={meal} setMeal={setMeal} votes={votes} onVote={toggleVote} />}
        {page === 'feedback' && <Feedback key={camp} camp={camp} meal={meal} onSave={item => saveFeedback([...feedback, item])} />}
        {page === 'dashboard' && <Dashboard camp={camp} votes={votes} feedback={feedback} />}
      </main>
      <footer className="site-footer"><Info size={15} /> Prototype · Fictional camp and meal data</footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
