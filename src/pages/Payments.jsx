
import { useState } from 'react'
import ManagementFormModal from '../components/ManagementFormModal'
import ManagementFormHeader from '../components/ManagementFormHeader'
import { useLocation } from 'react-router-dom'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

function PencilIcon() {
  return <svg className="payment-action-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 5 4 4M4 20l4.2-.9L19 8.3a2.1 2.1 0 0 0-3-3L5.2 16.1 4 20Z" /></svg>
}

function TrashIcon() {
  return <svg className="payment-action-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" /></svg>
}

function Payments() {
  const location = useLocation()
  const [payments, setPayments, recordsState] = useDemoRecords('payments')

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(Boolean(location.state?.openForm))
  const [editId, setEditId] = useState(null)

  const [newPayment, setNewPayment] = useState({
    member: '',
    amount: '',
    date: '',
    mode: 'UPI',
    status: 'Paid'
  })

  const filteredPayments = payments.filter(payment =>
    payment.member.toLowerCase().includes(search.toLowerCase())
  )

  const totalPaid = payments
    .filter(payment => payment.status === 'Paid')
    .reduce((total, payment) => total + Number(payment.amount), 0)

  const totalPending = payments
    .filter(payment => payment.status === 'Pending')
    .reduce((total, payment) => total + Number(payment.amount), 0)

  function handleSubmit(e) {
    e.preventDefault()

    if (editId !== null) {
      setPayments(payments.map(payment =>
        payment.id === editId
          ? { ...payment, ...newPayment, amount: Number(newPayment.amount) }
          : payment
      ))
    } else {
      setPayments([...payments, {
        ...newPayment,
        id: Date.now(),
        amount: Number(newPayment.amount)
      }])
    }

    resetForm()
  }

  function editPayment(payment) {
    setNewPayment({
      member: payment.member,
      amount: payment.amount,
      date: payment.date,
      mode: payment.mode,
      status: payment.status
    })

    setEditId(payment.id)
    setShowForm(true)
  }

  function deletePayment(id) {
    if (window.confirm('Are you sure you want to delete this payment?')) {
      setPayments(payments.filter(payment => payment.id !== id))
    }
  }

  function resetForm() {
    setNewPayment({
      member: '',
      amount: '',
      date: '',
      mode: 'UPI',
      status: 'Paid'
    })

    setEditId(null)
    setShowForm(false)
  }

  return (
    <div className="container-fluid p-4">
      <RecordsLoadNotice state={recordsState} />

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Payments Management</h2>
          <p className="text-secondary">Track gym membership payments.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Payment
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-3">
            <p className="text-secondary mb-1">Total Paid</p>
            <h3 className="text-success fw-bold">
              ₹{totalPaid.toLocaleString('en-IN')}
            </h3>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-3">
            <p className="text-secondary mb-1">Total Pending</p>
            <h3 className="text-danger fw-bold">
              ₹{totalPending.toLocaleString('en-IN')}
            </h3>
          </div>
        </div>
      </div>

      {showForm && (
        <ManagementFormModal onClose={resetForm}>
        <div className="card border-0 shadow-sm p-4 mb-4">
          <ManagementFormHeader title={editId !== null ? 'Edit Payment' : 'Add New Payment'} subtitle="Record a member payment and keep transaction details organized." />

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Member Name</label>
                <input
                  className="form-control"
                  value={newPayment.member}
                  onChange={e => setNewPayment({
                    ...newPayment,
                    member: e.target.value
                  })}
                  placeholder="Enter member name"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Amount (₹)</label>
                <input
                  className="form-control"
                  type="number"
                  min="1"
                  value={newPayment.amount}
                  onChange={e => setNewPayment({
                    ...newPayment,
                    amount: e.target.value
                  })}
                  placeholder="Enter amount"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Payment Date</label>
                <input
                  className="form-control"
                  type="date"
                  value={newPayment.date}
                  onChange={e => setNewPayment({
                    ...newPayment,
                    date: e.target.value
                  })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Payment Mode</label>
                <select
                  className="form-select"
                  value={newPayment.mode}
                  onChange={e => setNewPayment({
                    ...newPayment,
                    mode: e.target.value
                  })}
                >
                  <option>UPI</option>
                  <option>Cash</option>
                  <option>Card</option>
                  <option>Net Banking</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Payment Status</label>
                <select
                  className="form-select"
                  value={newPayment.status}
                  onChange={e => setNewPayment({
                    ...newPayment,
                    status: e.target.value
                  })}
                >
                  <option>Paid</option>
                  <option>Pending</option>
                </select>
              </div>

            </div>

            <button className="btn btn-success mt-3" type="submit">
              {editId !== null ? 'Update Payment' : 'Save Payment'}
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
          placeholder="🔍 Search payments by member name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Member</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Mode</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.map(payment => (
                <tr key={payment.id}>
                  <td>{payment.id}</td>
                  <td>{payment.member}</td>
                  <td>₹{Number(payment.amount).toLocaleString('en-IN')}</td>
                  <td>{payment.date}</td>
                  <td>{payment.mode}</td>

                  <td>
                    <span className={`badge ${
                      payment.status === 'Paid' ? 'bg-success' : 'bg-warning text-dark'
                    }`}>
                      {payment.status}
                    </span>
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning payment-action payment-action-edit"
                        onClick={() => editPayment(payment)}
                      >
                        <PencilIcon /> <span>Edit</span>
                      </button>

                      <button
                        className="btn btn-sm btn-danger payment-action payment-action-delete"
                        onClick={() => deletePayment(payment.id)}
                      >
                        <TrashIcon /> <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    No payments found.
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

export default Payments
