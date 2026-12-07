'use client';

import { useId } from 'react';
import type { Locale } from '../data/resources';

const copy = {
  en: { title: 'Sign in', username: 'Username', password: 'Password', unavailable: 'Sign-in isn’t available yet.' },
  sq: { title: 'Hyni në llogari', username: 'Emri i përdoruesit', password: 'Fjalëkalimi', unavailable: 'Hyrja në llogari nuk është ende e disponueshme.' },
  es: { title: 'Iniciar sesión', username: 'Nombre de usuario', password: 'Contraseña', unavailable: 'El inicio de sesión aún no está disponible.' },
};

export default function SignInPlaceholder({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const id = useId();

  return <section className="sign-in" id="sign-in" aria-labelledby={id + '-title'}>
    <h2 id={id + '-title'}>{t.title}</h2>
    <p id={id + '-unavailable'}>{t.unavailable}</p>
    <div className="sign-in-fields" aria-describedby={id + '-unavailable'}>
      <label htmlFor={id + '-username'}>{t.username}</label>
      <input id={id + '-username'} type="text" disabled />
      <label htmlFor={id + '-password'}>{t.password}</label>
      <input id={id + '-password'} type="password" disabled />
    </div>
  </section>;
}
