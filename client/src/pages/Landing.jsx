import { Link } from 'react-router-dom'
import { LogIn, UserPlus } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8">
        Queueless Canteen
      </h1>
      <p className="text-xl text-gray-600 mb-12 max-w-md">
        Order food online, get token, pick up without queues. Fast. Simple. Efficient.
      </p>
      <div className="flex gap-4">
        <Link to="/login" className="btn-primary flex items-center gap-2">
          <LogIn size={20} />
          Login
        </Link>
        <Link to="/register" className="btn-secondary flex items-center gap-2">
          <UserPlus size={20} />
          Register
        </Link>
      </div>
    </div>
  )
}

// Add to globals.css or Tailwind config
const styles = `
.btn-primary { @apply px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-medium; }
.btn-secondary { @apply px-6 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition-all font-medium; }
`

