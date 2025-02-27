import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
  title: "App Posts",
  description: "Posts Group",
};

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div>
        <h1 className='text-2xl'>POSTS</h1>
        {children}
    </div>
  )
}

export default layout