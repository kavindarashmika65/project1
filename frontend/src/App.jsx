import { useState } from 'react';
import Navbar from './components/Navbar';
import CourseCard from './components/CourseCard';

function App() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: 'React Basics for Beginners',
      description: 'Learn components, props, and useState step by step.',
      instructor: 'Kavinda Rashmika',
      price: 0,
    },
    {
      id: 2,
      title: 'Full-Stack MERN Course',
      description: 'Build REST APIs with Express & MongoDB and connect React.',
      instructor: 'Kavinda Rashmika',
      price: 25,
    },
  ]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [instructor, setInstructor] = useState('');
  const [price, setPrice] = useState('');

  const handleAddCourse = (e) => {
    e.preventDefault();

    if (!title.trim() || !instructor.trim()) {
      alert('Course title සහ instructor නම අනිවාර්යයි!');
      return;
    }

    const newCourse = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim() || 'No description provided.',
      instructor: instructor.trim(),
      price: Number(price) || 0,
    };

    setCourses([newCourse, ...courses]);

    setTitle('');
    setDescription('');
    setInstructor('');
    setPrice('');
  };

  const handleDeleteCourse = (id) => {
    const updatedCourses = courses.filter((course) => course.id !== id);
    setCourses(updatedCourses);
  };

  return (
    <div style={styles.container}>
      <Navbar totalCourses={courses.length} />

      <form onSubmit={handleAddCourse} style={styles.form}>
        <h2 style={styles.formTitle}>➕ Add New Course</h2>

        <input
          type="text"
          placeholder="Course Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Instructor Name *"
          value={instructor}
          onChange={(e) => setInstructor(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Price (USD, 0 for Free)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Course Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.textarea}
        />

        <button type="submit" style={styles.submitBtn}>
          Create Course
        </button>
      </form>

      <h2 style={styles.listHeading}>📚 Available Courses</h2>

      {courses.length === 0 ? (
        <p style={styles.emptyText}>තවම courses නැහැ. ඉහළ form එකෙන් අලුත් course එකක් add කරන්න.</p>
      ) : (
        courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onDelete={handleDeleteCourse}
          />
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '760px',
    margin: '30px auto',
    padding: '0 16px',
    fontFamily: 'Segoe UI, sans-serif',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '20px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    backgroundColor: '#f8fafc',
    marginBottom: '28px',
  },
  formTitle: {
    margin: '0 0 6px 0',
    fontSize: '18px',
  },
  input: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
  },
  textarea: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
    minHeight: '70px',
  },
  submitBtn: {
    padding: '10px 16px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  listHeading: {
    marginBottom: '14px',
    fontSize: '20px',
  },
  emptyText: {
    color: '#64748b',
    fontStyle: 'italic',
  },
};

export default App;