
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function MembershipPlans() {
  const [plans, setPlans, recordsState] = useDemoRecords('membership-plans')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [newPlan, setNewPlan] = useState({
    name: '',
    duration: '1 Month',
    price: '',
    description: '',
    status: 'Active'
  })

  const filteredPlans = plans.filter(plan =>
    plan.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setPlans(plans.map(plan =>
        plan.id === editId ? { ...plan, ...newPlan, price: Number(newPlan.price) } : plan
      ))
    } else {
      setPlans([...plans, {
        ...newPlan,
        id: Date.now(),
        price: Number(newPlan.price)
      }])
    }

    resetForm()
  }

  function editPlan(plan) {
    setNewPlan({
      name: plan.name,
      duration: plan.duration,
      price: plan.price,
      description: plan.description,
      status: plan.status
    })

    setEditId(plan.id)
    setShowForm(true)
  }

  function deletePlan(id) {
    if (window.confirm('Are you sure you want to delete this membership plan?')) {
      setPlans(plans.filter(plan => plan.id !== id))
    }
  }

  function resetForm() {
    setNewPlan({
      name: '',
      duration: '1 Month',
      price: '',
      description: '',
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
          <h2 className="fw-bold">Membership Plans</h2>
          <p className="text-secondary">Manage gym membership plans and pricing.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Plan
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Membership Plan' : 'Add New Plan'} subtitle="Set up a membership option for your gym community." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Plan Name</label>
                <input
                  className="form-control"
                  placeholder="Enter plan name"
                  value={newPlan.name}
                  onChange={e => setNewPlan({ ...newPlan, name: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Duration</label>
                <select
                  className="form-select"
                  value={newPlan.duration}
                  onChange={e => setNewPlan({ ...newPlan, duration: e.target.value })}
                >
                  <option>1 Month</option>
                  <option>3 Months</option>
                  <option>6 Months</option>
                  <option>12 Months</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Price (₹)</label>
                <input
                  className="form-control"
                  type="number"
                  min="1"
                  placeholder="Enter price"
                  value={newPlan.price}
                  onChange={e => setNewPlan({ ...newPlan, price: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-8">
                <label className="form-label">Description</label>
                <input
                  className="form-control"
                  placeholder="Enter plan description"
                  value={newPlan.description}
                  onChange={e => setNewPlan({ ...newPlan, description: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newPlan.status}
                  onChange={e => setNewPlan({ ...newPlan, status: e.target.value })}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Plan' : 'Save Plan'}
            </button>

            <button className="btn btn-secondary mt-3 ms-2" type="button" onClick={resetForm}>
              Cancel
            </button>
          </form>
        </div>
        </ManagementFormModal>
      )}

      <div className="card border-0 shadow-sm p-3">

        <input
          className="form-control mb-3"
          placeholder="🔍 Search membership plans..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Plan Name</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPlans.map(plan => (
                <tr key={plan.id}>
                  <td>{plan.id}</td>
                  <td>{plan.name}</td>
                  <td>{plan.duration}</td>
                  <td>₹{plan.price.toLocaleString('en-IN')}</td>
                  <td>{plan.description}</td>

                  <td>
                    <span className={`badge ${
                      plan.status === 'Active' ? 'bg-success' : 'bg-danger'
                    }`}>
                      {plan.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editPlan(plan)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deletePlan(plan.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPlans.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    No membership plans found.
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

export default MembershipPlans
