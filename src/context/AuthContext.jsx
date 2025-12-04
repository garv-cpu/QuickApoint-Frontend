import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../utils/firebase";
import { doc, getDoc } from "firebase/firestore";
import { setAuthToken, setUserRole } from "../components/admin-dashboard/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setUserRole(null);
        setAuthToken(null);
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setLoading(false);
        return;
      }

      const token = await firebaseUser.getIdToken();
      setAuthToken(token);

      // get role from Firestore
      const ref = doc(db, "users", firebaseUser.uid);
      const snap = await getDoc(ref);

      const role = snap.exists() ? snap.data().role : "user";
      setUserRole(role);
      localStorage.setItem("role", role);
      localStorage.setItem("token", token);

      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        role,
      });

      setLoading(false);
    });

    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
