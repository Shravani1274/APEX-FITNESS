
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useLocation } from 'react-router-dom'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function Trainers() {
  const location = useLocation()
  const [trainers, setTrainers, recordsState] = useDemoRecords('trainers')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(Boolean(location.state?.openForm))
  const [editId, setEditId] = useState(null)

  const [newTrainer, setNewTrainer] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    status: 'Active'
  })

  const filteredTrainers = trainers.filter(trainer =>
    trainer.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setTrainers(trainers.map(trainer =>
        trainer.id === editId
          ? { ...trainer, ...newTrainer }
          : trainer
      ))
    } else {
      setTrainers([...trainers, {
        ...newTrainer,
        id: Date.now()
      }])
    }

    resetForm()
  }

  function editTrainer(trainer) {
    setNewTrainer({
      name: trainer.name,
      email: trainer.email,
      phone: trainer.phone,
      specialization: trainer.specialization,
      status: trainer.status
    })

    setEditId(trainer.id)
    setShowForm(true)
  }

  function deleteTrainer(id) {
    if (window.confirm('Are you sure you want to delete this trainer?')) {
      setTrainers(trainers.filter(trainer => trainer.id !== id))
    }
  }

  function resetForm() {
    setNewTrainer({
      name: '',
      email: '',
      phone: '',
      specialization: '',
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
          <h2 className="fw-bold module-page-title"><svg className="module-title-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3.5" /><path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2M18 4.5a3 3 0 0 1 0 5.8M20 15a5 5 0 0 1 2 4v2" /></svg>Trainers Management</h2>
          <p className="text-secondary">
            Manage your gym trainers and their details.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Trainer
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Trainer' : 'Add New Trainer'} subtitle="Create a trainer profile and keep your coaching team up to date." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              {['name', 'email', 'phone'].map(field => (
                <div className="col-md-4" key={field}>
                  <label className="form-label text-capitalize">
                    {field}
                  </label>

                  <input
                    className="form-control"
                    type={
                      field === 'email' ? 'email' :
                      field === 'phone' ? 'tel' : 'text'
                    }
                    placeholder={`Enter ${field}`}
                    value={newTrainer[field]}
                    onChange={e => setNewTrainer({
                      ...newTrainer,
                      [field]: e.target.value
                    })}
                    required
                  />
                </div>
              ))}

              <div className="col-md-4">
                <label className="form-label">
                  Specialization
                </label>

                <select
                  className="form-select"
                  value={newTrainer.specialization}
                  onChange={e => setNewTrainer({
                    ...newTrainer,
                    specialization: e.target.value
                  })}
                  required
                >
                  <option value="">Select Specialization</option>
                  <option>Weight Training</option>
                  <option>Yoga</option>
                  <option>Cardio</option>
                  <option>CrossFit</option>
                  <option>Zumba</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Trainer Status</label>

                <select
                  className="form-select"
                  value={newTrainer.status}
                  onChange={e => setNewTrainer({
                    ...newTrainer,
                    status: e.target.value
                  })}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Trainer' : 'Save Trainer'}
            </button>

            <button
              className="btn btn-secondary mt-3 ms-2"
              type="button"
              onClick={resetForm}
            >
              Cancel
            </button>
          </form>
        </div>
        </ManagementFormModal>
      )}

      <div className="card border-0 shadow-sm p-3">

        <input
          className="form-control mb-3"
          placeholder="🔍 Search trainers by name..."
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
                <th>Specialization</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTrainers.map(trainer => (
                <tr key={trainer.id}>
                  <td>{trainer.id}</td>
                  <td>{trainer.name}</td>
                  <td>{trainer.email}</td>
                  <td>{trainer.phone}</td>
                  <td>{trainer.specialization}</td>

                  <td>
                    <span className={`badge ${
                      trainer.status === 'Active'
                        ? 'bg-success'
                        : 'bg-danger'
                    }`}>
                      {trainer.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editTrainer(trainer)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteTrainer(trainer.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredTrainers.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    No trainers found.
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

export default Trainers
