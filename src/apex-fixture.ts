export type Token = { kind: 'num' | 'op' | 'lparen' | 'rparen'; text: string }

export function tokenize(input: string): Token[] {
  const tokens: Token[] = []
  let i = 0
  while (i < input.length) {
    const ch = input[i]
    if (ch === ' ') { i++; continue }
    if (/[0-9]/.test(ch)) {
      let j = i
      while (j < input.length && /[0-9.]/.test(input[j])) j++
      tokens.push({ kind: 'num', text: input.slice(i, j) })
      i = j
      continue
    }
    if ('+-*/'.includes(ch)) tokens.push({ kind: 'op', text: ch })
    else if (ch === '(') tokens.push({ kind: 'lparen', text: ch })
    else if (ch === ')') tokens.push({ kind: 'rparen', text: ch })
    i++
  }
  return tokens
}

const precedence: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2 }

export function evaluate(input: string): number {
  const output: number[] = []
  const ops: string[] = []
  const apply = () => {
    const op = ops.pop()!
    const a = output.pop()!
    const b = output.pop()!
    output.push(op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : a / b)
  }
  for (const token of tokenize(input)) {
    if (token.kind === 'num') output.push(Number(token.text))
    else if (token.kind === 'lparen') ops.push('(')
    else if (token.kind === 'rparen') {
      while (ops[ops.length - 1] !== '(') apply()
      ops.pop()
    } else {
      while (ops.length && precedence[ops[ops.length - 1]] > precedence[token.text]) apply()
      ops.push(token.text)
    }
  }
  while (ops.length) apply()
  return output[0]
}
