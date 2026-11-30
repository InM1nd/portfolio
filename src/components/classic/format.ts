const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** '2025-09' → 'Sep 2025' */
export const month = (ym: string) => `${M[+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}`
/** Span label for a role or study entry. */
export const span = (start: string, end?: string) => `${month(start)} — ${end ? month(end) : 'present'}`
