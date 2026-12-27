import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Field, Page } from '../components/ui.jsx'

export default function AddSchedule({ setDoses }) {
  const [times, setTimes] = useState(['08:00'])
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('1 tablet')
  const navigate = useNavigate()
  const defaults = ['08:00', '14:00', '20:00']

  function setCount(n) {
    setTimes(defaults.slice(0, n).map((time, i) => times[i] ?? time))
  }

  function submit(e) {
    e.preventDefault()
    setDoses((old) => [
      ...old,
      ...times.map((time) => ({ id: crypto.randomUUID(), name, amount, time, status: 'Upcoming' })),
    ].sort((a, b) => a.time.localeCompare(b.time)))
    navigate('/reminders')
  }

  return (
    <Page title="Add dose schedule" sub="Set when you take this medicine">
      <form className="card" onSubmit={submit}>
        <Field label="Medicine" value={name} onChange={(e) => setName(e.target.value)} required />
        <Field label="Dose" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <span>Times per day</span>
        <div className="seg">
          {[1, 2, 3].map((n) => (
            <button type="button" key={n} className={times.length === n ? 'on' : ''} onClick={() => setCount(n)}>{n}x</button>
          ))}
        </div>
        {times.map((time, i) => (
          <Field key={i} label={`Dose ${i + 1} time`} type="time" value={time} required
            onChange={(e) => setTimes(times.map((t, j) => (j === i ? e.target.value : t)))} />
        ))}
        <button className="btn">Save schedule</button>
      </form>
    </Page>
  )
}
