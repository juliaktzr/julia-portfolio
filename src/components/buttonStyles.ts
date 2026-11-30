export type ButtonKind = 'primary' | 'secondary'

/** Colors and hover per kind. Every button on the site uses these, so hovers match. */
export const buttonStyles: Record<ButtonKind, string> = {
  primary: 'bg-accent text-bg hover:bg-text hover:text-bg',
  secondary: 'border border-text/30 text-text hover:border-accent hover:text-accent-ink',
}
