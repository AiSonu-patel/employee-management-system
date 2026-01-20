import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    const navigate = useNavigate();

    const login = (role) => {
        const loggedUser = {role};
        setUser(loggedUser);
        localStorage.setItem("user", JSON.stringify(loggedUser));

        if(role === "EMPLOYEE") navigate("/dashboard/employee");
        if(role === "OWNER") navigate("/dashboard/admin");
        if(role === "TEAM_LEAD") navigate("/dashboard/team-lead");
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        navigate("/login");
    }


    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => useContext(AuthContext);