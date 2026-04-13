import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    studentId: ''
  })
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    try {
      // API call to /api/auth/register
      navigate('/menu')
    } catch (error) {
      console.error('Register failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <form onSubmit={handleRegister} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold mb-8 text-center">Register Student</h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Student ID"
            value={formData.studentId}
            onChange={(e) => setFormData({...formData, studentId: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="College email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <button type="submit" className="w-full mt-6 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition-all font-medium">
          Register
        </button>
      </form>
    </div>
  )
}

