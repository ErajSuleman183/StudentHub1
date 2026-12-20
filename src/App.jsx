
import Login from "./Login";
import { useEffect, useState } from "react";
import "./App.css";

const defaultStudents = [
  {
    id: 1,
    name: "Ayesha Khan",
    email: "ayesha@gmail.com",
    course: "BSCS",
    semester: "5th",
    status: "Active",
  },
  {
    id: 2,
    name: "Ali Raza",
    email: "ali@gmail.com",
    course: "BSIT",
    semester: "4th",
    status: "Active",
  },
  {
    id: 3,
    name: "Sara Ahmed",
    email: "sara@gmail.com",
    course: "BSAI",
    semester: "3rd",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Usman Khan",
    email: "usman@gmail.com",
    course: "BSCS",
    semester: "6th",
    status: "Active",
  },
];

function App() {
const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("studentHubLoggedIn") === "true"
);

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("students");
      return saved ? JSON.parse(saved) : defaultStudents;
    } catch {
      return defaultStudents;
    }
  });

  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState("");
  const [notificationType, setNotificationType] = useState("success");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    semester: "",
    status: "Active",
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const showMessage = (message, type = "success") => {
    setNotificationType(type);
    setNotification(message);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      course: "",
      semester: "",
      status: "Active",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim().toLowerCase();

    if (cleanName.length < 3) {
      showMessage("Name must contain at least 3 characters.", "error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      showMessage("Please enter a valid email address.", "error");
      return;
    }

    const emailExists = students.some(
      (student) =>
        student.email.toLowerCase() === cleanEmail &&
        student.id !== editingId
    );

    if (emailExists) {
      showMessage("This email is already registered.", "error");
      return;
    }

    const updatedFormData = {
      ...formData,
      name: cleanName,
      email: cleanEmail,
    };

    if (editingId !== null) {
      const updatedStudents = students.map((student) =>
        student.id === editingId
          ? { ...updatedFormData, id: editingId }
          : student
      );

      setStudents(updatedStudents);
      showMessage("Student updated successfully!");
    } else {
      const newStudent = {
        ...updatedFormData,
        id: Date.now(),
      };

      setStudents((previous) => [...previous, newStudent]);
      showMessage("Student added successfully!");
    }

    resetForm();
  };

  const editStudent = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
      semester: student.semester,
      status: student.status,
    });

    setEditingId(student.id);
    setShowForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents((previous) =>
        previous.filter((student) => student.id !== id)
      );

      showMessage("Student deleted successfully!");
    }
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveStudents = students.filter(
    (student) => student.status === "Inactive"
  ).length;

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesCourse =
      courseFilter === "All" || student.course === courseFilter;

    const matchesStatus =
      statusFilter === "All" || student.status === statusFilter;

    return matchesSearch && matchesCourse && matchesStatus;
  });

