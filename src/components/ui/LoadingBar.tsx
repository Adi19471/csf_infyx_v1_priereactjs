export function LoadingBar({ watchKey, active = false }) {
  return (
    <div key={watchKey} className={`loading-bar ${active ? 'is-active' : 'is-pulse'}`} aria-hidden="true">
      <span />
    </div>
  )
}
