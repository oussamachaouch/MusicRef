import React from 'react';
import Image from "next/image";
import { getTranslations } from 'next-intl/server';

const AlbumDetails = async ({id}: {id: string}) => {
    const response = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/albums/${id}`);
    const album = await response.json();
    const t = await getTranslations('albumDetails');
    return (
        <>
            <div className='grid grid-cols-2 gap-4'>
                <div className='font-bold text-6xl mt-8 col-span-2'>{album.title}</div>
                <div className='flex flex-col justify-center'>
                    <div className='flex mt-8'><p className='font-bold'>{t('Released')}&nbsp;</p><p>{album.released}</p></div>
                    <div className='flex mt-8'><p className='font-bold'>{t('Recorded')}&nbsp;</p><p>{album.recorded}</p></div>
                    <div className='flex mt-8'><p className='font-bold'>{t('Studio')}&nbsp;</p><p>{album.studio}</p></div>
                    <div className='flex mt-8'><p className='font-bold'>{t('Genre')}&nbsp;</p><p>{album.genre}</p></div>
                    <div className='flex mt-8'><p className='font-bold'>{t('Length')}&nbsp;</p><p>{album.length} min</p></div>
                    <div className='flex mt-8'><p className='font-bold'>{t('Producer')}&nbsp;</p><p>{album.producer}</p></div>
                    <div className='flex mt-8'>{album.detail}</div>
                </div>
                <div className='mt-8'>
                    <Image 
                        className="mb-2 size-full object-cover"
                        src={album.detailImage}
                        width={500}
                        height={500}
                        alt="Picture of the author"
                    />
                </div>
            </div>
            
        </>   
    )
}

export default AlbumDetails;