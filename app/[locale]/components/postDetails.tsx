import React from 'react'

const PostDetails = async ({id}: {id: string}) => {
    const response = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/posts/${id}`);
    const post = await response.json();
    return (
        <>
            <div>
                <div>POST ID: {post.id}</div>
                <div>POST TITLE: {post.title}</div>
                <div>POST BODY: {post.body}</div>
            </div>
            
        </>   
    )
}

export default PostDetails;