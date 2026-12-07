'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

type RecognitionResult = { readonly isFinal: boolean; readonly 0: { readonly transcript: string } };
type RecognitionEvent = { readonly resultIndex: number; readonly results: ArrayLike<RecognitionResult> };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: { readonly error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const speechLocales = { en: 'en-US', sq: 'sq-AL', es: 'es-US' } as const;
type Locale = keyof typeof speechLocales;

const voiceCopy = {
  "en": {
    "group": "Voice tools",
    "listen": "Search by voice",
    "stopListen": "Cancel voice search",
    "read": "Read results aloud",
    "stopRead": "Stop reading",
    "privacy": "Voice support varies by browser and language. Your browser may process audio remotely. Don’t say private information.",
    "unsupported": "Voice search requires a supported browser. You can always type your search.",
    "readUnavailable": "Read-aloud is not available in this browser.",
    "micBlocked": "Microphone access was blocked. You can type your search instead.",
    "noMic": "No microphone is available. You can type your search instead.",
    "noSpeech": "No speech was heard. Try again or type your search.",
    "recognitionLanguage": "Voice search does not support this language in your browser. You can type instead.",
    "recognitionError": "Voice search could not finish. Try again or type your search.",
    "canceled": "Voice search canceled.",
    "entered": "Voice search entered.",
    "listening": "Listening. Say a search term.",
    "micStart": "The microphone could not start. You can type your search instead.",
    "readingStopped": "Read-aloud stopped.",
    "reading": "Reading results aloud.",
    "readingDone": "Finished reading results.",
    "readingInterrupted": "Read-aloud was interrupted or unavailable.",
    "readingStart": "Read-aloud could not start.",
    "readingLanguage": "Your browser doesn’t have a voice for this language. You can still read the results on screen."
  },
  "sq": {
    "group": "Mjetet me zë",
    "listen": "Kërko me zë",
    "stopListen": "Anulo kërkimin me zë",
    "read": "Lexoji rezultatet me zë",
    "stopRead": "Ndalo leximin",
    "privacy": "Funksionet me zë varen nga shfletuesi dhe gjuha. Shfletuesi juaj mund ta përpunojë audion në një shërbim të jashtëm. Mos jepni të dhëna private.",
    "unsupported": "Kërkimi me zë kërkon një shfletues që e mbështet këtë funksion. Mund të kërkoni gjithmonë duke shkruar.",
    "readUnavailable": "Leximi me zë nuk ofrohet në këtë shfletues.",
    "micBlocked": "Qasja te mikrofoni u bllokua. Mund të kërkoni duke shkruar.",
    "noMic": "Nuk u gjet mikrofon. Mund të kërkoni duke shkruar.",
    "noSpeech": "Nuk u dëgjua asnjë fjalë. Provoni përsëri ose shkruani çfarë po kërkoni.",
    "recognitionLanguage": "Shfletuesi juaj nuk e mbështet kërkimin me zë në këtë gjuhë. Mund të kërkoni duke shkruar.",
    "recognitionError": "Kërkimi me zë nuk përfundoi. Provoni përsëri ose shkruani çfarë po kërkoni.",
    "canceled": "Kërkimi me zë u anulua.",
    "entered": "U përdor teksti nga kërkimi me zë.",
    "listening": "Mikrofoni po dëgjon. Thoni çfarë po kërkoni.",
    "micStart": "Mikrofoni nuk u aktivizua. Mund të kërkoni duke shkruar.",
    "readingStopped": "Leximi me zë u ndal.",
    "reading": "Rezultatet po lexohen me zë.",
    "readingDone": "Leximi i rezultateve përfundoi.",
    "readingInterrupted": "Leximi me zë u ndërpre ose nuk ofrohet.",
    "readingStart": "Leximi me zë nuk nisi.",
    "readingLanguage": "Shfletuesi juaj nuk ka zë për këtë gjuhë. Mund t’i lexoni rezultatet në ekran."
  },
  "es": {
    "group": "Herramientas de voz",
    "listen": "Buscar por voz",
    "stopListen": "Cancelar la búsqueda por voz",
    "read": "Leer los resultados en voz alta",
    "stopRead": "Detener la lectura",
    "privacy": "Las funciones de voz varían según el navegador y el idioma. Tu navegador puede procesar el audio en un servicio externo. No digas información privada.",
    "unsupported": "La búsqueda por voz requiere un navegador compatible. Siempre puedes escribir tu búsqueda.",
    "readUnavailable": "La lectura en voz alta no está disponible en este navegador.",
    "micBlocked": "El acceso al micrófono está bloqueado. Puedes escribir tu búsqueda.",
    "noMic": "No hay un micrófono disponible. Puedes escribir tu búsqueda.",
    "noSpeech": "No se detectó voz. Inténtalo de nuevo o escribe tu búsqueda.",
    "recognitionLanguage": "Tu navegador no admite la búsqueda por voz en este idioma. Puedes escribir tu búsqueda.",
    "recognitionError": "No se pudo completar la búsqueda por voz. Inténtalo de nuevo o escribe tu búsqueda.",
    "canceled": "Búsqueda por voz cancelada.",
    "entered": "Se ingresó la búsqueda por voz.",
    "listening": "Escuchando. Di lo que quieres buscar.",
    "micStart": "No se pudo activar el micrófono. Puedes escribir tu búsqueda.",
    "readingStopped": "Lectura en voz alta detenida.",
    "reading": "Leyendo los resultados en voz alta.",
    "readingDone": "Terminó la lectura de los resultados.",
    "readingInterrupted": "La lectura se interrumpió o no está disponible.",
    "readingStart": "No se pudo iniciar la lectura en voz alta.",
    "readingLanguage": "Tu navegador no tiene una voz para este idioma. Puedes leer los resultados en la pantalla."
  }
} as const;
type VoiceMessage = keyof typeof voiceCopy.en;

type Props = {
  onTranscript: (text: string) => void;
  results: readonly { name: string; description: string }[];
  lang?: string;
  locale?: Locale;
};

function recognitionConstructor() {
  const browser = window as SpeechWindow;
  return browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
}

function getCapabilities() {
  return (recognitionConstructor() ? 1 : 0) |
    ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? 2 : 0);
}

