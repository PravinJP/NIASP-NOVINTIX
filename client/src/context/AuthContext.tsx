import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface AuthContextType {
  token: string | null;
  role: string | null;
  email: string | null;

  login: (
    token: string,
    role: string,
    email: string
  ) => void;

  logout: () => void;

  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [role, setRole] = useState(
    localStorage.getItem("role")
  );

  const [email, setEmail] = useState(
    localStorage.getItem("email")
  );

  const login = (
    jwt: string,
    userRole: string,
    userEmail: string
  ) => {

    localStorage.setItem("token", jwt);
    localStorage.setItem("role", userRole);
    localStorage.setItem("email", userEmail);

    setToken(jwt);
    setRole(userRole);
    setEmail(userEmail);

  };

  const logout = () => {

    localStorage.clear();

    setToken(null);
    setRole(null);
    setEmail(null);

  };

  return (

    <AuthContext.Provider
      value={{
        token,
        role,
        email,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>

  );

};

export const useAuth = () => useContext(AuthContext);