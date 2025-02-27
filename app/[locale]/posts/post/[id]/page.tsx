import PostDetails from '@/app/[locale]/components/postDetails';
import Loading from '@/app/[locale]/loading';
import React, { use , Suspense } from 'react'

const page = ({params}:{params: Promise<{id:string}>}) => {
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

export default page;