// Seed records used by this project before a live gym data API is connected.
// They are examples for the demo UI, not real member or business records.
const currentMonthDate = day => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}
const currentLocalDate = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
export const demoMembers = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', phone: '9876543210', plan: 'Premium', status: 'Active' },
  { id: 2, name: 'Priya Patil', email: 'priya@gmail.com', phone: '9876543211', plan: 'Standard', status: 'Active' },
  { id: 3, name: 'Amit Verma', email: 'amit@gmail.com', phone: '9876543212', plan: 'Basic', status: 'Inactive' },
]

export const demoTrainers = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@gmail.com', phone: '9876543210', specialization: 'Weight Training', status: 'Active' },
  { id: 2, name: 'Sneha Patil', email: 'sneha@gmail.com', phone: '9876543211', specialization: 'Yoga', status: 'Active' },
  { id: 3, name: 'Rohan Mehta', email: 'rohan@gmail.com', phone: '9876543212', specialization: 'Cardio', status: 'Inactive' },
]

export const demoMembershipPlans = [
  { id: 1, name: 'Basic', duration: '1 Month', price: 1000, description: 'Basic gym access', status: 'Active' },
  { id: 2, name: 'Standard', duration: '3 Months', price: 2500, description: 'Gym access with cardio', status: 'Active' },
  { id: 3, name: 'Premium', duration: '12 Months', price: 8000, description: 'Full gym access and personal training', status: 'Active' },
]

export const demoPayments = [
  { id: 1, member: 'Rahul Sharma', amount: 8000, date: currentMonthDate(1), mode: 'UPI', status: 'Paid' },
  { id: 2, member: 'Priya Patil', amount: 2500, date: currentMonthDate(3), mode: 'Cash', status: 'Pending' },
  { id: 3, member: 'Amit Verma', amount: 1000, date: currentMonthDate(5), mode: 'Card', status: 'Paid' },
]

export const demoAttendance = [
  { id: 1, member: 'Rahul Sharma', date: currentLocalDate(), inTime: '07:00', outTime: '08:30', status: 'Present' },
  { id: 2, member: 'Priya Patil', date: currentLocalDate(), inTime: '08:00', outTime: '09:15', status: 'Present' },
  { id: 3, member: 'Amit Verma', date: currentLocalDate(), inTime: '09:00', outTime: '', status: 'Checked In' },
]
