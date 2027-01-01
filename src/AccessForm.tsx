import { useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'

export function AccessForm({submit, message = '', pending = false}: {
  submit?: (password: string) => void; message?: string; pending?: boolean
}) {
  const [visible, show] = useState(false)
  return <section className="access">
    <h1>Frohe Weihnachten</h1>
    <p>Wie lautet das geheime Passwort?</p>
    <form onSubmit={event => {
      event.preventDefault()
      if (!pending) submit?.(String(new FormData(event.currentTarget).get('password') ?? ''))
    }}>
      <label>
        <input aria-label="Passwort" name="password" maxLength={256} required autoComplete="current-password"
          placeholder="Passwort" type={visible ? 'text' : 'password'}/>
        <button type="button" aria-label={visible ? 'Passwort verbergen' : 'Passwort anzeigen'}
          onClick={() => show(!visible)}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
      </label>
      {message && <small role="alert">{message}</small>}
      <button className="cta" disabled={pending}>{pending ? 'Passwort wird geprüft …' : 'Eintreten'} <ArrowRight/></button>
    </form>
  </section>
}
