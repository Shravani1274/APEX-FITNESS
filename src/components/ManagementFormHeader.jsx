function ManagementFormHeader({ title, subtitle }) {
  return <header className="management-form-heading">
    <span className="management-form-heading-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h4" /></svg></span>
    <span className="management-form-heading-copy"><span className="management-form-eyebrow">APEX FITNESS · WORKSPACE</span><h3>{title}</h3><p>{subtitle}</p></span>
  </header>
}

export default ManagementFormHeader
