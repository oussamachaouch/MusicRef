import React, { Suspense } from 'react';
import ProductList from '@/app/[locale]/components/productList';
import Loading from '@/app/[locale]/loading';
import { useLocale } from 'next-intl';
import shopLogo from '@/public/shopLogo.png';

const Page = () => {
  //await new Promise((resolve) => setTimeout(resolve, 12000));
  const locale = useLocale();
  return (
    <div>
      <div
        className="flex items-center justify-center bg-[linear-gradient(rgb(6_6_6/56%),_rgb(6_6_6/56%)),url('/shopLogo.png')] bg-cover bg-center"
        style={{width: '100%',height: '30rem'}}
      >
        <div className='text-slate-50'>
          <div className='font-bold text-5xl flex justify-center'>Music Shop</div> 
          <div className=''>Find the best and amusing products related to the best produced albums in history</div> 
        </div>
      </div>
      <div className='mt-32'>
        <Suspense fallback={<Loading />}>
          <ProductList locale={locale} />
        </Suspense>
      </div>
    </div>
  )
}

export default Page