import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { lumi } from '../lib/lumi'

type UserProfile = {
  _id?: string
  userId: string
  role: 'ADMIN' | 'EMPLOYE'
  microcrecheId: string
  createdAt: string
  updatedAt: string
  creator: string
}

type AuthContextType = {
  user: any | null
  userProfile: UserProfile | null
  isAuthenticated: boolean
  isAdmin: boolean
  isLoading: boolean
  signIn: () => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any | null>(lumi.auth.user)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(lumi.auth.isAuthenticated)
  const [isLoading, setIsLoading] = useState(true)

  // Charger le profil utilisateur depuis la base de données
  const loadUserProfile = async (userId: string) => {
    try {
      const { list } = await lumi.entities.user_profiles.list({
        filter: { userId },
        limit: 1
      })
      
      if (list.length > 0) {
        setUserProfile(list[0] as UserProfile)
      } else {
        // Si pas de profil, créer un profil EMPLOYE par défaut
        const newProfile = await lumi.entities.user_profiles.create({
          userId,
          role: 'EMPLOYE',
          microcrecheId: 'default-creche',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          creator: userId
        })
        setUserProfile(newProfile as UserProfile)
      }
    } catch (error) {
      console.error('Erreur lors du chargement du profil:', error)
    }
  }

  // Fonction pour rafraîchir le profil
  const refreshProfile = async () => {
    if (user?.userId) {
      await loadUserProfile(user.userId)
    }
  }

  // Écouter les changements d'authentification
  useEffect(() => {
    const unsubscribe = lumi.auth.onAuthChange(async ({ isAuthenticated, user }) => {
      setUser(user)
      setIsAuthenticated(isAuthenticated)
      
      if (isAuthenticated && user?.userId) {
        await loadUserProfile(user.userId)
      } else {
        setUserProfile(null)
      }
      
      setIsLoading(false)
    })

    // Initialiser l'état
    const initAuth = async () => {
      const currentUser = lumi.auth.user
      setUser(currentUser)
      setIsAuthenticated(lumi.auth.isAuthenticated)
      
      if (currentUser?.userId) {
        await loadUserProfile(currentUser.userId)
      }
      
      setIsLoading(false)
    }

    initAuth()

    return unsubscribe
  }, [])

  const signIn = async () => {
    try {
      const { user: signedInUser } = await lumi.auth.signIn()
      if (signedInUser?.userId) {
        await loadUserProfile(signedInUser.userId)
      }
    } catch (error) {
      console.error('Erreur de connexion:', error)
      throw error
    }
  }

  const signOut = async () => {
    try {
      await lumi.auth.signOut()
      setUserProfile(null)
    } catch (error) {
      console.error('Erreur de déconnexion:', error)
      throw error
    }
  }

  const isAdmin = userProfile?.role === 'ADMIN'

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        userProfile, 
        isAuthenticated, 
        isAdmin, 
        isLoading, 
        signIn, 
        signOut,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
