
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import { useLocation } from 'react-router-dom'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function Members() {
  const location = useLocation()
  const [members, setMembers, recordsState] = useDemoRecords('members')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(Boolean(location.state?.openForm))
  const [editId, setEditId] = useState(null)

  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Basic',
    status: 'Active'
  })

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setMembers(members.map(member =>
        member.id === editId
          ? { ...member, ...newMember }
          : member
      ))
    } else {
      setMembers([...members, {
        ...newMember,
        id: Date.now()
      }])
    }

    resetForm()
  }

  function editMember(member) {
    setNewMember({
      name: member.name,
      email: member.email,
      phone: member.phone,
      plan: member.plan,
      status: member.status
    })

    setEditId(member.id)
    setShowForm(true)
  }

  function deleteMember(id) {
    if (window.confirm('Are you sure you want to delete this member?')) {
      setMembers(members.filter(member => member.id !== id))
    }
  }

  function resetForm() {
    setNewMember({
      name: '',
      email: '',
      phone: '',
      plan: 'Basic',
      status: 'Active'
    })

    setEditId(null)
    setShowForm(false)
  }

  return (
    <div className="container-fluid p-4">
      <RecordsLoadNotice state={recordsState} />

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Members Management</h2>
          <p className="text-secondary">Manage all gym members here.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Member
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <section className="member-form-panel mb-4" aria-labelledby="member-form-title">
          <header className="member-form-header">
            <span className="member-form-heading-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M3 20v-1.5a6 6 0 0 1 12 0V20m3-11v6m-3-3h6" /></svg></span>
            <span className="member-form-heading-copy"><span className="member-form-eyebrow">MEMBER PROFILE</span><h3 id="member-form-title">{editId !== null ? 'Edit Member' : 'Add New Member'}</h3><p>Create a member profile and get them started at Apex.</p></span>
          </header>

          <form className="member-form-body" onSubmit={handleSubmit}>
            <div className="member-form-grid">
              {[['name', 'Full Name', 'Enter full name', 'text', 'M 3 20v-1.5a6 6 0 0 1 12 0V20M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8'], ['email', 'Email Address', 'name@example.com', 'email', 'M3 5h18v14H3zM3 6l9 7 9-7'], ['phone', 'Phone Number', 'Enter phone number', 'tel', 'M7 3h10v18H7zM11 17h2']].map(([field, label, placeholder, type, icon]) => (
                <div className="member-field" key={field}>
                  <label htmlFor={`member-${field}`}>{label}</label>
                  <div className="member-input-wrap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg><input id={`member-${field}`} className="form-control" type={type} autoComplete={field === 'name' ? 'name' : field === 'email' ? 'email' : 'tel'} placeholder={placeholder} value={newMember[field]} onChange={e => setNewMember({ ...newMember, [field]: e.target.value })} required /></div>
                </div>
              ))}

              <div className="member-field">
                <label htmlFor="member-plan">Membership Plan</label>
                <div className="member-input-wrap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v17l-7-4-7 4zM9 8h6" /></svg><select id="member-plan" className="form-select" value={newMember.plan} onChange={e => setNewMember({ ...newMember, plan: e.target.value })}><option>Basic</option><option>Standard</option><option>Premium</option></select></div>
                <div className="member-plan-choice" role="group" aria-label="Selected membership plan">{['Basic', 'Standard', 'Premium'].map(plan => <button type="button" key={plan} className={newMember.plan === plan ? 'selected' : ''} onClick={() => setNewMember({ ...newMember, plan })} aria-pressed={newMember.plan === plan}>{plan}</button>)}</div>
              </div>

              <div className="member-field member-status-field">
                <label>Member Status</label>
                <div className="member-status-options" role="group" aria-label="Member Status">{['Active', 'Inactive'].map(status => <button type="button" key={status} className={`${newMember.status === status ? 'selected' : ''} ${status.toLowerCase()}`} onClick={() => setNewMember({ ...newMember, status })} aria-pressed={newMember.status === status}><span className="member-status-dot" />{status}</button>)}</div>
              </div>
            </div>

            <div className="member-form-actions">
              <button className="btn member-save-button" type="submit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h12l4 4v14H3V3zm2 0v6h10V3M7 21v-8h10v8" /></svg>{editId !== null ? 'Update Member' : 'Save Member'}</button>
              <button className="btn member-cancel-button" type="button" onClick={resetForm}>Cancel</button>
            </div>
          </form>
        </section>
        </ManagementFormModal>
      )}

      <div className="card border-0 shadow-sm p-3">

        <input
          className="form-control mb-3"
          placeholder="🔍 Search members by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMembers.map(member => (
                <tr key={member.id}>
                  <td>{member.id}</td>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>{member.plan}</td>

                  <td>
                    <span className={`badge ${
                      member.status === 'Active'
                        ? 'bg-success'
                        : 'bg-danger'
                    }`}>
                      {member.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editMember(member)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteMember(member.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    No members found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  )
}

export default Members
