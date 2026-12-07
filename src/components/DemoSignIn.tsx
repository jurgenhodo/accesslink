'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import type { Locale } from '../data/resources';

const demoUsername = 'demo';
const demoPassword = 'accesslink-demo';

const copy = {
  en: {
    title: 'Demo sign-in',
    notice: 'This is only a demo. Use the sample credentials below, not a real password.',
    username: 'Username',
    password: 'Password',
    submit: 'Try demo sign-in',
    error: 'Use the sample username and password shown above.',
    signedIn: 'You’re signed in as a demo user. No account was created.',
    signOut: 'End demo session',
  },
  sq: {
    title: 'Hyrje provë',
    notice: 'Kjo është vetëm një provë. Përdorni të dhënat e shembullit më poshtë, jo një fjalëkalim të vërtetë.',
    username: 'Emri i përdoruesit',
    password: 'Fjalëkalimi',
    submit: 'Provoni të hyni',
    error: 'Përdorni emrin e përdoruesit dhe fjalëkalimin e shembullit më sipër.',
    signedIn: 'Hytë si përdorues provë. Nuk u krijua asnjë llogari.',
    signOut: 'Mbyllni sesionin provë',
  },
  es: {
    title: 'Inicio de sesión de prueba',
    notice: 'Esto es solo una demostración. Usa los datos de ejemplo, no una contraseña real.',
    username: 'Nombre de usuario',
    password: 'Contraseña',
    submit: 'Probar inicio de sesión',
    error: 'Usa el nombre de usuario y la contraseña de ejemplo que aparecen arriba.',
    signedIn: 'Iniciaste sesión como usuario de prueba. No se creó ninguna cuenta.',
    signOut: 'Cerrar sesión de prueba',
  },
};

export default function DemoSignIn({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const id = useId();
  const username = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [failed, setFailed] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = username.current?.value.trim().toLowerCase() === demoUsername &&
      password.current?.value === demoPassword;
    // The form has no named fields and does not transmit or persist any typed values.
    if (username.current) username.current.value = '';
    if (password.current) password.current.value = '';
    setFailed(!ok);
    setSignedIn(ok);
    if (!ok) username.current?.focus();
  }

  return <section className="sign-in" id="sign-in" aria-labelledby={id + '-title'}>
    <h2 id={id + '-title'}>{t.title}</h2>
    {signedIn ? <div>
      <p role="status">{t.signedIn}</p>
      <button type="button" onClick={() => setSignedIn(false)}>{t.signOut}</button>
    </div> : <>
      <p id={id + '-notice'}>{t.notice}</p>
      <dl className="demo-example">
        <div><dt>{t.username}</dt><dd><code>{demoUsername}</code></dd></div>
        <div><dt>{t.password}</dt><dd><code>{demoPassword}</code></dd></div>
      </dl>
      <form className="demo-form" onSubmit={onSubmit} noValidate aria-describedby={id + '-notice'} autoComplete="off">
        <label htmlFor={id + '-username'}>{t.username}</label>
        <input id={id + '-username'} ref={username} type="text" autoCapitalize="none" autoComplete="off" spellCheck={false} maxLength={64} required aria-invalid={failed || undefined} />
        <label htmlFor={id + '-password'}>{t.password}</label>
        <input id={id + '-password'} ref={password} type="password" autoComplete="new-password" maxLength={64} required aria-invalid={failed || undefined} />
        <button type="submit">{t.submit}</button>
        {failed && <p role="alert">{t.error}</p>}
      </form>
    </>}
  </section>;
}
