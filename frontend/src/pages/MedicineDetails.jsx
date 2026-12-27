import { Link } from 'react-router-dom'
import { Badge, Card, Page, Row } from '../components/ui.jsx'

export default function MedicineDetails() {
  return (
    <Page title="Paracetamol 500 mg" sub="Sample information, not yet loaded from openFDA"
      side={<Card title="Stay on schedule"><Link className="btn" to="/reminders/new">Add to reminders</Link></Card>}>
      <Card title="How to take">
        <p>Follow the dose on the label or your doctor’s advice.</p>
      </Card>
      <Card title="Interactions">
        <Row icon="alert" tone="amber" title="Warfarin" sub="Ask your doctor before using together" badge={<Badge>Caution</Badge>} />
        <Row icon="alert" tone="amber" title="Alcohol" sub="Can raise the risk of liver damage" badge={<Badge>Caution</Badge>} />
      </Card>
      <Card title="Allergy warning">
        <p className="note">Do not use if you are allergic to paracetamol.</p>
      </Card>
    </Page>
  )
}
