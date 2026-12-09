/**
 * Accessibility props linking a control to its error message.
 * Pair with `<FieldError id={errorId(id)} />`.
 */
export function errorId(id: string) {
  return `${id}-error`;
}

export function controlA11y(id: string, invalid: boolean, describedBy?: string) {
  const ids = [describedBy, invalid ? errorId(id) : undefined].filter(Boolean);
  return {
    id,
    "aria-invalid": invalid || undefined,
    "aria-describedby": ids.length > 0 ? ids.join(" ") : undefined,
  } as const;
}
