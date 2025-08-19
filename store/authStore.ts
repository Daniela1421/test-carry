import { create } from "zustand";
import { auth } from "services/firebaseConfig";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";

interface AuthState {
  user: any;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      set({ user: res.user, loading: false });
      return res.user;
    } catch (err: any) {
      let message = "";
      switch (err.code) {
        case "auth/user-not-found":
          message = "Usuario no encontrado";
          break;
        case "auth/wrong-password":
          message = "Contraseña incorrecta";
          break;
        case "auth/invalid-email":
          message = "Email no válido";
          break;
        default:
          message = "Ocurrió un error, intenta nuevamente";
      }
      set({ error: message, loading: false });
      return null;
    }
  },

  logout: async () => {
    await signOut(auth);
    set({ user: null });
  },
}));


