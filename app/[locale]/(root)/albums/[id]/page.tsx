import AlbumDetails from '@/app/[locale]/components/albumDetails';
import Loading from '@/app/[locale]/loading';
import React, { Suspense } from 'react'

const Page = async ({params}:{params: {id:string}}) => {
    const { id } =  await params;
    return (
        <>
            <Suspense fallback={<Loading />}>
                <AlbumDetails id={id}/>
            </Suspense>
        </>   
    )
}

export default Page;