
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useLocation } from 'react-router-dom'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function Attendance() {
  const location = useLocation()
  const [attendance, setAttendance, recordsState] = useDemoRecords('attendance')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(Boolean(location.state?.openForm))
  const [editId, setEditId] = useState(null)

  const [newAttendance, setNewAttendance] = useState({
    member: '',
    date: '',
    inTime: '',
    outTime: '',
    status: 'Present'
  })

  const filteredAttendance = attendance.filter(record =>
    record.member.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setAttendance(attendance.map(record =>
        record.id === editId
          ? { ...record, ...newAttendance }
          : record
      ))
    } else {
      setAttendance([...attendance, {
        ...newAttendance,
        id: Date.now()
      }])
    }

    resetForm()
  }

  function editRecord(record) {
    setNewAttendance({
      member: record.member,
      date: record.date,
      inTime: record.inTime,
      outTime: record.outTime,
      status: record.status
    })

    setEditId(record.id)
    setShowForm(true)
  }

  function deleteRecord(id) {
    if (window.confirm('Are you sure you want to delete this attendance record?')) {
      setAttendance(attendance.filter(record => record.id !== id))
    }
  }

  function resetForm() {
    setNewAttendance({
      member: '',
      date: '',
      inTime: '',
      outTime: '',
      status: 'Present'
    })

    setEditId(null)
    setShowForm(false)
  }

  function checkIn(record) {
    const now = new Date()
    const time = now.toTimeString().slice(0, 5)

    setAttendance(attendance.map(item =>
      item.id === record.id
        ? { ...item, inTime: time, outTime: '', status: 'Checked In' }
        : item
    ))
  }

  function checkOut(record) {
    const now = new Date()
    const time = now.toTimeString().slice(0, 5)

    setAttendance(attendance.map(item =>
      item.id === record.id
        ? { ...item, outTime: time, status: 'Present' }
        : item
    ))
  }

  return (
    <div className="container-fluid p-4">
      <RecordsLoadNotice state={recordsState} />

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Attendance Management</h2>
          <p className="text-secondary">Track gym members' daily attendance.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Attendance
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Attendance' : 'Add Attendance'} subtitle="Record a member visit and keep daily attendance up to date." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Member Name</label>
                <input
                  className="form-control"
                  value={newAttendance.member}
                  onChange={e => setNewAttendance({
                    ...newAttendance,
                    member: e.target.value
                  })}
                  placeholder="Enter member name"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={newAttendance.date}
                  onChange={e => setNewAttendance({
                    ...newAttendance,
                    date: e.target.value
                  })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Check-in Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={newAttendance.inTime}
                  onChange={e => setNewAttendance({
                    ...newAttendance,
                    inTime: e.target.value
                  })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Check-out Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={newAttendance.outTime}
                  onChange={e => setNewAttendance({
                    ...newAttendance,
                    outTime: e.target.value
                  })}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newAttendance.status}
                  onChange={e => setNewAttendance({
                    ...newAttendance,
                    status: e.target.value
                  })}
                >
                  <option>Present</option>
                  <option>Checked In</option>
                  <option>Absent</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Attendance' : 'Save Attendance'}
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
          placeholder="🔍 Search by member name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Member</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendance.map(record => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>{record.member}</td>
                  <td>{record.date}</td>
                  <td>{record.inTime || '-'}</td>
                  <td>{record.outTime || '-'}</td>

                  <td>
                    <span className={`badge ${
                      record.status === 'Present'
                        ? 'bg-success'
                        : record.status === 'Absent'
                        ? 'bg-danger'
                        : 'bg-warning text-dark'
                    }`}>
                      {record.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2 flex-wrap">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editRecord(record)}
                      >
                        Edit
                      </button>

                      {record.status !== 'Checked In' && (
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => checkIn(record)}
                        >
                          Check In
                        </button>
                      )}

                      {record.status === 'Checked In' && (
                        <button
                          className="btn btn-sm btn-info"
                          onClick={() => checkOut(record)}
                        >
                          Check Out
                        </button>
                      )}

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteRecord(record.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAttendance.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    No attendance records found.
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

export default Attendance
