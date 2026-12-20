
import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister) {
      if (password.length < 6) {
        setMessage("Password must contain at least 6 characters.");
        return;
      }

      const account = { name, email: email.toLowerCase(), password };
      localStorage.setItem("studentHubAccount", JSON.stringify(account));

      setMessage("Account created! You can now log in.");
      setIsRegister(false);
      setPassword("");
    } else {
      const savedAccount = JSON.parse(
        localStorage.getItem("studentHubAccount") || "null"
      );

      if (
        savedAccount &&
        savedAccount.email === email.toLowerCase() &&
        savedAccount.password === password
      ) {
        onLogin();
      } else {
        setMessage("Incorrect email or password. Please register first.");
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-decoration decoration-one"></div>
      <div className="login-decoration decoration-two"></div>
      <div className="login-decoration decoration-three"></div>

      <div className="login-card">
        <div className="student-illustration">
  <img
    src="/src/assets/image.png"
    alt="image.png"
  />
</div>
        <div className="login-brand">
          <div className="brand-icon">🎓</div>
          <h2>Student Hub</h2>
          <p>Helping Students Win</p>
        </div>

        <div className="login-heading">
          <h1>{isRegister ? "Join the Hub!" : "Welcome Back!"}</h1>
          <p>
            {isRegister
              ? "Create your account and start your journey"
              : "Log in to continue learning"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="login-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="login-field">
            <label>Email or Student ID</label>
            <input
              type="text"
              placeholder="Enter your email or student ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isRegister && (
            <div className="forgot-password">
              <button
                type="button"
                onClick={() =>
                  setMessage("Please contact your administrator to reset your password.")
                }
              >
                Forgot your password?
              </button>
            </div>
          )}

          <button className="login-button" type="submit">
            {isRegister ? "Create Account" : "Log in"}
            <span> →</span>
          </button>

          {message && <p className="login-message">{message}</p>}
        </form>

        <div className="login-switch">
          {isRegister ? "Already have an account?" : "New here?"}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage("");
              setPassword("");
            }}
          >
            {isRegister ? "Log in" : "Join the Hub"}
          </button>
        </div>

        <p className="login-footer">
          © 2026 StudentHub. Helping Students Win.
        </p>
      </div>
    </div>
  );
}

export default Login;
