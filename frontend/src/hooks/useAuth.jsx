import {useState, useContext, createContext} from "react";
import {api} from "../api/client.js";
import { useLocalStorage} from "./useLocalStorage.js";
import {useNavigate} from "react-router-dom";


const AuthContext = createContext(null)


export const AuthContextProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [access, setAccess] = useLocalStorage('access', null);
    const [refresh, setRefresh] = useLocalStorage('refresh', null);


    // log in
    async function login({email, password}) {
        const res = await api.post("/api/auth/token/", {email, password});
        setAccess(res.data.access);
        setRefresh(res.data.refresh);
        const me = await api.get('/users/auth/me/');
        setUser(me.data);
        return me.data;
    }

    // register
    async function register(data) {
        await api.post("/users/auth/register/", data);
        await login({email: data.email, password: data.password});
    }


    function logout() {
        setAccess(null)
        setRefresh(null)
        setUser(null);

    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}


export function useAuth() {
    return useContext(AuthContext)
}


