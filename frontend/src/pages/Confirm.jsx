import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, Field, Page } from '../components/ui.jsx'

export default function Confirm({ photo }) {
  const [form, setForm] = useState({ name: '', maker: '', batch: '', expiry: '' })
  const navigate = useNavigate()
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function submit(e) {
    e.preventDefault()
    navigate('/result', { state: form })
  }

  return (
    <Page title="Confirm details" sub="Step 2 of 3 · Type what is printed on the pack"
      side={photo && <Card title="Your photo"><img src={photo} alt="Medicine pack" /></Card>}>
      <form className="card" onSubmit={submit}>
        <Field label="Medicine name" value={form.name} onChange={set('name')} required />
        <Field label="Manufacturer" value={form.maker} onChange={set('maker')} />
        <div className="pair">
          <Field label="Batch number" value={form.batch} onChange={set('batch')} required />
          <Field label="Expiry date" value={form.expiry} onChange={set('expiry')} placeholder="MM/YYYY" />
        </div>
        <button className="btn">Check medicine</button>
        <Link className="btn outline" to="/scan">Retake photo</Link>
      </form>
    </Page>
  )
}
