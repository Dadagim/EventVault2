import { useForm } from '../hooks/useForm';
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import { useNavigate } from 'react-router-dom'
import {useAuth} from '../hooks/useAuth.jsx'
import {useState} from 'react'



export default function AuthForm() {
    const [mode, setMode] = useState('login');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { login, register, errors } = useAuth();
    const { values, handleChange, setValues } = useForm({ email: '', password: '' , first_name: '', last_name: '', });
    const navigate = useNavigate();
    const isLogin = mode === 'login';

    async function HandleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            if (mode === 'login'){
                await login({email: values.email, password: values.password});
                navigate('/');
                
            }else{
                await register(values);
                navigate('/');
            }
        }catch(err){
            setError(err.response?.data?.detail || 'Something went wrong');

        }finally {
            setLoading(false);
        }
    }
    return ( <div className="max-w-sm mx-auto mt-10 border border-gray-200 p-5 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-4">{isLogin ? 'Login' : 'Register'}</h1>
        <form onSubmit={HandleSubmit} className="flex flex-col gap-3">
            {!isLogin && (
                <>
                    <Input label="Username" name="username" value={values.username} onChange={handleChange} required />
                    <Input label="First name" name="first_name" value={values.first_name} onChange={handleChange} required />
                    <Input label="Last name" name="last_name" value={values.last_name} onChange={handleChange} required />
                </>
            )}
            <Input label="Email" name="email" value={values.email} onChange={handleChange} type="email" required />
            <Input label="Password" name="password" value={values.password} onChange={handleChange} type="password" required />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button variant="primary" disabled={loading}>{loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}</Button>
        </form>
        <p className="mt-4 text-sm text-center">
            {isLogin ? (
                <>Don't have an account? <button className="text-indigo-600" onClick={() => setMode('register')}>Register</button></>
            ) : (
                <>Have an account? <button className="text-indigo-600" onClick={() => setMode('login')}>Login</button></>
            )}
        </p>
    </div>
);
}