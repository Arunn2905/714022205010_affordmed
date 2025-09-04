export function isValidUrl(url){
  try {
    const u = new URL(url)
    return ['http:', 'https:'].includes(u.protocol)
  } catch {
    return false
  }
}

export function isValidMinutes(minStr){
  if(minStr === '' || minStr === null || minStr === undefined) return true // optional
  const n = Number(minStr)
  return Number.isInteger(n) && n > 0 && n <= 60*24*7 // cap to one week
}

export function isValidShortcode(code){
  if(!code || code.length === 0) return true // optional
  return /^[a-zA-Z0-9_-]{4,16}$/.test(code)
}