import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PlayCircle, PlusCircle } from "lucide-react";
import Select from "react-select";
import "./Courses.css";
import person from "../images/man.png";
import { BASE_URL } from "../Config";

const technologyOptions = [
  { value: "React", label: "React" },
  { value: "Node JS", label: "Node JS" },
  { value: "Java", label: "Java" },
  { value: "Python", label: "Python" },
  { value: "MongoDB", label: "MongoDB" },
  { value: "SQL", label: "SQL" },
  { value: "Angular", label: "Angular" },
  { value: "Docker", label: "Docker" },
  { value: "AWS", label: "AWS" },
];

const CourseCard = ({ course, onJoin }) => (
  <article
    className="course-card"
    tabIndex={0}
    aria-label={`Course: ${course.name || course.title}`}
  >
    <div className="course-video-wrapper">
      <iframe
        src={course.demoVideo}
        title={`Demo video for ${course.name || course.title}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        className="course-video"
      />
      <div className="video-overlay">
        <PlayCircle className="play-icon" />
        <span className="video-text">Watch Demo</span>
      </div>
    </div>

    <div className="course-card-content">
      <h3 className="course-title">{course.name || course.title}</h3>
      <p className="course-description">{course.description}</p>

      {course.technologies && course.technologies.length > 0 && (
        <div className="technologies-list">
          <strong>Technologies: </strong>
          {course.technologies.join(", ")}
        </div>
      )}

      <ul className="course-info-list">
        <li>
          <strong>Duration:</strong> {course.duration}
        </li>
        <li>
          <strong>Mode:</strong> {course.mode}
        </li>
        <li>
          <strong>Fees:</strong> ₹{Number(course.fees).toLocaleString()}
        </li>
      </ul>

      <div className="course-actions">
        <button
          type="button"
          className="course-enquire-btn"
          onClick={() => alert("Enquiry feature coming soon!")}
          aria-label={`Enquire about ${course.name || course.title}`}
        >
          Enquire Now
        </button>

        <button
          type="button"
          className="course-join-btn"
          onClick={() => onJoin(course)}
          aria-label={`Join ${course.name || course.title}`}
        >
          Join Now
        </button>
      </div>
    </div>
  </article>
);

const JoinModal = ({ open, onClose, course, onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (!open) {
      setForm({ name: "", email: "", phone: "" });
    }
  }, [open]);

  if (!open) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div
      className="join-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="joinModalTitle"
      tabIndex={-1}
      onClick={onClose}
    >
      <div className="join-modal" onClick={(e) => e.stopPropagation()}>
        <button
          className="join-modal-close"
          onClick={onClose}
          aria-label="Close Join Modal"
        >
          &times;
        </button>
        <h2 id="joinModalTitle" className="join-modal-title">
          Join {course?.name || course?.title || "Course"}
        </h2>
        <form onSubmit={handleSubmit} className="join-form" noValidate>
          <label className="join-label">
            Name <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label className="join-label">
            Email{" "}
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="join-label">
            Phone{" "}
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
              pattern="^\+?\d{7,15}$"
              title="Enter a valid phone number"
            />
          </label>
          <button type="submit" className="course-join-btn full-width">
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

const AddCourseModal = ({ open, onClose, onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    technologies: [],
    duration: "",
    mode: "",
    fees: "",
    demoVideo: "",
  });

  useEffect(() => {
    if (open) {
      setForm({
        name: "",
        description: "",
        technologies: [],
        duration: "",
        mode: "",
        fees: "",
        demoVideo: "",
      });
    }
  }, [open]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleTechnologiesChange = selectedOptions => {
    setForm(prev => ({
      ...prev,
      technologies: selectedOptions ? selectedOptions.map(o => o.value) : [],
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.duration.trim() ||
      !form.mode.trim() ||
      !form.fees.trim() ||
      !form.demoVideo.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const payload = {
      name: form.name,
      description: form.description,
      technologies: form.technologies,
      duration: form.duration,
      mode: form.mode,
      fees: parseFloat(form.fees.replace(/[^0-9.]/g, "")) || 0,
      demoVideo: form.demoVideo,
    };

    try {
      const res = await fetch(`${BASE_URL}/api/course`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const savedCourse = await res.json();
        onAdd(savedCourse);
        onClose();
        alert("Course added successfully!");
      } else {
        alert("Failed to add course");
      }
    } catch (error) {
      console.error("Error adding course:", error);
      alert("Error adding course");
    }
  };

  const onDialogClick = e => e.stopPropagation();

  return (
    <div className="join-modal-backdrop" onClick={onClose} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="addCourseModalTitle">
      <div className="join-modal" onClick={onDialogClick}>
        <button className="join-modal-close" onClick={onClose} aria-label="Close Add Course Modal">
          &times;
        </button>
        <h2 id="addCourseModalTitle" className="join-modal-title">Add New Course</h2>
        <form onSubmit={handleSubmit} className="join-form" noValidate>
          <label className="join-label">
            Title
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Course title"
            />
          </label>
          <label className="join-label">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              placeholder="Brief description"
              rows={3}
            />
          </label>
          <label className="join-label">
            Technologies (select multiple)
            <Select
              isMulti
              options={technologyOptions}
              onChange={handleTechnologiesChange}
              value={technologyOptions.filter(opt => form.technologies.includes(opt.value))}
              classNamePrefix="react-select"
              placeholder="Select or search technologies..."
              closeMenuOnSelect={false}
            />
          </label>
          <label className="join-label">
            Duration
            <input
              type="text"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              required
              placeholder="e.g., 3 Months"
            />
          </label>
          <label className="join-label">
            Mode
            <input
              type="text"
              name="mode"
              value={form.mode}
              onChange={handleChange}
              required
              placeholder="Online / Offline"
            />
          </label>
          <label className="join-label">
            Fees
            <input
              type="text"
              name="fees"
              value={form.fees}
              onChange={handleChange}
              required
              placeholder="e.g., 25000"
            />
          </label>
          <label className="join-label">
            Demo Video URL
            <input
              type="url"
              name="demoVideo"
              value={form.demoVideo}
              onChange={handleChange}
              required
              placeholder="https://"
            />
          </label>

          <button type="submit" className="course-join-btn full-width">Add Course</button>
        </form>
      </div>
    </div>
  );
};

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [joinCourse, setJoinCourse] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourses();
   
      
  }, []);

  async function fetchCourses() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${BASE_URL}/api/course`);
      if (!res.ok) throw new Error("Failed to fetch courses");
      const data = await res.json();
      setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setCourses([]);
    }finally {
      setLoading(false);
    }
  }

  const openAddModal = () => setAddModalOpen(true);
  const closeAddModal = () => setAddModalOpen(false);

  const handleAddCourse = (newCourse) => {
    setCourses((prev) => [...prev, newCourse]);
  };

  const openJoinModal = (course) => setJoinCourse(course);
  const closeJoinModal = () => setJoinCourse(null);

  const handleJoinSubmit = (userData) => {
    navigate("/payment", { state: { course: joinCourse, user: userData } });
  };

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p className="error-message" style={{ color: "red" }}>Error: {error}</p>;
  if (courses.length === 0) return <p>No courses available at the moment.</p>;

  return (
    <>
      <h1 className="courses-header">Our Courses</h1>
      <div className="courses-grid" role="list">
        {courses.map((course) => (
          <CourseCard key={course.id || course._id} course={course} onJoin={openJoinModal} />
        ))}

        <button className="add-course-card" onClick={openAddModal} aria-label="Add a new course">
          <PlusCircle className="add-icon" />
          <span>Add Course</span>
        </button>
      </div>

      <AddCourseModal open={addModalOpen} onClose={closeAddModal} onAdd={handleAddCourse} />

      <JoinModal open={!!joinCourse} onClose={closeJoinModal} course={joinCourse} onSubmit={handleJoinSubmit} />
    </>
  );
};

