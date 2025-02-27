import React from 'react';
import Image from "next/image";
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

const ProductDetails = async ({id}:{id: string}) => {
    const response = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/products/${id}`);
    if(!response.ok) throw new Error("Failed to GET data");
    const product = await response.json();
    const t = await getTranslations('productDetails');
    // await new Promise((resolve) => setTimeout(resolve, 12000));
  return (
    <div className='grid grid-cols-2 gap-4 my-16'>
        <div className="flex order-last">
            <div>
            <h1 className='font-bold text-2xl m-4'>{product.title}</h1>
            <h2 className='font-light text-sm text-slate-500 m-4'>{product.artistName}</h2>
            <h1 className='font-bold text-xl m-4'>{product.price}</h1>
            <p className='font-light text-sm text-slate-500 m-4'>{product.description}</p>
            <div className='flex justify-stretch'>
                <button className='m-4 border-0 rounded-md text-white bg-black'><Link href={product.link}><div className='mx-4 my-2'>{t("Amazon Link")}</div></Link></button>
            </div>
            </div>
        </div>
        <div className='flex justify-center'>
            <Image
                className="mb-2"
                src={product.image || '/noImage.png'}
                width={500}
                height={500}
                alt="shop image"
            />
        </div>
    </div>
      
  )
}

export default ProductDetails;