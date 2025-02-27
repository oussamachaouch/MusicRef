import Link from 'next/link'
import Image from 'next/image'
import React from 'react';

const Footer = () => {
  return (
    < >
        {/* <div className='fixed bottom-0 w-full'> */}
            <hr className="border-gray-200 dark:border-gray-700 mx-16" />
            <footer className='px-11 py-8 bg-white'>
                <nav className='flex justify-between items-center'>
                    <Link href="/" className='flex items-end'>
                        <Image src="/logo.png" alt='app logo' width={40} height={50} />
                        <h1>Music Ref</h1>
                    </Link>
                    <div className='flex items-center mr-24'>
                        <Link href="https://facebook.com">
                            <Image src="/facebookIcon.png" alt='facebook icon' width={30} height={30} />
                        </Link>
                        <Link href="https://linkedin.com">
                            <Image src="/linkendinIcon.png" alt='linkedin icon' width={30} height={30} />
                        </Link>
                        <Link href="https://youtube.com">
                            <Image src="/youtubeIcon.png" alt='youtube icon' width={30} height={30} />
                        </Link>
                        <Link href="https://instagram.com">
                            <Image src="/instagramIcon.png" alt='instagram icon' width={30} height={30} />
                        </Link>
                    </div>
                </nav>
            </footer>
        {/* </div> */}

    </>
  )
}

export default Footer