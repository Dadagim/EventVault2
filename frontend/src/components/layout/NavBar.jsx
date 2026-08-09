import React from 'react';
import {Link} from 'react-router-dom'
import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'

function NavBar() {
    return (
        <header className='flex justify-around items-center p-4 border-b border-muted shadow-sm'>
            <div>
                <h1 className='font-bold text-xl'>Event<span className='text-3xl text-primary font-bold'>.</span>Vault</h1>
            </div>
            <div className='hidden md:block lg:block'>
                <Input placeholder="Search Events, Venues.." />
            </div>
            <div className="flex items-center gap-4">
                <Link to={'/login'}>
                    <Button variant={'primary'}>Login</Button>
                </Link>
                <Link to={'/register'}>
                    <Button >Signup</Button>
                </Link>
            </div>
        </header>
    );
}

export default NavBar;