import PostDetails from '@/app/[locale]/components/postDetails';
import Loading from '@/app/[locale]/loading';
import React, { Suspense } from 'react'

const Page = ({params}:{params: {id:string}}) => {
    const { id } =  params;
    return (
        <>
            <div>Post Detail</div>
            <Suspense fallback={<Loading />}>
                <PostDetails id={id}/>
            </Suspense>
        </>   
    )
}

export default Page;