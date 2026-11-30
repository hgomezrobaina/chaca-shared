/** Extrae la geometría del logo de los SVG finales en curvas de `chaca-brand`. */

function viewBox(svg) {
  const match = svg.match(/viewBox="([^"]+)"/)

  if (!match) {
    throw new Error("SVG sin viewBox")
  }

  return match[1].split(/\s+/).map(Number)
}

function paths(svg) {
  return [...svg.matchAll(/<path[^>]* d="([^"]+)"/g)].map((match) => match[1])
}

function symbolPieces(d) {
  const pieces = d
    .split("Z")
    .filter((piece) => piece.trim().length > 0)
    .map((piece) => `${piece.trim()}Z`)

  // El símbolo son tres subtrazados: brazo superior, montante y brazo inferior.
  if (pieces.length !== 3) {
    throw new Error(`Se esperaban 3 piezas en el símbolo y hay ${pieces.length}`)
  }

  return pieces
}

function lockupSymbolTransform(svg) {
  const match = svg.match(/<g transform="([^"]+)"/)

  if (!match) {
    throw new Error("El lockup no tiene el grupo del símbolo")
  }

  return match[1]
}

export function buildLogoPaths({ source }) {
  const symbolSvg = source.text("logo/svg/chaca-symbol.svg")
  const wordmarkSvg = source.text("logo/svg/chaca-wordmark.svg")
  const lockupSvg = source.text("logo/svg/chaca-horizontal-color.svg")
  const [symbolD] = paths(symbolSvg)
  const [wordmarkD] = paths(wordmarkSvg)
  const [lockupSymbolD, lockupWordmarkD] = paths(lockupSvg)

  if (lockupWordmarkD !== wordmarkD) {
    throw new Error("El wordmark del lockup no coincide con chaca-wordmark.svg")
  }

  return {
    symbol: { viewBox: viewBox(symbolSvg), d: symbolD, pieces: symbolPieces(symbolD) },
    wordmark: { viewBox: viewBox(wordmarkSvg), d: wordmarkD },
    lockup: {
      viewBox: viewBox(lockupSvg),
      symbolTransform: lockupSymbolTransform(lockupSvg),
      symbolD: lockupSymbolD,
      wordmarkD,
    },
  }
}
