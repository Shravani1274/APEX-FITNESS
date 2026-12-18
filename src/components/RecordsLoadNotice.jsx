export default function RecordsLoadNotice({ state }) {
  if (state?.error) {
    return <div className="alert alert-danger py-2" role="alert">Could not load database records: {state.error}</div>
  }
  if (state?.loading) {
    return <div className="small text-secondary mb-3" role="status">Loading database records…</div>
  }
  return null
}
