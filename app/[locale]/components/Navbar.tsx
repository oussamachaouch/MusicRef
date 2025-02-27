import Link from 'next/link'
import Image from 'next/image'
import React from 'react'
import LocaleSwitcher from './localeSwitcher';
import { getTranslations } from 'next-intl/server';

const Navbar = async ({ locale }: {locale: string}) => {
  const t = await getTranslations("Navbar");
  const lang = await locale;
  return (
    <>
      <header className="px-11 py-8 bg-white shadow-sm font-work-sans">
          <nav className='flex justify-between items-center'>
              <Link href="/" className='flex items-end'>
                  <Image src="/logo.png" alt='app logo' width={40} height={50} />
                  <h1>Music Ref</h1>
              </Link>
              <div className='flex items-center gap-16'>
              <button className='m-4 border-0 rounded-md hover:scale-110 transition duration-300 ease-out'><Link href="/"><h1>{t("Home")}</h1></Link></button>
              <button className='m-4 border-0 rounded-md hover:scale-110 transition duration-300 ease-out'><Link href={`/${lang}/shopModule/shop`}><h1>{t("Shop")}</h1></Link></button>
              <button className='m-4 border-0 rounded-md hover:scale-110 transition duration-300 ease-out'><Link href={`/${lang}/about`}><h1>{t("About")}</h1></Link></button>
                <LocaleSwitcher />
              </div>
          </nav>
      </header>
    </>
  );
}

export default Navbar;