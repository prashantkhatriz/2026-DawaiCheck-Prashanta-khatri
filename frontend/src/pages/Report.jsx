import { useState } from 'react'
import { Field, Page } from '../components/ui.jsx'

export default function Report() {
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Page title="Report suspicious medicine" sub="Tell a moderator what looks wrong">
      {sent ? (
        <p className="note">Demo only: this report was not sent anywhere yet.</p>
      ) : (
        <form className="card" onSubmit={submit}>
          <Field label="Photo of the pack" type="file" accept="image/*" />
          <Field label="Medicine name" required />
          <Field label="Batch number" />
          <Field label="What looks wrong?" multiline rows={5} required />
          <button className="btn">Submit report</button>
        </form>
      )}
    </Page>
  )
}