if (!isLoggedIn) {
  return (
    <Login
      onLogin={() => {
        localStorage.setItem("studentHubLoggedIn", "true");
        setIsLoggedIn(true);
      }}
    />
  );
}


  return (

    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <a href="#dashboard" className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>StudentHub</h2>
            <small>MANAGEMENT PORTAL</small>
          </div>
        </a>

        <p className="menu-heading">WORKSPACE</p>

        <nav className="navigation">
          <a href="#dashboard" className="nav-link active">
            <span className="nav-icon">▦</span>
            Dashboard
          </a>

          <button className="nav-link nav-button" onClick={openAddForm}>
            <span className="nav-icon">＋</span>
            Add Student
          </button>

          <a href="#students" className="nav-link">
            <span className="nav-icon">♙</span>
            All Students
          </a>

          <p className="menu-heading secondary-heading">INFORMATION</p>

          <a href="#about" className="nav-link">
            <span className="nav-icon">ⓘ</span>
            About
          </a>

          <a href="#contact" className="nav-link">
            <span className="nav-icon">✉</span>
            Contact
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">✦</div>
          <strong>StudentHub</strong>
          <p>Your academic management space.</p>
          <small>VERSION 2.0</small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content" id="dashboard">

        {notification && (
          <div className={`notification ${notificationType}`}>
            <span className="notification-icon">
              {notificationType === "success" ? "✓" : "!"}
            </span>

            <p>{notification}</p>

            <button
              onClick={() => setNotification("")}
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        )}

        {/* Topbar */}
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h3>Dashboard</h3>
            <p className="topbar-description">
              Welcome back! Here's what's happening with your students.
            </p>
          </div>

          <div className="profile">
            <div className="profile-avatar">ES</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
            <span className="profile-dot"></span>
          </div>
<div className="topbar">
  <div className="admin-profile">
    <span>Admin</span>
  </div>

  <button
    className="logout-button"
    onClick={() => {
      localStorage.removeItem("studentHubLoggedIn");
      setIsLoggedIn(false);
    }}
  >
    Logout
  </button>
</div>

        </header>

        {/* Welcome Banner */}
        <section className="welcome-banner">
          <div className="welcome-content">
            <span className="welcome-label">YOUR ACADEMIC WORKSPACE</span>

            <h1>Welcome to StudentHub!</h1>

            <p>
              Everything you need to manage student records,
              monitor academic activity and stay organized.
            </p>

            <button className="welcome-button" onClick={openAddForm}>
              + Add New Student
              <span>→</span>
            </button>
          </div>

          <div className="welcome-art">
            <div className="art-circle art-circle-one"></div>
            <div className="art-circle art-circle-two"></div>
            <div className="graduation-cap">🎓</div>
            <div className="art-sparkle sparkle-one">✦</div>
            <div className="art-sparkle sparkle-two">✧</div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-container">
          <div className="stat-card purple-card">
            <div className="stat-top">
              <div className="stat-icon">♙</div>
              <span className="stat-tag">OVERVIEW</span>
            </div>
            <p>Total Students</p>
            <h2>{totalStudents}</h2>
            <small>Registered student records</small>
          </div>

          <div className="stat-card green-card">
            <div className="stat-top">
              <div className="stat-icon">✓</div>
              <span className="stat-tag">ACTIVE</span>
            </div>
            <p>Active Students</p>
            <h2>{activeStudents}</h2>
            <small>Currently active students</small>
          </div>

          <div className="stat-card red-card">
            <div className="stat-top">
              <div className="stat-icon">◷</div>
              <span className="stat-tag">INACTIVE</span>
            </div>
            <p>Inactive Students</p>
            <h2>{inactiveStudents}</h2>
            <small>Currently inactive students</small>
          </div>

          <div className="stat-card orange-card">
            <div className="stat-top">
              <div className="stat-icon">▤</div>
              <span className="stat-tag">ACADEMIC</span>
            </div>
            <p>Total Courses</p>
            <h2>{totalCourses}</h2>
            <small>Courses represented</small>
          </div>
        </section>

        {/* Add/Edit Form */}
        {showForm && (
          <section className="student-form-section">
            <div className="section-header">
              <div>
                <span className="section-kicker">STUDENT INFORMATION</span>
                <h2>
                  {editingId !== null ? "Edit Student" : "Add New Student"}
                </h2>
                <p>Fill in the details to manage a student record.</p>
              </div>

              <button className="cancel-button" onClick={resetForm}>
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter student name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Course</label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Course</option>
                    <option value="BSCS">BS Computer Science</option>
                    <option value="BSIT">BS Information Technology</option>
                    <option value="BSAI">BS Artificial Intelligence</option>
                    <option value="BSSE">BS Software Engineering</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Semester</label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Semester</option>
                    <option value="1st">1st Semester</option>
                    <option value="2nd">2nd Semester</option>
                    <option value="3rd">3rd Semester</option>
                    <option value="4th">4th Semester</option>
                    <option value="5th">5th Semester</option>
                    <option value="6th">6th Semester</option>
                    <option value="7th">7th Semester</option>
                    <option value="8th">8th Semester</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Student Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="add-button">
                  {editingId !== null ? "✓ Update Student" : "+ Save Student"}
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={resetForm}
                >
                  Reset / Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Student Records */}
        <section className="student-section" id="students">
          <div className="section-header">
            <div>
              <span className="section-kicker">RECORD MANAGEMENT</span>
              <h2>Student Records</h2>
              <p>View, search and manage all registered students.</p>
            </div>

            <button className="add-button" onClick={openAddForm}>
              + Add Student
            </button>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by student name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-container">
            <div className="filter-group">
              <label>COURSE</label>
              <select
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
              >
                <option value="All">All Courses</option>
                <option value="BSCS">BSCS</option>
                <option value="BSIT">BSIT</option>
                <option value="BSAI">BSAI</option>
                <option value="BSSE">BSSE</option>
              </select>
            </div>

            <div className="filter-group">
              <label>STUDENT STATUS</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <button
              className="reset-filter-button"
              onClick={() => {
                setSearch("");
                setCourseFilter("All");
                setStatusFilter("All");
              }}
            >
              ↻ Reset Filters
            </button>
          </div>

          <p className="record-count">
            Showing <strong>{filteredStudents.length}</strong> of{" "}
            <strong>{students.length}</strong> students
          </p>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL ADDRESS</th>
                  <th>COURSE</th>
                  <th>SEMESTER</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="student-cell">
                          <div className="student-avatar">
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          <strong>{student.name}</strong>
                        </div>
                      </td>

                      <td>{student.email}</td>
                      <td>
                        <span className="course-badge">{student.course}</span>
                      </td>
                      <td>{student.semester}</td>

                      <td>
                        <span
                          className={
                            student.status === "Active"
                              ? "status active-status"
                              : "status inactive-status"
                          }
                        >
                          <span className="status-dot"></span>
                          {student.status}
                        </span>
                      </td>

                      <td className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => editStudent(student)}
                        >
                          ✎ Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => deleteStudent(student.id)}
                        >
                          × Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-data">
                      <div className="empty-icon">⌕</div>
                      <strong>No students found</strong>
                      <p>
                        {search ||
                        courseFilter !== "All" ||
                        statusFilter !== "All"
                          ? "Try changing your search or filters."
                          : "Click Add Student to create your first record."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* About Section */}
        <section className="info-section" id="about">
          <div className="info-heading">
            <span className="section-kicker">WHO WE ARE</span>
            <h2>About StudentHub</h2>
            <p>Simple, organized and efficient student record management.</p>
          </div>

          <div className="about-content">
            <div className="about-icon">🎓</div>
            <h3>Welcome to StudentHub</h3>

            <p>
              StudentHub is a web-based Student Management System designed
              to make student record management simple, organized and
              efficient.
            </p>

            <p>
              It allows administrators to register students, update
              information, delete records and search student details easily.
            </p>

            <h3>Our Main Features</h3>
            <ul>
              <li>Student Registration</li>
              <li>Student Record Management</li>
              <li>Search and Advanced Filters</li>
              <li>Active and Inactive Student Tracking</li>
              <li>Automatic Dashboard Statistics</li>
              <li>Browser-Based Data Storage</li>
            </ul>

            <h3>Technologies Used</h3>
            <div className="technology-list">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Vite</span>
              <span>LocalStorage</span>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="info-section" id="contact">
          <div className="info-heading">
            <span className="section-kicker">GET IN TOUCH</span>
            <h2>Contact Us</h2>
            <p>Have questions about the StudentHub project?</p>
          </div>

          <div className="contact-content">
            <div className="contact-icon">✉</div>
            <h3>Get in Touch</h3>

            <p>
              StudentHub is developed as a Web Technology academic project.
            </p>

            <div className="contact-detail">
              <strong>Project Name</strong>
              <span>StudentHub – Student Management System</span>
            </div>

            <div className="contact-detail">
              <strong>Project Category</strong>
              <span>Web Technology</span>
            </div>

            <div className="contact-detail">
              <strong>Technology</strong>
              <span>React.js, HTML, CSS and JavaScript</span>
            </div>

            <div className="contact-detail">
              <strong>Support</strong>
              <span>
                Contact your project team or course instructor for assistance.
              </span>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-brand">
            <span className="footer-logo">S</span>
            <strong>StudentHub</strong>
          </div>
          <p>© 2026 StudentHub. All Rights Reserved.</p>
          <span>Designed for better student management.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
