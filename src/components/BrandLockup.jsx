function LionMark({ className = '', title = 'APEX FITNESS crowned lion emblem' }) {
  return <img className={className} src="/assets/apex-fitness-lion-original.jpg" alt={title} />
}

export function BrandLockup({ className = '', compact = false }) {
  return (
    <span className={`apex-lockup${compact ? ' apex-lockup-compact' : ''}${className ? ` ${className}` : ''}`}>
      <LionMark className="apex-lion-mark" />
      {!compact && <span className="apex-wordmark"><strong>APEX</strong><small>FITNESS</small></span>}
    </span>
  )
}

export { LionMark }
