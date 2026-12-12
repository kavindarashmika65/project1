function Navbar({ totalCourses }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>🎓 LMS Academy</div>
      <div style={styles.badge}>Courses: {totalCourses}</div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 24px',
    backgroundColor: '#1e293b',
    color: '#ffffff',
    borderRadius: '8px',
    marginBottom: '24px',
  },
  brand: {
    fontSize: '20px',
    fontWeight: 'bold',
  },
  badge: {
    backgroundColor: '#334155',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
  },
};

export default Navbar;