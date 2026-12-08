'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { ArrowRight, LockKeyhole, UserRound } from 'lucide-react'

export function LoginView() {
  const [submitted, setSubmitted] = useState(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true) }
  return <main className="login-page shell"><div className="breadcrumbs"><Link href="/">Головна</Link><span>/</span><span>Особистий кабінет</span></div><section className="login-panel"><span className="login-icon"><UserRound aria-hidden="true" /></span><span className="eyebrow">Ваш простір Spicy</span><h1>Вхід до кабінету.</h1><p>Демонстраційна форма без реальної авторизації чи збереження введених даних.</p><form onSubmit={handleSubmit}><label className="form-field"><span>Електронна пошта</span><input type="email" name="email" autoComplete="email" placeholder="name@example.com" required /></label><label className="form-field"><span>Пароль</span><input type="password" name="password" autoComplete="current-password" minLength={6} placeholder="Введіть пароль" required /></label><button className="button-primary" type="submit">Увійти <ArrowRight aria-hidden="true" /></button></form><div className="login-note" role="status" aria-live="polite">{submitted ? 'Це лише макет: вхід не виконувався.' : <><LockKeyhole aria-hidden="true" /> Введені дані не надсилаються й не зберігаються.</>}</div><Link href="/catalog" className="login-back">Продовжити без входу</Link></section></main>
}
