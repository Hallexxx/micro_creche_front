import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useMicroCreche } from '../contexts/MicroCrecheContext'

export default function NotFoundPage() {
  const { isAuthenticated } = useAuth()
  const { activeMicroCreche } = useMicroCreche()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-blue-600 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Page introuvable</h2>
          <p className="text-gray-600">
            La page que vous recherchez n'existe pas ou a été déplacée.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-xl font-medium hover:bg-blue-50 transition-colors"
          >
            Retour à l'accueil
          </Link>
          {isAuthenticated && activeMicroCreche && (
            <Link
              to="/app"
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Tableau de bord
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
