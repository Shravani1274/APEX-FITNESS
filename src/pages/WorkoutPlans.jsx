
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function WorkoutPlans() {
  const [workouts, setWorkouts, recordsState] = useDemoRecords('workout-plans')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [newWorkout, setNewWorkout] = useState({
    name: '',
    member: '',
    trainer: '',
    duration: '',
    level: 'Beginner',
    status: 'Active'
  })

  const filteredWorkouts = workouts.filter(workout =>
    workout.name.toLowerCase().includes(search.toLowerCase()) ||
    (workout.member || '').toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setWorkouts(workouts.map(workout =>
        workout.id === editId
          ? { ...workout, ...newWorkout }
          : workout
      ))
    } else {
      setWorkouts([...workouts, {
        ...newWorkout,
        id: Date.now()
      }])
    }

    resetForm()
  }

  function editWorkout(workout) {
    setNewWorkout({
      name: workout.name,
      member: workout.member,
      trainer: workout.trainer,
      duration: workout.duration,
      level: workout.level,
      status: workout.status
    })

    setEditId(workout.id)
    setShowForm(true)
  }

  function deleteWorkout(id) {
    if (window.confirm('Are you sure you want to delete this workout plan?')) {
      setWorkouts(workouts.filter(workout => workout.id !== id))
    }
  }

  function resetForm() {
    setNewWorkout({
      name: '',
      member: '',
      trainer: '',
      duration: '',
      level: 'Beginner',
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
          <h2 className="fw-bold">Workout Plans</h2>
          <p className="text-secondary">Manage gym members' workout plans.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Workout Plan
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Workout Plan' : 'Add New Workout Plan'} subtitle="Create a training plan and connect it with members and trainers." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Workout Name</label>
                <input
                  className="form-control"
                  placeholder="Enter workout name"
                  value={newWorkout.name}
                  onChange={e => setNewWorkout({ ...newWorkout, name: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Member Name</label>
                <input
                  className="form-control"
                  placeholder="Enter member name"
                  value={newWorkout.member}
                  onChange={e => setNewWorkout({ ...newWorkout, member: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Trainer Name</label>
                <input
                  className="form-control"
                  placeholder="Enter trainer name"
                  value={newWorkout.trainer}
                  onChange={e => setNewWorkout({ ...newWorkout, trainer: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Duration</label>
                <input
                  className="form-control"
                  placeholder="Example: 30 Days"
                  value={newWorkout.duration}
                  onChange={e => setNewWorkout({ ...newWorkout, duration: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Difficulty Level</label>
                <select
                  className="form-select"
                  value={newWorkout.level}
                  onChange={e => setNewWorkout({ ...newWorkout, level: e.target.value })}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newWorkout.status}
                  onChange={e => setNewWorkout({ ...newWorkout, status: e.target.value })}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Workout' : 'Save Workout'}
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
          placeholder="🔍 Search by workout or member name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Workout</th>
                <th>Member</th>
                <th>Trainer</th>
                <th>Duration</th>
                <th>Level</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredWorkouts.map(workout => (
                <tr key={workout.id}>
                  <td>{workout.id}</td>
                  <td>{workout.name}</td>
                  <td>{workout.member}</td>
                  <td>{workout.trainer}</td>
                  <td>{workout.duration}</td>
                  <td>{workout.level}</td>

                  <td>
                    <span className={`badge ${
                      workout.status === 'Active' ? 'bg-success' : 'bg-danger'
                    }`}>
                      {workout.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editWorkout(workout)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteWorkout(workout.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredWorkouts.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center">
                    No workout plans found.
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

export default WorkoutPlans
