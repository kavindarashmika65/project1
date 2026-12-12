function CourseCard({ course, onDelete }) {
  const courseId = course._id || course.id;

  return (
    <div style={styles.card}>
      <div style={styles.topRow}>
        <h3 style={styles.title}>{course.title}</h3>
        <span style={styles.price}>
          {course.price === 0 ? 'Free' : `$${course.price}`}
        </span>
      </div>

      <p style={styles.description}>{course.description}</p>

      <div style={styles.footer}>
        <span style={styles.instructor}>👨‍🏫 {course.instructor}</span>
        <button
          type="button"
          onClick={() => onDelete(courseId)}
          style={styles.deleteBtn}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '14px',
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  title: {
    margin: 0,
    fontSize: '18px',
    color: '#0f172a',
  },
  price: {
    fontWeight: 'bold',
    color: '#0284c7',
  },
  description: {
    margin: '0 0 12px 0',
    color: '#475569',
    fontSize: '14px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  instructor: {
    fontSize: '13px',
    color: '#334155',
  },
  deleteBtn: {
    backgroundColor: '#ef4444',
    color: '#ffffff',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default CourseCard;