
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function DietPlans() {
  const [dietPlans, setDietPlans, recordsState] = useDemoRecords('diet-plans')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [newDiet, setNewDiet] = useState({
    name: '',
    member: '',
    calories: '',
    meals: '',
    dietType: 'Vegetarian',
    status: 'Active'
  })

  const filteredDiets = dietPlans.filter(diet =>
    diet.name.toLowerCase().includes(search.toLowerCase()) ||
    (diet.member || '').toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setDietPlans(dietPlans.map(diet =>
        diet.id === editId
          ? { ...diet, ...newDiet, calories: Number(newDiet.calories) }
          : diet
      ))
    } else {
      setDietPlans([...dietPlans, {
        ...newDiet,
        id: Date.now(),
        calories: Number(newDiet.calories)
      }])
    }

    resetForm()
  }

  function editDiet(diet) {
    setNewDiet({
      name: diet.name,
      member: diet.member,
      calories: diet.calories,
      meals: diet.meals,
      dietType: diet.dietType,
      status: diet.status
    })

    setEditId(diet.id)
    setShowForm(true)
  }

  function deleteDiet(id) {
    if (window.confirm('Are you sure you want to delete this diet plan?')) {
      setDietPlans(dietPlans.filter(diet => diet.id !== id))
    }
  }

  function resetForm() {
    setNewDiet({
      name: '',
      member: '',
      calories: '',
      meals: '',
      dietType: 'Vegetarian',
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
          <h2 className="fw-bold">Diet Plans Management</h2>
          <p className="text-secondary">Manage gym members' diet and nutrition plans.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Diet Plan
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Diet Plan' : 'Add New Diet Plan'} subtitle="Create a nutrition plan and connect it with a member." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Diet Plan Name</label>
                <input
                  className="form-control"
                  placeholder="Enter diet plan name"
                  value={newDiet.name}
                  onChange={e => setNewDiet({ ...newDiet, name: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Member Name</label>
                <input
                  className="form-control"
                  placeholder="Enter member name"
                  value={newDiet.member}
                  onChange={e => setNewDiet({ ...newDiet, member: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Daily Calories</label>
                <input
                  type="number"
                  min="1"
                  className="form-control"
                  placeholder="Enter calories"
                  value={newDiet.calories}
                  onChange={e => setNewDiet({ ...newDiet, calories: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Meals Per Day</label>
                <select
                  className="form-select"
                  value={newDiet.meals}
                  onChange={e => setNewDiet({ ...newDiet, meals: e.target.value })}
                  required
                >
                  <option value="">Select meals</option>
                  <option>3 Meals</option>
                  <option>4 Meals</option>
                  <option>5 Meals</option>
                  <option>6 Meals</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Diet Type</label>
                <select
                  className="form-select"
                  value={newDiet.dietType}
                  onChange={e => setNewDiet({ ...newDiet, dietType: e.target.value })}
                >
                  <option>Vegetarian</option>
                  <option>Non-Vegetarian</option>
                  <option>Vegan</option>
                  <option>Eggetarian</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newDiet.status}
                  onChange={e => setNewDiet({ ...newDiet, status: e.target.value })}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Diet Plan' : 'Save Diet Plan'}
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
          placeholder="🔍 Search by diet plan or member name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Diet Plan</th>
                <th>Member</th>
                <th>Calories</th>
                <th>Meals</th>
                <th>Diet Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDiets.map(diet => (
                <tr key={diet.id}>
                  <td>{diet.id}</td>
                  <td>{diet.name}</td>
                  <td>{diet.member}</td>
                  <td>{diet.calories} kcal</td>
                  <td>{diet.meals}</td>
                  <td>{diet.dietType}</td>

                  <td>
                    <span className={`badge ${
                      diet.status === 'Active' ? 'bg-success' : 'bg-danger'
                    }`}>
                      {diet.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editDiet(diet)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteDiet(diet.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDiets.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center">
                    No diet plans found.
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

export default DietPlans
