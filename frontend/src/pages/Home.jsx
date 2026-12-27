import { Link } from 'react-router-dom'
import { Badge, Card, Page, Row } from '../components/ui.jsx'

export default function Home({ doses }) {
  const taken = doses.filter((d) => d.status === 'Taken').length
  const next = doses.find((d) => d.status === 'Due' || d.status === 'Upcoming')

  return (
    <Page title="Home" sub="Your medicine summary for today">
      <div className="banner">
        <div>
          <h2>Check a medicine pack</h2>
          <p>Compare it with DDA registry and recall data.</p>
        </div>
        <Link className="btn light" to="/scan">Scan medicine</Link>
      </div>
      <div className="stats">
        <Card><b>{taken} of {doses.length}</b><small>Doses taken today</small></Card>
        <Card><b>{next ? next.time : 'Done'}</b><small>Next dose</small></Card>
      </div>
      <Card title="Today's doses">
        {doses.map((d) => (
          <Row key={d.id} icon="pill" title={d.name} sub={`${d.time} · ${d.amount}`} badge={<Badge>{d.status}</Badge>} />
        ))}
      </Card>
    </Page>
  )
}
