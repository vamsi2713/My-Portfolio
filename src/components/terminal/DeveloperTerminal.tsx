import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Terminal } from 'lucide-react'
import { executeCommand, completeCommand } from '../../data/terminalCommands'
import { SectionHeading } from '../ui/SectionHeading'

type Response = Extract<ReturnType<typeof executeCommand>, { clear: false }>
type Entry = { id: number; command: string; lines: Response['lines'] }
const suggestions = ['help', 'projects', 'skills', 'contact'] as const

export default function DeveloperTerminal() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [history, setHistory] = useState<string[]>([])
  const [position, setPosition] = useState<number | null>(null)
  const [input, setInput] = useState('')
  const [draft, setDraft] = useState('')
  const counter = useRef(0)
  const prompt = useRef<HTMLInputElement>(null)
  const transcript = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const log = transcript.current
    if (log) log.scrollTop = log.scrollHeight
  }, [entries])

  function run(command: string) {
    const value = command.trim()
    if (!value) return
    const result = executeCommand(value)
    const id = counter.current++
    setEntries((current) => result.clear ? [] : [...current, { id, command: value, lines: result.lines }])
    setHistory((current) => [...current, value])
    setPosition(null)
    setDraft('')
    setInput('')
    prompt.current?.focus({ preventScroll: true })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    run(input)
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Tab' && !event.shiftKey) {
      const completion = completeCommand(input)
      if (completion) {
        event.preventDefault()
        setInput(completion)
      }
    }

    if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault()
      if (position === null) setDraft(input)
      const previous = Math.max(0, (position ?? history.length) - 1)
      setPosition(previous)
      setInput(history[previous] ?? '')
    }

    if (event.key === 'ArrowDown' && position !== null) {
      event.preventDefault()
      const next = position + 1
      setPosition(next < history.length ? next : null)
      setInput(history[next] ?? draft)
    }
  }

  return (
    <>
      <SectionHeading eyebrow="Developer tools" title="Developer terminal">
        Explore the portfolio with local commands. Type <code>help</code> to see what’s available.
      </SectionHeading>
      <div className="developer-terminal">
        <div className="terminal-title"><Terminal size={16} aria-hidden="true" /> vamsi@portfolio</div>
        <div className="terminal-transcript" role="log" aria-label="Terminal output" tabIndex={0} ref={transcript}>
          {history.length === 0 && <p className="terminal-welcome">Type help to get started.</p>}
          {entries.map((entry) => (
            <div key={entry.id} className="terminal-response">
              <p><span className="terminal-prompt" aria-hidden="true">$</span> {entry.command}</p>
              <ul>{entry.lines.map(({ text, href, download }, index) => (
                <li key={index}>{href ? <a href={href} download={download}>{text}</a> : text}</li>
              ))}</ul>
            </div>
          ))}
        </div>
        <form className="terminal-entry" onSubmit={submit}>
          <label className="terminal-input">
            <span className="terminal-prompt" aria-hidden="true">$</span>
            <span className="sr-only">Terminal command</span>
            <input ref={prompt} type="text" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKey} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder=" " />
          </label>
          <button type="submit" className="terminal-run">Run</button>
        </form>
      </div>
      <div className="terminal-suggestions" role="group" aria-label="Suggested commands">
        {suggestions.map((name) => <button key={name} type="button" onClick={() => run(name)}>{name}</button>)}
      </div>
    </>
  )
}
