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

type Props = {
  onTranscript: (text: string) => void;
  results: readonly { name: string; description: string }[];
  lang?: string;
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

function recognitionError(error: string) {
  switch (error) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Microphone access was blocked. You can type your search instead.';
    case 'audio-capture':
      return 'No microphone is available. You can type your search instead.';
    case 'no-speech':
      return 'No speech was heard. Try again or type your search.';
    case 'language-not-supported':
      return 'Voice search does not support this language in your browser. You can type instead.';
    default:
      return 'Voice search could not finish. Try again or type your search.';
  }
}

export default function VoiceControls({ onTranscript, results, lang = 'en-US' }: Props) {
  const capabilities = useSyncExternalStore(noSubscription, getCapabilities, serverCapabilities);
  const canListen = Boolean(capabilities & 1);
  const canRead = Boolean(capabilities & 2);
  const recognition = useRef<Recognition | null>(null);
  const speaking = useRef<SpeechSynthesisUtterance[] | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [status, setStatus] = useState('');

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
      setStatus('Voice search canceled.');
      return;
    }

    const RecognitionAPI = recognitionConstructor();
    if (!RecognitionAPI) return;
    if (speaking.current) {
      speaking.current = null;
      window.speechSynthesis.cancel();
      setIsReading(false);
    }

    const active = new RecognitionAPI();
    recognition.current = active;
    active.lang = lang;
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
      setStatus('Voice search entered.');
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
      if (!settled) setStatus('No speech was heard. Try again or type your search.');
    };

    try {
      active.start();
      setIsListening(true);
      setStatus('Listening. Say a search term.');
    } catch {
      recognition.current = null;
      setIsListening(false);
      setStatus('The microphone could not start. You can type your search instead.');
    }
  }

  function toggleRead() {
    if (speaking.current) {
      speaking.current = null;
      window.speechSynthesis.cancel();
      setIsReading(false);
      setStatus('Read-aloud stopped.');
      return;
    }
    if (!canRead || results.length === 0) return;

    if (recognition.current) {
      const active = recognition.current;
      recognition.current = null;
      active.abort();
      setIsListening(false);
    }

    const items = results.map(({ name, description }) => {
      const item = new SpeechSynthesisUtterance(name + '. ' + description);
      item.lang = lang;
      return item;
    });
    speaking.current = items;
    setIsReading(true);
    setStatus('Reading results aloud.');

    function finish(message: string) {
      if (speaking.current !== items) return;
      speaking.current = null;
      setIsReading(false);
      setStatus(message);
    }

    items[items.length - 1].onend = () => finish('Finished reading results.');
    for (const item of items) {
      item.onerror = () => {
        if (speaking.current !== items) return;
        finish('Read-aloud was interrupted or unavailable.');
        window.speechSynthesis.cancel();
      };
    }

    try {
      for (const item of items) window.speechSynthesis.speak(item);
    } catch {
      finish('Read-aloud could not start.');
      window.speechSynthesis.cancel();
    }
  }

  return (
    <div className="voice-controls" role="group" aria-label="Voice tools">
      <div className="voice-actions">
        <button type="button" onClick={toggleListen} disabled={!canListen} aria-describedby="voice-search-note">
          {isListening ? 'Cancel voice search' : 'Search by voice'}
        </button>
        <button type="button" onClick={toggleRead} disabled={!canRead || (!isReading && results.length === 0)}>
          {isReading ? 'Stop reading' : 'Read results aloud'}
        </button>
      </div>
      <p id="voice-search-note" className="voice-note">
        {canListen
          ? 'Your browser may process voice search remotely. Don’t say private information.'
          : 'Voice search requires a supported browser. You can always type your search.'}
        {!canRead && ' Read-aloud is not available in this browser.'}
      </p>
      <p className="voice-status" role="status">{status}</p>
    </div>
  );
}
