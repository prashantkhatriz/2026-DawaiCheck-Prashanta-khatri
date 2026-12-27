import { useState } from 'react'
import { Badge, Card, Field, Page, Row } from '../components/ui.jsx'

export default function Caregivers() {
  const [people, setPeople] = useState([{ who: 'caregiver@example.com', status: 'Accepted' }])
  const [who, setWho] = useState('')

  function invite(e) {
    e.preventDefault()
    setPeople([...people, { who, status: 'Pending' }])
    setWho('')
  }

  return (
    <Page title="Caregivers" sub="People who can be alerted when you miss a dose"
      side={
        <form className="card" onSubmit={invite}>
          <h2>Invite a caregiver</h2>
          <Field label="Email" type="email" value={who} onChange={(e) => setWho(e.target.value)} required />
          <button className="btn">Send invite</button>
          <small>A caregiver gets alerts only after accepting. (Demo: no email is sent.)</small>
        </form>
      }>
      <Card title="My caregivers">
        {people.map((p, i) => (
          <Row key={i} icon="users" title={p.who} sub="Missed-dose alerts" badge={<Badge>{p.status}</Badge>} />
        ))}
      </Card>
    </Page>
  )
}
