/** The legacy terminal lives under /terminal. Every internal link inside it goes through here. */
export const TERMINAL = '/terminal'
export const t = (path = '') => `${TERMINAL}${path}`
