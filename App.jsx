import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [courses, setCourses] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [page, setPage] = useState("user");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("")

  // Signup state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Course details
  const [whyStudy, setWhyStudy] = useState("");
  const [scope, setScope] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [supportOpen, setSupportOpen] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const API = "http://localhost:5000";

  // Fetch courses
  const getCourses = async () => {
    const res = await axios.get(`${API}/courses`);
    setCourses(res.data);
  };

  useEffect(() => {
    const fetchCourses = async () => {
      await getCourses();
    };
    fetchCourses();
  }, []);

  // Delete
  const deleteCourse = async () => {
    if (!selectedId) return alert("Select a course first");
    await axios.delete(`${API}/courses/${selectedId}`);
    setSelectedId(null);
    getCourses();
  };

  // Enroll
  const enrollCourse = async () => {
    if (!selectedId) return alert("Select a course first");
    await axios.put(`${API}/courses/${selectedId}/enroll`);
    alert("Enrolled successfully!");
    getCourses();
  };

  // Handle Signup
  const handleSignup = async () => {
    if (!name || !email || !password) return alert("Please fill all fields");
    try {
      await axios.post(`${API}/signup`, { name, email, password });
      await enrollCourse();
      setName("");
      setEmail("");
      setPassword("");
      setPage("user");
    } catch (error) {
      alert("Signup failed: " + (error.response?.data?.message || error.message));
    }
  };

  const handleLogin = () => {
    if (!email || !password) return alert("Please enter email and password");
    alert("Login submitted. Redirecting to course list.");
    setName("");
    setEmail("");
    setPassword("");
    setPage("user");
  };

  const handleContactSend = () => {
    if (!contactName || !contactEmail || !contactMessage) return alert("Please complete all fields before sending.");
    alert("Your query has been sent. Our support team will contact you soon.");
    setContactName("");
    setContactEmail("");
    setContactMessage("");
    setPage("user");
  };

  // Add (Admin)
  const addCourse = async () => {
    await axios.post(`${API}/courses`, { title, description, duration, whyStudy, scope, imageUrl });
    alert("Course added successfully!");
    setTitle("");
    setDescription("");
    setDuration("");
    setWhyStudy("");
    setScope("");
    setImageUrl("");
    getCourses();
  };

  return (
  <div style={{ 
    padding: "20px", 
    textAlign: "center", 
    background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #1a1a2e 100%)", 
    color: "#e0e0e0", 
    minHeight: "100vh", 
    width: "100vw",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    overflow: "hidden"
  }}>
    {/* Radial glow background */}
    <div style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "radial-gradient(circle at center, rgba(0, 229, 255, 0.1) 0%, transparent 70%)",
      pointerEvents: "none",
      zIndex: 0
    }}></div>
    {/* Dot grid pattern */}
    <div style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage: "radial-gradient(circle, rgba(0, 229, 255, 0.1) 1px, transparent 1px)",
      backgroundSize: "50px 50px",
      opacity: 0.3,
      pointerEvents: "none",
      zIndex: 0
    }}></div>
      <h1 style={{ 
        fontSize: "3rem", 
        marginBottom: "20px", 
        textShadow: "0 0 20px rgba(0, 229, 255, 0.8), 0 0 40px rgba(0, 229, 255, 0.4), 2px 2px 4px rgba(0,0,0,0.5)", 
        color: "#fff",
        position: "relative",
        zIndex: 1,
        fontFamily: "'Poppins', sans-serif",
        fontWeight: "700",
        letterSpacing: "2px"
      }}>Course Enrollment System</h1>

      {/* Navigation */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "16px",
        maxWidth: "1100px",
        margin: "0 auto 24px auto",
        position: "relative",
        zIndex: 1
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <button onClick={() => setPage("user")} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >User Page</button>
          <button onClick={() => setPage("admin")} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >Admin Page</button>

          <div style={{ position: "relative" }}>
            <button onClick={() => setSupportOpen(!supportOpen)} style={{
              background: "linear-gradient(45deg, #1e3a8a, #3b82f6)",
              color: "#fff",
              border: "2px solid #00e5ff",
              padding: "12px 24px",
              borderRadius: "30px",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: "bold",
              boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)",
              transition: "all 0.4s ease",
              textTransform: "uppercase",
              textShadow: "0 1px 2px rgba(0,0,0,0.5)",
              fontFamily: "'Poppins', sans-serif"
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
            }}
            >Support ▾</button>

            {supportOpen && (
              <div style={{
                position: "absolute",
                right: 0,
                top: "calc(100% + 10px)",
                background: "rgba(10, 25, 65, 0.95)",
                border: "1px solid rgba(0, 229, 255, 0.3)",
                borderRadius: "18px",
                padding: "10px",
                minWidth: "180px",
                boxShadow: "0 12px 30px rgba(0, 229, 255, 0.15)",
                zIndex: 2
              }}>
                    <button onClick={() => { setSupportOpen(false); setPage("contact"); }} style={{
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  color: "#00e5ff",
                  padding: "10px 12px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "1rem"
                }}>Contact Us</button>
                <button onClick={() => { setSupportOpen(false); setPage("help"); }} style={{
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  color: "#00e5ff",
                  padding: "10px 12px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "1rem"
                }}>Help</button>
              </div>
            )}
          </div>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "12px 18px",
          borderRadius: "35px",
          background: "rgba(10, 25, 65, 0.45)",
          border: "1px solid rgba(0, 229, 255, 0.25)",
          boxShadow: "0 10px 25px rgba(0, 229, 255, 0.08)"
        }}>
          <button onClick={() => setPage("signup")} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "10px 22px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1rem", 
            fontWeight: "600", 
            boxShadow: "0 4px 10px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => { e.target.style.boxShadow = "0 4px 10px rgba(0, 229, 255, 0.4)"; }}
          onMouseLeave={(e) => { e.target.style.boxShadow = "0 4px 10px rgba(0, 229, 255, 0.2)"; }}
          >Sign Up</button>
          <button onClick={() => setPage("login")} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "10px 22px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1rem", 
            fontWeight: "600", 
            boxShadow: "0 4px 10px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => { e.target.style.boxShadow = "0 4px 10px rgba(0, 229, 255, 0.4)"; }}
          onMouseLeave={(e) => { e.target.style.boxShadow = "0 4px 10px rgba(0, 229, 255, 0.2)"; }}
          >Login</button>
        </div>
      </div>

      <hr />

      {/* USER PAGE */}
      {page === "user" && (
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ 
            fontSize: "2rem", 
            marginBottom: "30px", 
            textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600"
          }}>Available Courses</h2>

          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
            gap: "25px", 
            justifyContent: "center",
            maxWidth: "1000px",
            margin: "0 auto"
          }}>
            {courses.map((c, index) => {
              const emojis = { "Python": "🐍", "Java": "☕", "Data Analytics": "📊", "Testing": "🧪" };
              return (
                <div
                  key={c._id}
                  style={{
                    border: "3px solid #00e5ff",
                    borderTop: "3px solid #00e5ff",
                    margin: "0",
                    padding: "30px",
                    cursor: "pointer",
                    background: "rgba(30, 58, 138, 0.3)",
                    backdropFilter: "blur(10px)",
                    color: "#f0f0f0",
                    borderRadius: "20px",
                    boxShadow: "0 10px 20px rgba(0, 229, 255, 0.1)",
                    transition: "all 0.4s ease",
                    transform: "translateY(0)",
                    textAlign: "left",
                    minHeight: "250px",
                    position: "relative",
                    zIndex: 1,
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                    fontFamily: "'Poppins', sans-serif"
                  }}
                  onClick={() => { setSelectedCourse(c); setPage("enrollPage"); }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-8px)";
                    e.target.style.boxShadow = "0 20px 40px rgba(0, 229, 255, 0.3), 0 0 30px rgba(0, 229, 255, 0.2)";
                    e.target.style.borderColor = "#00e5ff";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 10px 20px rgba(0, 229, 255, 0.1)";
                    e.target.style.borderColor = "#00e5ff";
                  }}
                >
                  <h3 style={{ 
                    margin: "0 0 15px 0", 
                    fontSize: "1.6rem", 
                    textShadow: "0 2px 4px rgba(0,0,0,0.7)", 
                    color: "#fff",
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: "600"
                  }}>
                    {emojis[c.title] || "📚"} {c.title}
                  </h3>
                  <p style={{ 
                    margin: "8px 0 15px 0", 
                    fontSize: "1rem", 
                    color: "#e0e0e0",
                    lineHeight: "1.5",
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: "400"
                  }}>{c.description}</p>
                  <div style={{
                    display: "inline-block",
                    background: "rgba(15, 23, 42, 0.8)",
                    color: "#00e5ff",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "0.9rem",
                    fontWeight: "500",
                    border: "1px solid rgba(0, 229, 255, 0.3)",
                    fontFamily: "'Poppins', sans-serif"
                  }}>
                    {c.duration}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ADMIN PAGE */}
      {page === "admin" && (
        <>
          <h2 style={{
            fontSize: "2rem", 
            marginBottom: "30px", 
            textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600",
            color: "#fff"
          }}>Admin - Add Course</h2>

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            placeholder="Why Study"
            value={whyStudy}
            onChange={(e) => setWhyStudy(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            placeholder="Scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <button onClick={addCourse} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            margin: "12px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            position: "relative",
            zIndex: 1,
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >Add Course</button>

          <div style={{ marginTop: "30px", textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: "10px", color: "#cce7ff", fontWeight: "600", fontFamily: "'Poppins', sans-serif" }}>
              Select a course to delete
            </label>
            <select value={selectedId || ""} onChange={(e) => setSelectedId(e.target.value)} style={{
              width: "100%",
              maxWidth: "460px",
              padding: "14px 16px",
              borderRadius: "16px",
              border: "1px solid rgba(0, 229, 255, 0.25)",
              background: "rgba(10, 25, 65, 0.85)",
              color: "#fff",
              fontFamily: "'Poppins', sans-serif",
              marginBottom: "18px"
            }}>
              <option value="" disabled>Select course</option>
              {courses.map((course) => (
                <option key={course._id} value={course._id}>{course.title}</option>
              ))}
            </select>
            <button onClick={deleteCourse} style={{
              background: "linear-gradient(45deg, #8a2be2, #4b0082)",
              color: "#fff",
              border: "2px solid #00e5ff",
              padding: "12px 24px",
              borderRadius: "30px",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: "bold",
              boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)",
              transition: "all 0.4s ease",
              textTransform: "uppercase",
              textShadow: "0 1px 2px rgba(0,0,0,0.5)",
              fontFamily: "'Poppins', sans-serif"
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
            }}
            >Delete Selected Course</button>
          </div>
        </>
      )}

      {/* SIGNUP PAGE */}
      {page === "signup" && (
        <>
          <h2 style={{
            fontSize: "2rem", 
            marginBottom: "30px", 
            textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600",
            color: "#fff"
          }}>Sign Up to Enroll</h2>

          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <button onClick={handleSignup} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            margin: "12px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            position: "relative",
            zIndex: 1,
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >Sign Up & Enroll</button>
          <button onClick={() => setPage("user")} style={{ 
            background: "linear-gradient(45deg, #8a2be2, #4b0082)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            margin: "12px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            position: "relative",
            zIndex: 1,
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >Back</button>
        </>
      )}

      {/* LOGIN PAGE */}
      {page === "login" && (
        <>
          <h2 style={{
            fontSize: "2rem", 
            marginBottom: "30px", 
            textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600",
            color: "#fff"
          }}>Login to Your Account</h2>

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ 
              backgroundColor: "rgba(30, 58, 138, 0.3)", 
              color: "#f0f0f0", 
              border: "2px solid #00e5ff", 
              padding: "12px", 
              margin: "12px", 
              borderRadius: "12px", 
              fontSize: "1.1rem",
              width: "85%",
              maxWidth: "420px",
              boxShadow: "0 4px 8px rgba(0, 229, 255, 0.2)",
              backdropFilter: "blur(10px)",
              position: "relative",
              zIndex: 1,
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <br />

          <button onClick={handleLogin} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            margin: "12px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            position: "relative",
            zIndex: 1,
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >Login</button>
          <button onClick={() => setPage("user")} style={{ 
            background: "linear-gradient(45deg, #8a2be2, #4b0082)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            margin: "12px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            position: "relative",
            zIndex: 1,
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >Back</button>
        </>
      )}

      {page === "contact" && (
        <div style={{
          background: "rgba(30, 58, 138, 0.35)",
          padding: "35px",
          borderRadius: "25px",
          margin: "25px auto",
          maxWidth: "650px",
          boxShadow: "0 15px 30px rgba(0, 229, 255, 0.2), 0 0 30px rgba(0, 229, 255, 0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0, 229, 255, 0.25)",
          textAlign: "left",
          fontFamily: "'Poppins', sans-serif"
        }}>
          <h2 style={{ color: "#fff", marginBottom: "20px", fontSize: "2rem", fontWeight: "600" }}>Contact Us</h2>
          <p style={{ color: "#cce7ff", marginBottom: "24px", lineHeight: "1.6" }}>Send us your query and our team will get back to you shortly.</p>
          <input
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Your Name"
            style={{
              width: "100%",
              marginBottom: "16px",
              padding: "14px 16px",
              borderRadius: "16px",
              border: "1px solid rgba(0, 229, 255, 0.25)",
              background: "rgba(10, 25, 65, 0.85)",
              color: "#fff",
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <input
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="Your Email"
            style={{
              width: "100%",
              marginBottom: "16px",
              padding: "14px 16px",
              borderRadius: "16px",
              border: "1px solid rgba(0, 229, 255, 0.25)",
              background: "rgba(10, 25, 65, 0.85)",
              color: "#fff",
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <textarea
            value={contactMessage}
            onChange={(e) => setContactMessage(e.target.value)}
            placeholder="Your Message"
            rows={5}
            style={{
              width: "100%",
              marginBottom: "20px",
              padding: "14px 16px",
              borderRadius: "16px",
              border: "1px solid rgba(0, 229, 255, 0.25)",
              background: "rgba(10, 25, 65, 0.85)",
              color: "#fff",
              fontFamily: "'Poppins', sans-serif"
            }}
          />
          <button onClick={handleContactSend} style={{
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)",
            color: "#fff",
            border: "2px solid #00e5ff",
            padding: "14px 28px",
            borderRadius: "30px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "700",
            boxShadow: "0 8px 18px rgba(0, 229, 255, 0.2)",
            transition: "all 0.3s ease",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => { e.target.style.boxShadow = "0 8px 18px rgba(0, 229, 255, 0.35)"; }}
          onMouseLeave={(e) => { e.target.style.boxShadow = "0 8px 18px rgba(0, 229, 255, 0.2)"; }}
          >Send Message</button>
          <button onClick={() => setPage("user")} style={{
            marginLeft: "14px",
            background: "transparent",
            color: "#00e5ff",
            border: "2px solid rgba(0, 229, 255, 0.35)",
            padding: "14px 24px",
            borderRadius: "30px",
            cursor: "pointer",
            fontSize: "1rem",
            fontFamily: "'Poppins', sans-serif"
          }}>Back</button>
        </div>
      )}

      {page === "help" && (
        <div style={{
          background: "rgba(30, 58, 138, 0.35)",
          padding: "35px",
          borderRadius: "25px",
          margin: "25px auto",
          maxWidth: "750px",
          boxShadow: "0 15px 30px rgba(0, 229, 255, 0.2), 0 0 30px rgba(0, 229, 255, 0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0, 229, 255, 0.25)",
          color: "#f0f0f0",
          fontFamily: "'Poppins', sans-serif"
        }}>
          <h2 style={{ color: "#fff", marginBottom: "20px", fontSize: "2rem", fontWeight: "600" }}>Help & FAQ</h2>
          <div style={{ marginBottom: "18px" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#00e5ff", marginBottom: "8px" }}>Q: How do I enroll in a course?</h3>
            <p style={{ lineHeight: "1.7", color: "#dbe9ff" }}>A: Click a course card, then press Enroll Now and complete the signup form to register.</p>
          </div>
          <div style={{ marginBottom: "18px" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#00e5ff", marginBottom: "8px" }}>Q: Can I use the same account for multiple courses?</h3>
            <p style={{ lineHeight: "1.7", color: "#dbe9ff" }}>A: Yes, once you sign up, you can enroll in any course available in the system.</p>
          </div>
          <div style={{ marginBottom: "18px" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#00e5ff", marginBottom: "8px" }}>Q: What information do I need to provide?</h3>
            <p style={{ lineHeight: "1.7", color: "#dbe9ff" }}>A: We only need your name, email, and password to create your enrollment account.</p>
          </div>
          <div style={{ marginBottom: "18px" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#00e5ff", marginBottom: "8px" }}>Q: How long does enrollment take?</h3>
            <p style={{ lineHeight: "1.7", color: "#dbe9ff" }}>A: Enrollment is immediate after signup, and you can start learning right away.</p>
          </div>
          <button onClick={() => setPage("user")} style={{
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)",
            color: "#fff",
            border: "2px solid #00e5ff",
            padding: "14px 28px",
            borderRadius: "30px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "700",
            boxShadow: "0 8px 18px rgba(0, 229, 255, 0.2)",
            transition: "all 0.3s ease",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => { e.target.style.boxShadow = "0 8px 18px rgba(0, 229, 255, 0.35)"; }}
          onMouseLeave={(e) => { e.target.style.boxShadow = "0 8px 18px rgba(0, 229, 255, 0.2)"; }}
          >Back</button>
        </div>
      )}

      {/* COURSE DETAILS PAGE */}
      {page === "courseDetails" && selectedCourse && (
        <div style={{
          background: "rgba(30, 58, 138, 0.3)",
          padding: "35px",
          borderRadius: "25px",
          margin: "25px auto",
          maxWidth: "850px",
          boxShadow: "0 15px 30px rgba(0, 229, 255, 0.2), 0 0 40px rgba(0, 229, 255, 0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0, 229, 255, 0.3)",
          position: "relative",
          zIndex: 1,
          textAlign: "left",
          fontFamily: "'Poppins', sans-serif"
        }}>
          <h2 style={{ 
            fontSize: "2.8rem", 
            marginBottom: "25px", 
            textShadow: "0 0 25px rgba(0, 229, 255, 0.8), 0 0 50px rgba(0, 229, 255, 0.4)", 
            color: "#fff",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600"
          }}>{selectedCourse.title} - Details</h2>
          <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Description:</strong> {selectedCourse.description}</p>
          <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Duration:</strong> {selectedCourse.duration}</p>
          <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Why Study:</strong> {selectedCourse.whyStudy}</p>
          <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Scope:</strong> {selectedCourse.scope}</p>
          {selectedCourse.imageUrl && <img src={selectedCourse.imageUrl} alt={selectedCourse.title} style={{ 
            maxWidth: "100%", 
            height: "auto", 
            borderRadius: "20px", 
            margin: "25px 0",
            boxShadow: "0 8px 16px rgba(0,0,0,0.4), 0 0 20px rgba(0, 229, 255, 0.3)"
          }} />}
          <br />
          <button onClick={() => setPage("user")} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "12px 24px", 
            margin: "12px", 
            borderRadius: "30px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "bold", 
            boxShadow: "0 6px 12px rgba(0, 229, 255, 0.2)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.4), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 6px 12px rgba(0, 229, 255, 0.2)";
          }}
          >Back to Courses</button>
        </div>
      )}

      {/* ENROLL PAGE */}
      {page === "enrollPage" && selectedCourse && (
        <div style={{
          background: "rgba(30, 58, 138, 0.3)",
          padding: "35px",
          borderRadius: "25px",
          margin: "25px auto",
          maxWidth: "850px",
          boxShadow: "0 15px 30px rgba(0, 229, 255, 0.2), 0 0 40px rgba(0, 229, 255, 0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0, 229, 255, 0.3)",
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          fontFamily: "'Poppins', sans-serif"
        }}>
          <h2 style={{ 
            fontSize: "2.8rem", 
            marginBottom: "25px", 
            textShadow: "0 0 25px rgba(0, 229, 255, 0.8), 0 0 50px rgba(0, 229, 255, 0.4)", 
            color: "#fff",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600"
          }}>Enroll in {selectedCourse.title}</h2>
          <div style={{ textAlign: "left", marginBottom: "30px" }}>
            <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Description:</strong> {selectedCourse.description}</p>
            <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Duration:</strong> {selectedCourse.duration}</p>
            <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Why Study:</strong> {selectedCourse.whyStudy}</p>
            <p style={{ fontSize: "1.3rem", margin: "12px 0", lineHeight: "1.7", color: "#e0e0e0", fontFamily: "'Poppins', sans-serif" }}><strong style={{ color: "#00e5ff" }}>Scope:</strong> {selectedCourse.scope}</p>
          </div>
          <button onClick={() => { setSelectedId(selectedCourse._id); setPage("signup"); }} style={{ 
            background: "linear-gradient(45deg, #1e3a8a, #3b82f6)", 
            color: "#fff", 
            border: "2px solid #00e5ff", 
            padding: "15px 30px", 
            margin: "15px", 
            borderRadius: "35px", 
            cursor: "pointer", 
            fontSize: "1.3rem", 
            fontWeight: "bold", 
            boxShadow: "0 8px 16px rgba(0, 229, 255, 0.3)", 
            transition: "all 0.4s ease",
            textTransform: "uppercase",
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "'Poppins', sans-serif"
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 8px 16px rgba(0, 229, 255, 0.5), 0 0 20px rgba(0, 229, 255, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 8px 16px rgba(0, 229, 255, 0.3)";
          }}
          >Enroll Now</button>
          <br />
          <button onClick={() => setPage("user")} style={{ 
            background: "transparent", 
            color: "#b19cd9", 
            border: "2px solid #b19cd9", 
            padding: "10px 20px", 
            margin: "10px", 
            borderRadius: "25px", 
            cursor: "pointer", 
            fontSize: "1rem", 
            fontWeight: "bold", 
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            fontFamily: "'Poppins', sans-serif"
          }}>Back to Courses</button>
        </div>
      )}
    </div>
  );
}

export default App;