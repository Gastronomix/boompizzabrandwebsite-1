/**
 * Sections below the fold mount lazily, so at any moment part of the page may
 * not exist in the DOM yet. Anything that needs to reach one of them — an
 * in-page nav link, for example — fires this first, then looks for its target.
 */
export const REVEAL_ALL_SECTIONS = 'boom:reveal-all-sections'

export const revealAllSections = () =>
  window.dispatchEvent(new Event(REVEAL_ALL_SECTIONS))
