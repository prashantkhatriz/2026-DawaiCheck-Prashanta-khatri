import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { Field } from '../components/ui.jsx'

export default function Login() {
  const [register, setRegister] = useState(false)
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault() // No authentication yet: needs the backend.
    navigate('/')
  }

  return (
    <div className="login">
      <div className="intro">
        <span className="mark"><Icon name="shield" size={40} /></span>
        <h1>Check medicines.<br />Take them safely.</h1>
        <p>Compare a medicine pack with DDA registry and recall data, and keep track of your doses.</p>
      </div>
      <form className="card" onSubmit={submit}>
        <h2>{register ? 'Create your account' : 'Welcome back'}</h2>
        <div className="seg">
          <button type="button" className={register ? '' : 'on'} onClick={() => setRegister(false)}>Log in</button>
          <button type="button" className={register ? 'on' : ''} onClick={() => setRegister(true)}>Register</button>
        </div>
        {register && <Field label="Full name" required />}
        <Field label="Email" type="email" placeholder="you@example.com" required />
        <Field label="Password" type="password" required minLength={8} />
        <button className="btn">{register ? 'Register' : 'Log in'}</button>
      </form>
    </div>
  )
}
