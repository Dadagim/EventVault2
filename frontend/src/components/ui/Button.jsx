import React from 'react';

const Button = ({variant='primary',children, className='', ...props}) => {
    const base = 'transition-colors py-2 px-4  rounded-md focus:outline-none disabled:opacity-50'
    const variants = {
        primary: 'btn-primary',
        outline: 'bt-outline',
        ghost: 'btn-ghost',
    }

    return (
        <button className={`${className} ${variants[variant]}`} {...props}>
            {children}
        </button>
    );
};

export default Button;