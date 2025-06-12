import React from 'react';
import Image from "next/image";
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

const ProductList = async ({locale}: {locale: string}) => {
  const response = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/products`);
  if(!response.ok) throw new Error("Failed to GET data");
  const products = await response.json();
  const lang = await locale;
  const t = await getTranslations('productList');
  return (
    <>
        {products.map((product: {id: number,link: string,title: string,description: string, image: string },index: number) => (
          <div key={product.id} className='grid grid-cols-2 gap-4 my-16'>
            <div className={`flex justify-center items-center m-16 ${(index % 2 !== 0) && 'order-last'}`}>
              <div>
                <p className='font-bold text-2xl m-4'>{product.title}</p>
                <p className='font-light text-sm text-slate-500 m-4'>{product.description}</p>
                <div className='flex'>
                  <button className='m-4 border-0 rounded-md text-white bg-black hover:scale-110 transition duration-300 ease-out'> <Link href={`/${lang}/shopModule/shop/${product.id}`}><div className='mx-4 my-2'>{t('Details')}</div></Link></button>
                  <button className='m-4 border-0 rounded-md text-white bg-black hover:scale-110 transition duration-300 ease-out'><Link href={product.link}><div className='mx-4 my-2'>{t('Amazon Link')}</div></Link></button>
                </div>
              </div>
            </div>
            <div className='flex justify-center'>
              <Image
                className="mb-2 object-contain hover:scale-110 transition duration-500 ease-in"
                src={product.image || '/noImage.png'}
                width={300}
                height={300}
                alt="shop image"
              />
            </div>
          </div>
        ))}
    </>
      
  )
}

export default ProductList;