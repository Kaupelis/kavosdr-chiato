import { useState } from 'react';

export default function AccessibleDetails({
  className,
  summary,
  children,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <details
      className={className}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary aria-expanded={open}>{summary}</summary>
      {children}
    </details>
  );
}
