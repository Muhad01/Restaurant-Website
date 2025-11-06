import { 
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updatePassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  User as FirebaseUser
} from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { auth, db } from "./firebase"

// Types
export interface User {
  name: ReactNode
  id: string
  firstName: string
  lastName: string
  email: string
  role: "user" | "admin"
}

interface AuthResult {
  success: boolean
  user?: User
  error?: string
}

export const getCurrentUser = async (): Promise<User | null> => {
  const firebaseUser = auth.currentUser
  
  // Check for stored admin user first
  const storedAdmin = localStorage.getItem('adminUser')
  if (storedAdmin) {
    return JSON.parse(storedAdmin)
  }

  if (!firebaseUser) return null

  const userDoc = await getDoc(doc(db, "users", firebaseUser.uid))
  if (!userDoc.exists()) return null

  const userData = userDoc.data()
  return {
    id: firebaseUser.uid,
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    role: userData.role
  }
}

export const authenticateUser = async (email: string, password: string, rememberMe: boolean = false): Promise<AuthResult> => {
  try {
    // Set desired persistence before signing in
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence)

    // Special case for admin
    if (email === "admin@resturant.com" && password === "gmagoogle") {
      await signInWithEmailAndPassword(auth, email, password)
      // Create a custom admin user object
      const adminUser: User = {
        id: "admin",
        firstName: "Admin",
        lastName: "User",
        email: email,
        role: "admin"
      }
      // Store admin info in local storage for persistence
      localStorage.setItem('adminUser', JSON.stringify(adminUser))
      return { success: true, user: adminUser }
    }

    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const userDoc = await getDoc(doc(db, "users", userCredential.user.uid))
    
    if (!userDoc.exists()) {
      throw new Error("User data not found")
    }

    const userData = userDoc.data()
    const user: User = {
      id: userCredential.user.uid,
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      role: userData.role
    }

    return { success: true, user }
  } catch (error: any) {
    return { 
      success: false, 
      error: error.message || "Authentication failed" 
    }
  }
}

export const logoutUser = async (): Promise<void> => {
  // Clear admin user from storage
  localStorage.removeItem('adminUser')
  await signOut(auth)
}

export const resetPassword = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email)
}

export const updateUserPassword = async (newPassword: string): Promise<void> => {
  const user = auth.currentUser
  if (!user) throw new Error("No authenticated user")
  await updatePassword(user, newPassword)
}

export const isAuthenticated = (): boolean => {
  return auth.currentUser !== null
}

export const isAdmin = async (): Promise<boolean> => {
  const user = await getCurrentUser()
  return user !== null && user.role === "admin"
}

