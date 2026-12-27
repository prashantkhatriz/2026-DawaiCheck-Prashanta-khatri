import { Link, Navigate, useLocation } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { Card, Page } from '../components/ui.jsx'
import { checkMedicine } from '../data/sample.js'

const results = {
  found: ['green', 'check', 'Registered product found', 'No recall notice found for this batch'],
  recall: ['red', 'alert', 'Batch found in recall notice', 'Do not use it before asking a pharmacist or doctor'],
  missing: ['amber', 'alert', 'Not found in DDA data', 'Check the spelling, or ask a pharmacist'],
}

export default function Result() {
  const { state } = useLocation()
  if (!state) return <Navigate to="/scan" replace />
  const kind = checkMedicine(state)
  const [tone, icon, title, text] = results[kind]

  return (
    <Page title="Result" sub="Step 3 of 3 · Demo check using sample data"
      side={
        <>
          <p className="note">This does not prove the medicine is genuine. Check the packaging and buy from licensed pharmacies.</p>
          <Card title="What next?">
            {kind === 'found' && <Link className="btn" to="/medicine">View medicine info</Link>}
            <Link className="btn danger" to="/report">Report suspicious medicine</Link>
          </Card>
        </>
      }>
      <div className={`status ${tone}`}>
        <Icon name={icon} size={36} />
        <div><h2>{title}</h2><p>{text}</p></div>
      </div>
      <Card title="Pack details">
        <dl>
          <dt>Medicine</dt><dd>{state.name}</dd>
          <dt>Manufacturer</dt><dd>{state.maker || '-'}</dd>
          <dt>Batch number</dt><dd>{state.batch}</dd>
          <dt>Expiry date</dt><dd>{state.expiry || '-'}</dd>
        </dl>
      </Card>
    </Page>
  )
}
