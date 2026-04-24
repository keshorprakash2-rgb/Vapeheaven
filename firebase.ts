import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: "AIzaSyDqV7DwRR4kFnKW11x5DrbAf-LeCG-BrPs",
  authDomain: "vape-heaven-ff724.firebaseapp.com",
  databaseURL: "https://vape-heaven-ff724-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "vape-heaven-ff724",
  storageBucket: "vape-heaven-ff724.firebasestorage.app",
  messagingSenderId: "67546144568",
  appId: "1:67546144568:web:a5def6ffb4c1428c9aebcd"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getDatabase(app)
export default app
