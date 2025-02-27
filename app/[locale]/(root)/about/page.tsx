import React from 'react';
import Image from "next/image";
import ContactMe from '../../components/contactMe';
import { getTranslations } from 'next-intl/server';

const page = async () => {
  const t = await getTranslations("About");
  return (
    <>
      <div className='grid grid-cols-2 gap-4 mx-32'>
        <div className='flex flex-col justify-center'>
          <h1 className='font-bold text-4xl m-4'>{t("About")}</h1>
          <h2 className='ont-light text-md text-slate-500 m-4'>{t("appDescription")}</h2>
          {/* <p className='m-4'>{t("aboutApp")}</p> */}
          <div className='m-4' dangerouslySetInnerHTML={{__html: t.raw('aboutApp')}} />
          <div className='m-4' dangerouslySetInnerHTML={{__html: t.raw('keyFeatures')}} />
          <ul>
            <li><div className='m-4' dangerouslySetInnerHTML={{__html: t.raw('featureOne')}} /></li>
            <li><div className='m-4' dangerouslySetInnerHTML={{__html: t.raw('featureTwo')}} /></li>
            <li><div className='m-4' dangerouslySetInnerHTML={{__html: t.raw('featureThree')}} /></li>
            <li><div className='m-4' dangerouslySetInnerHTML={{__html: t.raw('featureFour')}} /></li>
          </ul>
        </div>
        <div className='flex justify-center'>
          <Image
            className="mb-2 object-cover"
            src="/nextjs.png"
            width={1500}
            height={1500}
            alt="shop image"
          />
        </div>
        <div>
          <h1 className='font-bold text-4xl m-4'>{t("contactMe")}</h1>
            <ContactMe />
        </div>
      </div>
    </>
    
  )
}

export default page