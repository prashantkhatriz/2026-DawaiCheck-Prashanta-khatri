import { Link } from 'react-router-dom'
import { Badge, Card, Page, Row } from '../components/ui.jsx'

export default function Reminders({ doses, setDoses }) {
  const mark = (id, status) => setDoses((old) => old.map((d) => (d.id === id ? { ...d, status } : d)))

  return (
    <Page title="Reminders" sub="Today's doses"
      side={<Card title="Manage"><Link className="btn" to="/reminders/new">Add schedule</Link></Card>}>
      {doses.map((d) => (
        <Card key={d.id}>
          <Row icon="pill" title={d.name} sub={`${d.time} · ${d.amount}`} badge={<Badge>{d.status}</Badge>} />
          {d.status === 'Due' && (
            <div className="pair">
              <button className="btn" onClick={() => mark(d.id, 'Taken')}>Taken</button>
              <button className="btn outline" onClick={() => mark(d.id, 'Skipped')}>Skipped</button>
            </div>
          )}
        </Card>
      ))}
    </Page>
  )
}
