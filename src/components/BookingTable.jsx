import '../styles/BookingTable.css'

function BookingTable({ bookings, onDelete }) {
  if (bookings.length === 0) {
    return (
      <div className="empty-state">
        <span>📭</span>
        <p>No bookings found.</p>
      </div>
    )
  }

  function formatDate(dateStr) {
    if (!dateStr) return ''
    const [y, m, d] = dateStr.split('-')
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    return `${d} ${months[parseInt(m, 10) - 1]} ${y}`
  }

  return (
    <div className="table-wrapper">
      <table className="bookings-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Parent Name</th>
            <th>Phone</th>
            <th>Child Name</th>
            <th>Age</th>
            <th>Visit Date</th>
            <th>Time Slot</th>
            <th>Booked At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b, index) => (
            <tr key={b.id}>
              <td className="row-num">{index + 1}</td>
              <td className="parent-name">{b.parentName}</td>
              <td>{b.phone}</td>
              <td>{b.childName}</td>
              <td>{b.childAge}</td>
              <td>{formatDate(b.visitDate)}</td>
              <td>
                <span className="slot-badge">{b.timeSlot}</span>
              </td>
              <td className="booked-at">{b.bookedAt}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => onDelete(b.id)}
                  title="Delete booking"
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BookingTable