export default CourseList;


// {
//     id: 19,
//     title: "Game Development with Unity",
//     description: "Create 2D/3D games using Unity engine and C# scripting.",
//     duration: "5 Months",
//     mode: "Offline",
//     fees: "₹38,000",
//     demoVideo: "https://www.youtube.com/embed/gB1F9G0JXOo",
//     technologies: ["Unity", "C#"],
//   },
//   {
//     id: 20,
//     title: "SQL and Database Management",
//     description: "Learn MySQL, PostgreSQL, and database design best practices.",
//     duration: "2 Months",
//     mode: "Online",
//     fees: "₹18,000",
//     demoVideo: "https://www.youtube.com/embed/HXV3zeQKqGY",
//     technologies: ["MySQL", "PostgreSQL"],
//   },
//   {
//     id: 1,
//     title: "Full Stack Web Development",
//     description:
//       "Learn HTML, CSS, JavaScript, React, Node.js, Express & MongoDB with real projects.",
//     duration: "6 Months",
//     mode: "Online",
//     fees: "₹35,000",
//     demoVideo: "https://www.youtube.com/embed/Ke90Tje7VS0",
//   },
//   {
//     id: 2,
//     title: "Data Science & AI",
//     description:
//       "Hands-on training with Python, Machine Learning, Deep Learning, and real-time projects.",
//     duration: "8 Months",
//     mode: "Offline",
//     fees: "₹45,000",
//     demoVideo: "https://www.youtube.com/embed/tPYj3fFJGjk",
//   },
//   {
//     id: 3,
//     title: "Mobile App Development",
//     description:
//       "Build Android & iOS apps using Flutter and React Native with backend integration.",
//     duration: "5 Months",
//     mode: "Online",
//     fees: "₹30,000",
//     demoVideo: "https://www.youtube.com/embed/fq4N0hgOWzU",
//   },
//   {
//     id: 4,
//     title: "Cybersecurity Fundamentals",
//     description:
//       "Understand network security, ethical hacking, and threat prevention techniques.",
//     duration: "4 Months",
//     mode: "Offline",
//     fees: "₹28,000",
//     demoVideo: "https://www.youtube.com/embed/inWWhr5tnEA",
//   },
//   {
//     id: 5,
//     title: "DevOps and Cloud Computing",
//     description:
//       "Master CI/CD pipelines, Docker, Kubernetes, and AWS services.",
//     duration: "6 Months",
//     mode: "Online",
//     fees: "₹38,000",
//     demoVideo: "https://www.youtube.com/embed/scEDHsr3APg",
//   },
//   {
//     id: 6,
//     title: "UI/UX Design Mastery",
//     description:
//       "Learn Figma, Adobe XD, user research, and interface prototyping.",
//     duration: "3 Months",
//     mode: "Online",
//     fees: "₹25,000",
//     demoVideo: "https://www.youtube.com/embed/3Q0I9l-Mn6w",
//   },
//   {
//     id: 7,
//     title: "Artificial Intelligence with Python",
//     description:
//       "Dive deep into AI development using Python, NumPy, Pandas, and TensorFlow.",
//     duration: "6 Months",
//     mode: "Offline",
//     fees: "₹40,000",
//     demoVideo: "https://www.youtube.com/embed/aircAruvnKk",
//   },
//   {
//     id: 8,
//     title: "Digital Marketing Pro",
//     description:
//       "SEO, SEM, social media marketing, content strategy and analytics.",
//     duration: "4 Months",
//     mode: "Online",
//     fees: "₹20,000",
//     demoVideo: "https://www.youtube.com/embed/mq9pP4sWc54",
//   },
//   {
//     id: 9,
//     title: "Blockchain Development",
//     description:
//       "Understand blockchain architecture, smart contracts, and build DApps.",
//     duration: "5 Months",
//     mode: "Offline",
//     fees: "₹42,000",
//     demoVideo: "https://www.youtube.com/embed/SSo_EIwHSd4",
//   },
//   {
//     id: 10,
//     title: "Big Data Analytics",
//     description:
//       "Explore Hadoop, Spark, and real-time data processing techniques.",
//     duration: "7 Months",
//     mode: "Online",
//     fees: "₹50,000",
//     demoVideo: "https://www.youtube.com/embed/2-BSzc2QG_8",
//   },
//   {
//     id: 11,
//     title: "Java Enterprise Development",
//     description:
//       "Learn core Java, Spring Boot, Hibernate, and RESTful web services.",
//     duration: "6 Months",
//     mode: "Offline",
//     fees: "₹36,000",
//     demoVideo: "https://www.youtube.com/embed/eIrMbAQSU34",
//   },
//   {
//     id: 12,
//     title: "Python Programming Essentials",
//     description:
//       "Learn from scratch: syntax, OOPs, file handling, and libraries.",
//     duration: "2 Months",
//     mode: "Online",
//     fees: "₹15,000",
//     demoVideo: "https://www.youtube.com/embed/rfscVS0vtbw",
//   },
//   {
//     id: 13,
//     title: "React JS Advanced",
//     description:
//       "Dive into advanced hooks, performance optimization, and testing.",
//     duration: "3 Months",
//     mode: "Online",
//     fees: "₹22,000",
//     demoVideo: "https://www.youtube.com/embed/9D1x7-2FmTA",
//   },
//   {
//     id: 14,
//     title: "Angular Development",
//     description:
//       "Master Angular CLI, services, routing, and RxJS techniques.",
//     duration: "4 Months",
//     mode: "Offline",
//     fees: "₹30,000",
//     demoVideo: "https://www.youtube.com/embed/htPYk6QxacQ",
//   },
//   {
//     id: 15,
//     title: "C# and .NET Core",
//     description:
//       "Learn object-oriented programming and create APIs using .NET Core.",
//     duration: "4 Months",
//     mode: "Online",
//     fees: "₹28,000",
//     demoVideo: "https://www.youtube.com/embed/1ANyTi9jO8I",
//   },
//   {
//     id: 16,
//     title: "Ethical Hacking & Pen Testing",
//     description:
//       "Learn penetration testing, Wireshark, Kali Linux, and Metasploit.",
//     duration: "5 Months",
//     mode: "Offline",
//     fees: "₹32,000",
//     demoVideo: "https://www.youtube.com/embed/3Kq1MIfTWCE",
//   },
//   {
//     id: 17,
//     title: "Cloud Architecture with Azure",
//     description:
//       "Hands-on with Azure services, architecture, DevOps tools and security.",
//     duration: "6 Months",
//     mode: "Online",
//     fees: "₹40,000",
//     demoVideo: "https://www.youtube.com/embed/Pl6WmpIwtOQ",
//   },
//   {
//     id: 18,
//     title: "Kotlin for Android Development",
//     description:
//       "Build modern Android apps using Kotlin, Jetpack, and Android Studio.",
//     duration: "3 Months",
//     mode: "Online",
//     fees: "₹26,000",
//     demoVideo: "https://www.youtube.com/embed/F9UC9DY-vIU",
//   },
//   {
//     id: 19,
//     title: "Game Development with Unity",
//     description: "Create 2D/3D games using Unity engine and C# scripting.",
//     duration: "5 Months",
//     mode: "Offline",
//     fees: "₹38,000",
//     demoVideo: "https://www.youtube.com/embed/gB1F9G0JXOo",
//   },