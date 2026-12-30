import { describe, expect, it } from 'vitest'
import { completeCommand, executeCommand, terminalCommands } from './terminalCommands'

describe('terminal commands', () => {
  it('returns predefined output for all whitelisted commands', () => {
    for (const name of terminalCommands) {
      const result = executeCommand(` ${name.toUpperCase()} `)
      if (result.clear) expect(name).toBe('clear')
      else expect(result.lines.length).toBeGreaterThan(0)
    }
    expect(executeCommand('whoami')).toMatchObject({
      lines: [{ text: 'Tamminaina Vamsi Prasanna' }, expect.anything()],
    })
  })

  it('handles unsupported input as text and completes known prefixes', () => {
    for (const input of ['__proto__', 'constructor', 'whoami; ls']) {
      expect(executeCommand(input)).toMatchObject({ lines: [{ text: expect.stringContaining('Unknown command') }] })
    }
    expect(completeCommand('he')).toBe('help')
    expect(completeCommand('help')).toBeUndefined()
    expect(completeCommand('')).toBeUndefined()
  })
})
