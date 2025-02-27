import React from 'react';
import Image from "next/image";
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

const ProductRelated = async ({id}:{id: string}) => {
    const response2 = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/products`);
    if(!response2.ok) throw new Error("Failed to GET data");
    const products = await response2.json();
    const response = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/products/${id}`);
    if(!response.ok) throw new Error("Failed to GET data");
    const currentProduct = await response.json();
    const locale = await getLocale();
    return (
    <>
        <div  className='grid grid-cols-4 gap-8 mt-8'>
            {products.map((product: {id: number ,artistName: string ,title: string ,description: string ,price: string, image: string},index: number) => (
              (product.id !== currentProduct.id && product.artistName === currentProduct.artistName) &&
                <div key={product.id} className='p-3'>
                    <Link href={`/${locale}/shopModule/shop/${product.id}`} className='h-full grid grid-rows-2 gap-4'>
                        <div className='row-span-2'>
                            <Image
                                className="mb-2 object-cover"
                                src={product.image || '/noImage.png'}
                                width={200}
                                height={300}
                                alt="shop image"
                            />
                        </div>
                        <div className="flex flex-col h-36 justify-center order-last">
                            <p className='font-bold text-xl my-4'>{product.title}</p>
                            <p className='font-light text-sm text-slate-500 my-4'>{product.description}</p>
                            <h1 className='font-bold my-4'>{product.price}</h1>
                        </div>
                    </Link>
                </div>
            ))}
        </div>
    </>
    )
}

export default ProductRelated;