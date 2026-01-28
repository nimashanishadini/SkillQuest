import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

export function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name required';
    if (!formData.email.trim()) newErrors.email = 'Email required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.username.trim()) newErrors.username = 'Username required';
    if (!formData.password) newErrors.password = 'Password required';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Account created successfully!');
      navigate('/login');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page">
      <button className="back" onClick={() => navigate('/login')}>
        ← Back to Login
      </button>

      <main className="card">
        <div className="logo" aria-hidden="true">
          <span>⌘</span>
        </div>

        <h1 className="title">Join SkillQuest</h1>
        <p className="subtitle">Start your adaptive learning journey today</p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="field">
              <label>FIRST NAME</label>
              <input 
                type="text" 
                name="firstName"
                placeholder="Yasindu" 
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? 'error' : ''}
              />
              {errors.firstName && <span className="errorMsg">{errors.firstName}</span>}
            </div>

            <div className="field">
              <label>LAST NAME</label>
              <input 
                type="text" 
                name="lastName"
                placeholder="Jay" 
                value={formData.lastName}
                onChange={handleChange}
                className={errors.lastName ? 'error' : ''}
              />
              {errors.lastName && <span className="errorMsg">{errors.lastName}</span>}
            </div>
          </div>

          <div className="field">
            <label>EMAIL ADDRESS</label>
            <input 
              type="email" 
              name="email"
              placeholder="yasindu@example.com" 
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="errorMsg">{errors.email}</span>}
          </div>

          <div className="field">
            <label>USER NAME</label>
            <input 
              type="text" 
              name="username"
              placeholder="yasindu_jay" 
              value={formData.username}
              onChange={handleChange}
              className={errors.username ? 'error' : ''}
            />
            {errors.username && <span className="errorMsg">{errors.username}</span>}
          </div>

          <div className="row">
            <div className="field">
              <label>PASSWORD</label>
              <input 
                type="password" 
                name="password"
                placeholder="••••••••" 
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="errorMsg">{errors.password}</span>}
            </div>

            <div className="field">
              <label>RE-ENTER PASSWORD</label>
              <input 
                type="password" 
                name="confirmPassword"
                placeholder="••••••••" 
                value={formData.confirmPassword}
                onChange={handleChange}
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="errorMsg">{errors.confirmPassword}</span>}
            </div>
          </div>

          <button className="btn" type="submit" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>

          <p className="footerText">
            Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }}>Sign in</a>
          </p>
        </form>
      </main>

      <footer className="bottomText">
        SKILLQUEST © 2025 – ADAPTIVE LEARNING PLATFORM
      </footer>
    </div>
  );
}
