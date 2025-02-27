import Link from 'next/link'
import React from 'react'

const page = async () => {
  const response = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/posts`);
  if(!response.ok) throw new Error("Failed to GET data");
  const posts = await response.json();
  
  return (
    <>
      {posts.map(
        ( post: {userId: number, id: number, title: string, body: string} ) => (
          <div key={post.id}>
            <Link href={`/posts/post/${post.id}`}><p>{post.title}</p></Link>
          </div>
          
        )) 
      }
        
    </>
  )
}

export default page