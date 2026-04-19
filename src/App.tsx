import { useState } from 'react';
import './App.css';

interface ApiResponse {
  success?: boolean;
  message: string;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [serverResponse, setServerResponse] = useState<string>('');

  const API_URL = import.meta.env.VITE_API_URL as string;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data: ApiResponse = await res.json();
      setServerResponse(data.message);
    } catch (error) {
      setServerResponse('Error connecting to the API.');
    }
  };

  return (
    <div className="container">
      <h2>Contact Us</h2>
      
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input 
            type="text" 
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="message">Message</label>
          <textarea 
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit" className="submit-btn">
          Send to Backend
        </button>
      </form>

      {serverResponse && (
        <div className="alert">
          <strong>Server response:</strong> <br/> {serverResponse}
        </div>
      )}
    </div>
  );
}

export default App;