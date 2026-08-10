import React from 'react';
import {Link} from 'react-router-dom'
import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'
import {useAuth} from '/src/hooks/useAuth.jsx';

function NavBar() {
    const {user, logout} = useAuth();

    return (
        <header className='flex justify-around items-center p-4 border-b border-muted shadow-sm'>
            <div>
                <Link to={'/'}>
                <h1 className='font-bold text-xl'>Event<span className='text-3xl text-primary font-bold'>.</span>Vault</h1>
                </Link>
            </div>
            <div className='hidden md:block lg:block'>
                <Input placeholder="Search Events, Venues.." />
            </div>
            <div className="flex items-center gap-4">
                {!user ?
                    <>
                        <Link to={'/login'}>
                            <Button variant={'primary'}>Login</Button>
                        </Link>
                        <Link to={'/register'}>
                            <Button >Signup</Button>
                        </Link>
                    </>:
                    <Button variant={'outline'} onClick={logout}>Logout</Button>

                }

            </div>
        </header>
    );
}

export default NavBar;