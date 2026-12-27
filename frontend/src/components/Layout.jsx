import { NavLink, Outlet } from 'react-router-dom'
import Icon from './Icon.jsx'

const links = [
  ['/', 'home', 'Home'],
  ['/scan', 'scan', 'Scan'],
  ['/reminders', 'bell', 'Reminders'],
  ['/caregivers', 'users', 'Caregivers'],
  ['/report', 'flag', 'Report'],
]

export default function Layout() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="logo"><span><Icon name="shield" /></span>DawaiCheck</div>
        {links.map(([to, icon, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>
            <Icon name={icon} />
            {label}
          </NavLink>
        ))}
      </nav>
      <main><Outlet /></main>
    </div>
  )
}
