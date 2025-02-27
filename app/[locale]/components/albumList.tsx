import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";

export default async function AlbumList({locale}: {locale: string}) {
  const response = await fetch(
    `${process.env.SERVER_PATH}/${process.env.API_PATH}/albums`
    //,
    // {
    //   cache: 'force-cache' // for SSG
    //   cache: 'no-store'    // for SSR
    //   next: { revalidate: 60 } // for ISR
    // }
  );
  if(!response.ok) throw new Error("Failed to GET data");
  const albums = await response.json();
  const lang = await locale;
  const t = await getTranslations('productList');
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-4 auto-rows-[minmax(0,0.9fr)] md:grid-cols gap-24 mt-8 ">
        {albums.map((album: {id: number, title: string, name: string, imgSrc: string} ) => (
            <div  key={album.id} className="bg-white shadow-md rounded-lg transition">
              {/* <Link  href={`/${lang}/albums/${album.id}`} className="h-full grid grid-rows-2 gap-4"> */}
              <div className="h-full grid grid-rows-2 gap-4">
                <div className="row-span-2 overflow-hidden group">
                  <Image 
                    className="mb-2 size-full object-cover group-hover:scale-110 transition duration-500 ease-in opacity-100"
                    src={album.imgSrc || "https://media.istockphoto.com/id/1500807425/vector/image-not-found-icon-vector-design.jpg?s=612x612&w=0&k=20&c=SF3EoL0zSi3XUwFzduMo3xdJFEk8V5IUsGqRocgPEtU="}
                    width={500}
                    height={500}
                    alt="Picture of the author"
                  />
                  <div className="relative h-16 top-[-50%] z-50 opacity-0 transition duration-500 ease-in group-hover:opacity-100">
                    <button className='border-0 text-white bg-slate-200/50 size-full'> <Link href={`/${lang}/albums/${album.id}`}><div className='text-2xl mx-4 my-2'>{t('Details')}</div></Link></button>
                  </div>
                </div>
                <div className="flex flex-col h-24 justify-center">
                  <h3 className="text-center text-lg font-bold mb-2">{album.title}</h3>
                  <h3 className="text-center text-sm text-gray-500">{album.name}</h3>
                </div>
              </div>
              {/* </Link> */}
            </div>
        ))}
      </div>
    </>
  );
}