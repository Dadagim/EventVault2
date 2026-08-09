import {useState, useContext, createContext} from "react";
import {api} from "../api/client.js";
import { useLocalStorage} from "./useLocalStorage.js";


const AuthContext = createContext(null)


export const AuthContextProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [access, setAccess] = useLocalStorage('access', null);
    const [refresh, setRefresh] = useLocalStorage('refresh', null);



    // log in function done  flexibly
    async function login({email, password}) {
        const res = await api.post("login", {email, password});
        setAccess(res.data.access);
        setRefresh(res.data.refresh);

        const me = await api.get('auth/user/me/')
        setUser(res.data);
    }

    // register
    async function register(data) {
        const res = await api.post("/user/register/", data);
        setUser(res.data);
        login({email: data.email, password: data.password})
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


