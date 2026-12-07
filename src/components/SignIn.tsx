'use client';

import { useId } from 'react';
import type { Locale } from '../data/resources';

const copy = {
  en: { title: 'Sign in', username: 'Username', password: 'Password' },
  sq: { title: 'Hyni në llogari', username: 'Emri i përdoruesit', password: 'Fjalëkalimi' },
  es: { title: 'Iniciar sesión', username: 'Nombre de usuario', password: 'Contraseña' },
};

export default function SignInPlaceholder({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const id = useId();

  return <section className="sign-in" id="sign-in" aria-labelledby={id + '-title'}>
    <h2 id={id + '-title'}>{t.title}</h2>
    <div className="sign-in-fields">
      <label htmlFor={id + '-username'}>{t.username}</label>
      <input id={id + '-username'} type="text" disabled />
      <label htmlFor={id + '-password'}>{t.password}</label>
      <input id={id + '-password'} type="password" disabled />
    </div>
    <button className="primary" type="button" disabled>{t.title}</button>
  </section>;
}
