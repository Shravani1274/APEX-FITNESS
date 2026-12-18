
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function Events() {
  const [events, setEvents, recordsState] = useDemoRecords('events')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)

  const [newEvent, setNewEvent] = useState({
    name: '',
    date: '',
    time: '',
    location: '',
    participants: '',
    status: 'Upcoming'
  })

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setEvents(events.map(event =>
        event.id === editId
          ? { ...event, ...newEvent, participants: Number(newEvent.participants) }
          : event
      ))
    } else {
      setEvents([...events, {
        ...newEvent,
        id: Date.now(),
        participants: Number(newEvent.participants)
      }])
    }

    resetForm()
  }

  function editEvent(event) {
    setNewEvent({
      name: event.name,
      date: event.date,
      time: event.time,
      location: event.location,
      participants: event.participants,
      status: event.status
    })

    setEditId(event.id)
    setShowForm(true)
  }

  function deleteEvent(id) {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(event => event.id !== id))
    }
  }

  function resetForm() {
    setNewEvent({
      name: '',
      date: '',
      time: '',
      location: '',
      participants: '',
      status: 'Upcoming'
    })

    setEditId(null)
    setShowForm(false)
  }

  return (
    <div className="container-fluid p-4">
      <RecordsLoadNotice state={recordsState} />

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Events Management</h2>
          <p className="text-secondary">Manage gym events and activities.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Event
        </button>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Event' : 'Add New Event'} subtitle="Add a club event and keep its details in one place." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Event Name</label>
                <input
                  className="form-control"
                  placeholder="Enter event name"
                  value={newEvent.name}
                  onChange={e => setNewEvent({ ...newEvent, name: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Event Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={newEvent.date}
                  onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Event Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={newEvent.time}
                  onChange={e => setNewEvent({ ...newEvent, time: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Location</label>
                <input
                  className="form-control"
                  placeholder="Enter location"
                  value={newEvent.location}
                  onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Participants</label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  placeholder="Enter participants"
                  value={newEvent.participants}
                  onChange={e => setNewEvent({ ...newEvent, participants: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newEvent.status}
                  onChange={e => setNewEvent({ ...newEvent, status: e.target.value })}
                >
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Event' : 'Save Event'}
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
          placeholder="🔍 Search events by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Event Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Location</th>
                <th>Participants</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map(event => (
                <tr key={event.id}>
                  <td>{event.id}</td>
                  <td>{event.name}</td>
                  <td>{event.date}</td>
                  <td>{event.time}</td>
                  <td>{event.location}</td>
                  <td>{event.participants}</td>

                  <td>
                    <span className={`badge ${
                      event.status === 'Completed'
                        ? 'bg-success'
                        : event.status === 'Cancelled'
                        ? 'bg-danger'
                        : event.status === 'Ongoing'
                        ? 'bg-primary'
                        : 'bg-warning text-dark'
                    }`}>
                      {event.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editEvent(event)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteEvent(event.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center">
                    No events found.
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

export default Events