function noSubscription() { return () => undefined; }
function serverCapabilities() { return 0; }

function recognitionError(error: string): VoiceMessage {
  switch (error) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'micBlocked';
    case 'audio-capture':
      return 'noMic';
    case 'no-speech':
      return 'noSpeech';
    case 'language-not-supported':
      return 'recognitionLanguage';
    default:
      return 'recognitionError';
  }
}

export default function VoiceControls({ onTranscript, results, locale = 'en', lang }: Props) {
  const labels = voiceCopy[locale];
  const speechLanguage = lang ?? speechLocales[locale];
  const capabilities = useSyncExternalStore(noSubscription, getCapabilities, serverCapabilities);
  const canListen = Boolean(capabilities & 1);
  const canRead = Boolean(capabilities & 2);
  const recognition = useRef<Recognition | null>(null);
  const speaking = useRef<SpeechSynthesisUtterance[] | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [status, setStatus] = useState<VoiceMessage | null>(null);

  useEffect(() => () => {
    const active = recognition.current;
    recognition.current = null;
    active?.abort();
    if (speaking.current) {
      speaking.current = null;
      window.speechSynthesis.cancel();
    }
  }, []);

  function toggleListen() {
    if (recognition.current) {
      const active = recognition.current;
      recognition.current = null;
      active.abort();
      setIsListening(false);
      setStatus('canceled');
      return;
    }

    const RecognitionAPI = recognitionConstructor();
    if (!RecognitionAPI) return;
    if (speaking.current) {
      speaking.current = null;
      window.speechSynthesis.cancel();
      setIsReading(false);
    }

    let active: Recognition;
    try {
      active = new RecognitionAPI();
    } catch {
      setStatus('micStart');
      return;
    }
    recognition.current = active;
    active.lang = speechLanguage;
    active.continuous = false;
    active.interimResults = false;
    let settled = false;

    active.onresult = (event) => {
      if (recognition.current !== active || settled) return;
      const phrases = [];
      for (let index = event.resultIndex; index < event.results.length; index++) {
        if (event.results[index].isFinal) phrases.push(event.results[index][0].transcript);
      }
      const query = phrases.join(' ').trim().replace(/[.,!?]+$/, '').trim();
      if (!query) return;
      settled = true;
      onTranscript(query);
      setStatus('entered');
    };
    active.onerror = (event) => {
      if (recognition.current !== active || settled) return;
      settled = true;
      setStatus(recognitionError(event.error));
    };
    active.onend = () => {
      if (recognition.current !== active) return;
      recognition.current = null;
      setIsListening(false);
      if (!settled) setStatus('noSpeech');
    };

    try {
      active.start();
      setIsListening(true);
      setStatus('listening');
    } catch {
      recognition.current = null;
      setIsListening(false);
      setStatus('micStart');
    }
  }

  function toggleRead() {
    if (speaking.current) {
      speaking.current = null;
      window.speechSynthesis.cancel();
      setIsReading(false);
      setStatus('readingStopped');
      return;
    }
    if (!canRead || results.length === 0) return;

    if (recognition.current) {
      const active = recognition.current;
      recognition.current = null;
      active.abort();
      setIsListening(false);
    }

    const requestedLanguage = speechLanguage.toLowerCase();
    const baseLanguage = requestedLanguage.split('-')[0];
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((voice) => voice.lang.toLowerCase() === requestedLanguage)
      ?? voices.find((voice) => voice.lang.toLowerCase().split('-')[0] === baseLanguage);
    if (voices.length > 0 && !matchingVoice) {
      setStatus('readingLanguage');
      return;
    }

    const items = results.map(({ name, description }) => {
      const item = new SpeechSynthesisUtterance(name + '. ' + description);
      item.lang = matchingVoice?.lang ?? speechLanguage;
      if (matchingVoice) item.voice = matchingVoice;
      return item;
    });
    speaking.current = items;
    setIsReading(true);
    setStatus('reading');

    function finish(message: VoiceMessage) {
      if (speaking.current !== items) return;
      speaking.current = null;
      setIsReading(false);
      setStatus(message);
    }

    items[items.length - 1].onend = () => finish('readingDone');
    for (const item of items) {
      item.onerror = (event) => {
        if (speaking.current !== items) return;
        finish(event.error === 'language-unavailable' || event.error === 'voice-unavailable'
          ? 'readingLanguage'
          : 'readingInterrupted');
        window.speechSynthesis.cancel();
      };
    }

    try {
      for (const item of items) window.speechSynthesis.speak(item);
    } catch {
      finish('readingStart');
      window.speechSynthesis.cancel();
    }
  }

  return (
    <div className="voice-controls" role="group" aria-label={labels.group}>
      <div className="voice-actions">
        <button type="button" onClick={toggleListen} disabled={!canListen} aria-describedby="voice-search-note">
          {isListening ? labels.stopListen : labels.listen}
        </button>
        <button type="button" onClick={toggleRead} disabled={!canRead || (!isReading && results.length === 0)}>
          {isReading ? labels.stopRead : labels.read}
        </button>
      </div>
      <p id="voice-search-note" className="voice-note">
        {canListen ? labels.privacy : labels.unsupported}
        {!canRead && ' ' + labels.readUnavailable}
      </p>
      <p className="voice-status" role="status">{status ? labels[status] : null}</p>
    </div>
  );
}
