import AlbumDetails from '@/app/[locale]/components/albumDetails';
import Loading from '@/app/[locale]/loading';
import React, { use, Suspense } from 'react'

const Page = ({params}: { params: Promise<{ id: string }> }) => {
    const { id } = use(params);
    return (
        <>
            <Suspense fallback={<Loading />}>
                <AlbumDetails id={id}/>
            </Suspense>
        </>   
    )
}

export default Page;