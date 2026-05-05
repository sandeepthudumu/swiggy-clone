import React from 'react';
import { useRouteError } from 'react-router-dom';

const Error = () => {
    const err =useRouteError();
  return (
    <div>
      <h1 className='font-extrabold text-center text-5xl my-10'>OOPS  something went wrong !!</h1>
      <h2>{err.status} {err.StatusText}</h2>
    </div>
  )
}

export default Error
