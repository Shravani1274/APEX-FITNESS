
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function Equipment() {
  const [equipment, setEquipment, recordsState] = useDemoRecords('equipment')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [newEquipment, setNewEquipment] = useState({
    name: '',
    category: 'Cardio',
    quantity: '',
    condition: 'Good',
    status: 'Available'
  })

  const filteredEquipment = equipment.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setEquipment(equipment.map(item =>
        item.id === editId
          ? { ...item, ...newEquipment, quantity: Number(newEquipment.quantity) }
          : item
      ))
    } else {
      setEquipment([...equipment, {
        ...newEquipment,
        id: Date.now(),
        quantity: Number(newEquipment.quantity)
      }])
    }

    resetForm()
  }

  function editItem(item) {
    setNewEquipment({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      condition: item.condition,
      status: item.status
    })

    setEditId(item.id)
    setShowForm(true)
  }

  function deleteItem(id) {
    if (window.confirm('Are you sure you want to delete this equipment?')) {
      setEquipment(equipment.filter(item => item.id !== id))
    }
  }

  function resetForm() {
    setNewEquipment({
      name: '',
      category: 'Cardio',
      quantity: '',
      condition: 'Good',
      status: 'Available'
    })

    setEditId(null)
    setShowForm(false)
  }

  return (
    <div className="container-fluid p-4">
      <RecordsLoadNotice state={recordsState} />

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Equipment Management</h2>
          <p className="text-secondary">Manage gym equipment and inventory.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Equipment
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Equipment' : 'Add New Equipment'} subtitle="Add equipment details and keep your club inventory organized." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Equipment Name</label>
                <input
                  className="form-control"
                  placeholder="Enter equipment name"
                  value={newEquipment.name}
                  onChange={e => setNewEquipment({ ...newEquipment, name: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={newEquipment.category}
                  onChange={e => setNewEquipment({ ...newEquipment, category: e.target.value })}
                >
                  <option>Cardio</option>
                  <option>Strength</option>
                  <option>Flexibility</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Quantity</label>
                <input
                  className="form-control"
                  type="number"
                  min="0"
                  placeholder="Enter quantity"
                  value={newEquipment.quantity}
                  onChange={e => setNewEquipment({ ...newEquipment, quantity: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Condition</label>
                <select
                  className="form-select"
                  value={newEquipment.condition}
                  onChange={e => setNewEquipment({ ...newEquipment, condition: e.target.value })}
                >
                  <option>Good</option>
                  <option>Average</option>
                  <option>Needs Repair</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newEquipment.status}
                  onChange={e => setNewEquipment({ ...newEquipment, status: e.target.value })}
                >
                  <option>Available</option>
                  <option>Maintenance</option>
                  <option>Unavailable</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Equipment' : 'Save Equipment'}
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
          placeholder="🔍 Search equipment by name or category..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Equipment</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Condition</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEquipment.map(item => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.quantity}</td>
                  <td>{item.condition}</td>

                  <td>
                    <span className={`badge ${
                      item.status === 'Available'
                        ? 'bg-success'
                        : item.status === 'Maintenance'
                        ? 'bg-warning text-dark'
                        : 'bg-danger'
                    }`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editItem(item)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteItem(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEquipment.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    No equipment found.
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

export default Equipment
