import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Teams from './components/Teams.jsx'
import Users from './components/Users.jsx'
import Workouts from './components/Workouts.jsx'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container app-header__inner">
          <NavLink className="brand" to="/activities">
            <span className="brand-mark" aria-hidden="true">O</span>
            <span>OctoFit <small>Tracker</small></span>
          </NavLink>
          <p className="app-header__note">Mergington High activity hub</p>
        </div>
      </header>

      <div className="container app-layout">
        <nav className="app-nav" aria-label="Primary navigation">
          <NavLink to="/activities">Activity</NavLink>
          <NavLink to="/leaderboard">Leaderboard</NavLink>
          <NavLink to="/teams">Teams</NavLink>
          <NavLink to="/users">People</NavLink>
          <NavLink to="/workouts">Workouts</NavLink>
        </nav>

        <main className="app-content">
          <Routes>
            <Route path="/activities" element={<Activities />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/users" element={<Users />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="*" element={<Navigate to="/activities" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App