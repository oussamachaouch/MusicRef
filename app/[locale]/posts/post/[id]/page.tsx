import PostDetails from '@/app/[locale]/components/postDetails';
import Loading from '@/app/[locale]/loading';
import React, { Suspense, use } from 'react'

const Page = ({params}: { params: Promise<{ id: string }> }) => {
    const { id } =  use(params);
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