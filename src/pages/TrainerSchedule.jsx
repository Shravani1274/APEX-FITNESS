
import { useState } from 'react'
import ManagementFormHeader from '../components/ManagementFormHeader'
import ManagementFormModal from '../components/ManagementFormModal'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function TrainerSchedule() {
  const [schedules, setSchedules, recordsState] = useDemoRecords('trainer-schedule')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [newSchedule, setNewSchedule] = useState({
    trainer: '',
    day: 'Monday',
    startTime: '',
    endTime: '',
    specialization: '',
    status: 'Scheduled'
  })

  const filteredSchedules = schedules.filter(schedule =>
    schedule.trainer.toLowerCase().includes(search.toLowerCase()) ||
    schedule.day.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setSchedules(schedules.map(schedule =>
        schedule.id === editId
          ? { ...schedule, ...newSchedule }
          : schedule
      ))
    } else {
      setSchedules([...schedules, {
        ...newSchedule,
        id: Date.now()
      }])
    }

    resetForm()
  }

  function editSchedule(schedule) {
    setNewSchedule({
      trainer: schedule.trainer,
      day: schedule.day,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      specialization: schedule.specialization,
      status: schedule.status
    })

    setEditId(schedule.id)
    setShowForm(true)
  }

  function deleteSchedule(id) {
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      setSchedules(schedules.filter(schedule => schedule.id !== id))
    }
  }

  function resetForm() {
    setNewSchedule({
      trainer: '',
      day: 'Monday',
      startTime: '',
      endTime: '',
      specialization: '',
      status: 'Scheduled'
    })

    setEditId(null)
    setShowForm(false)
  }

  const scheduleForm = showForm && (
    <div className="card border-0 shadow-sm p-4 mb-4 schedule-form-card">
      <ManagementFormHeader title={editId !== null ? 'Edit Trainer Schedule' : 'Add New Schedule'} subtitle="Add a training session to your trainer schedule." />
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Trainer Name</label>
            <input className="form-control" placeholder="Enter trainer name" value={newSchedule.trainer} onChange={e => setNewSchedule({ ...newSchedule, trainer: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Working Day</label>
            <select className="form-select" value={newSchedule.day} onChange={e => setNewSchedule({ ...newSchedule, day: e.target.value })}>
              <option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Specialization</label>
            <select className="form-select" value={newSchedule.specialization} onChange={e => setNewSchedule({ ...newSchedule, specialization: e.target.value })} required>
              <option value="">Select Specialization</option><option>Weight Training</option><option>Yoga</option><option>Cardio</option><option>CrossFit</option><option>Zumba</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Start Time</label>
            <input type="time" className="form-control" value={newSchedule.startTime} onChange={e => setNewSchedule({ ...newSchedule, startTime: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">End Time</label>
            <input type="time" className="form-control" value={newSchedule.endTime} onChange={e => setNewSchedule({ ...newSchedule, endTime: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Status</label>
            <select className="form-select" value={newSchedule.status} onChange={e => setNewSchedule({ ...newSchedule, status: e.target.value })}>
              <option>Scheduled</option><option>Completed</option><option>Cancelled</option>
            </select>
          </div>
        </div>
        <button className="btn btn-success mt-3" type="submit">{editId !== null ? 'Update Schedule' : 'Save Schedule'}</button>
        <button className="btn btn-secondary mt-3 ms-2" type="button" onClick={resetForm}>Cancel</button>
      </form>
    </div>
  )

  return (
    <div className="container-fluid p-4">
      <RecordsLoadNotice state={recordsState} />

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Trainer Schedule</h2>
          <p className="text-secondary">Manage trainer working days and timings.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Schedule
        </button>
      </div>

      {showForm && <ManagementFormModal onClose={resetForm}>{scheduleForm}</ManagementFormModal>}

      <div className="card border-0 shadow-sm p-3">

        <input
          className="form-control mb-3"
          placeholder="🔍 Search by trainer name or day..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Trainer</th>
                <th>Day</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Specialization</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredSchedules.map(schedule => (
                <tr key={schedule.id}>
                  <td>{schedule.id}</td>
                  <td>{schedule.trainer}</td>
                  <td>{schedule.day}</td>
                  <td>{schedule.startTime}</td>
                  <td>{schedule.endTime}</td>
                  <td>{schedule.specialization}</td>

                  <td>
                    <span className={`badge ${
                      schedule.status === 'Completed'
                        ? 'bg-success'
                        : schedule.status === 'Cancelled'
                        ? 'bg-danger'
                        : 'bg-primary'
                    }`}>
                      {schedule.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editSchedule(schedule)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteSchedule(schedule.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSchedules.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center">
                    No schedules found.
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

export default TrainerSchedule
