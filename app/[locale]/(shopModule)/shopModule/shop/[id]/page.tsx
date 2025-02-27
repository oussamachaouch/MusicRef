import React, { Suspense } from 'react'
import Image from "next/image";
import Link from 'next/link';
import Loading from '@/app/[locale]/loading';
import ProductDetails from '@/app/[locale]/components/productDetails';
import ProductRelated from '@/app/[locale]/components/productRelated';

const page = async ({params}:{params: {id:string}}) => {
  const { id } = await params;
  return (
    <>
      <div key={id}>
          <Suspense fallback={<Loading />}>
            <ProductDetails id={id} />
          </Suspense>
      </div>
      <div className='mx-16'>
        <h1 className='font-bold text-2xl flex' >Related products</h1>
        <Suspense fallback={<Loading />}>
          <ProductRelated id={id} />
        </Suspense>
      </div>
    </>
  )
}

export default page