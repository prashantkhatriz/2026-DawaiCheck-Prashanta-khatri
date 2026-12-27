import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { Card, Page } from '../components/ui.jsx'

export default function Scan({ onPhoto }) {
  const navigate = useNavigate()

  function pick(e) {
    const file = e.target.files[0]
    if (!file) return
    onPhoto(URL.createObjectURL(file))
    navigate('/confirm')
  }

  function manual() {
    onPhoto(null)
    navigate('/confirm')
  }

  return (
    <Page title="Scan medicine" sub="Step 1 of 3 · Add a photo of the pack"
      side={
        <>
          <Card title="For a clear reading">
            <p>Show the batch number and expiry date. Use good light and avoid glare on foil.</p>
          </Card>
          <Card title="No clear photo?">
            <button className="btn outline" onClick={manual}>Enter details manually</button>
          </Card>
        </>
      }>
      <label className="drop">
        <span className="chip teal"><Icon name="camera" size={32} /></span>
        <strong>Take or upload a photo of the pack</strong>
        <small>JPG or PNG</small>
        <input type="file" accept="image/*" capture="environment" onChange={pick} />
      </label>
    </Page>
  )
}
