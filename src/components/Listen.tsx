import { useEffect, useRef, useState } from 'react'
import { Headphones, Pause, Play, Square } from 'lucide-react'

function chunks(text: string) {
  const list: string[] = []
  for (const s of text
    .replace(/−/g, ' minus ')
    .replace(/÷/g, ' divided by ')
    .replace(/×/g, ' times ')
    .replace(/°/g, ' degrees ')
    .replace(/²/g, ' squared ')
    .replace(/³/g, ' cubed ')
    .replace(/→/g, ' to ')
    .replace(/≈/g, ' approximately ')
    .replace(/∶/g, ' to ')
    .replace(/≥/g, ' at least ')
    .replace(/≤/g, ' at most ')
    .split(/(?<=[.?!])\s+/)) {
    let line = ''
    for (const word of s.trim().split(/\s+/)) {
      if (line && line.length + word.length + 1 > 155) {
        list.push(line)
        line = ''
      }
      line = line ? line + ' ' + word : word
    }
    if (line) list.push(line)
  }
  return list
}
export function Listen({ text, label = 'Listen' }: { text: string; label?: string }) {
  const supported =
    typeof window !== 'undefined' &&
    typeof window.speechSynthesis?.speak === 'function' &&
    typeof window.SpeechSynthesisUtterance === 'function'
  const [state, set] = useState<'idle' | 'playing' | 'paused' | 'failed'>('idle')
  const playId = useRef(0)
  const speech = useRef<SpeechSynthesisUtterance | null>(null)
  const [rate, setRate] = useState(1)
  const stop = () => {
    ++playId.current
    if (speech.current && supported) {
      speech.current = null
      try {
        speechSynthesis.cancel()
      } catch {
        /* The device speech service closed. */
      }
    }
  }
  useEffect(() => () => stop(), [text])
  if (!supported)
    return <small>Read-aloud needs browser speech support. The full text is below.</small>
  function failed() {
    stop()
    set('failed')
  }
  function begin() {
    stop()
    const token = playId.current,
      queue = chunks(text)
    const read = () => {
      if (token !== playId.current) return
      const line = queue.shift()
      if (!line) {
        set('idle')
        speech.current = null
        return
      }
      try {
        const u = new SpeechSynthesisUtterance(line)
        u.lang = 'en'
        u.rate = rate
        const voices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'))
        const voice = voices.find((v) => v.localService) ?? voices[0]
        if (voice) u.voice = voice
        u.onend = read
        u.onerror = () => {
          if (token === playId.current) failed()
        }
        speech.current = u
        speechSynthesis.speak(u)
      } catch {
        failed()
      }
    }
    try {
      speechSynthesis.resume()
      set('playing')
      read()
    } catch {
      failed()
    }
  }
  const active = state === 'playing' || state === 'paused'
  return (
    <div className="listen flex">
      {active ? (
        <>
          <button
            className="btn line"
            onClick={() => {
              try {
                if (state === 'paused') {
                  speechSynthesis.resume()
                  set('playing')
                } else {
                  speechSynthesis.pause()
                  set('paused')
                }
              } catch {
                failed()
              }
            }}
          >
            {state === 'playing' ? (
              <>
                <Pause size={16} />
                Pause
              </>
            ) : (
              <>
                <Play size={16} />
                Resume
              </>
            )}
          </button>
          <button
            className="icon"
            aria-label="Stop reading"
            onClick={() => {
              stop()
              set('idle')
            }}
          >
            <Square size={15} />
          </button>
        </>
      ) : (
        <>
          <button
            className="btn line"
            onClick={begin}
            title="Read aloud using an English voice on this device"
          >
            <Headphones size={17} />
            {label}
          </button>
          <select
            aria-label="Reading speed"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          >
            {[0.75, 1, 1.25, 1.5].map((n) => (
              <option key={n} value={n}>
                {n}×
              </option>
            ))}
          </select>
        </>
      )}
      {state === 'failed' && (
        <small role="status">
          No working speech voice was found. The full text remains available.
        </small>
      )}
    </div>
  )
}
