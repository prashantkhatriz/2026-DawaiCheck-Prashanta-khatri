import Icon from './Icon.jsx'

export function Page({ title, sub, side, children }) {
  return (
    <>
      <header className="top">
        <h1>{title}</h1>
        <p>{sub}</p>
      </header>
      <div className={side ? 'body cols' : 'body'}>
        <div className="stack">{children}</div>
        {side && <aside className="stack">{side}</aside>}
      </div>
    </>
  )
}

export function Card({ title, className = '', children }) {
  return (
    <section className={`card ${className}`}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  )
}

export function Field({ label, multiline, ...props }) {
  const Input = multiline ? 'textarea' : 'input'
  return (
    <label className="field">
      <span>{label}</span>
      <Input {...props} />
    </label>
  )
}

export function Row({ icon, tone = 'teal', title, sub, badge }) {
  return (
    <div className="row">
      <span className={`chip ${tone}`}><Icon name={icon} /></span>
      <div className="grow">
        <strong>{title}</strong>
        <small>{sub}</small>
      </div>
      {badge}
    </div>
  )
}

const badgeTone = { Taken: 'green', Accepted: 'green', Due: 'amber', Pending: 'amber', Caution: 'amber', Skipped: 'red', Upcoming: 'blue' }

export function Badge({ children }) {
  return <span className={`badge ${badgeTone[children] ?? 'blue'}`}>{children}</span>
}
