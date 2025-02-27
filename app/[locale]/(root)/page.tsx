import { Suspense } from "react";
import AlbumList from "../components/albumList";
import Loading from "../loading";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations('HomePage')
  const locale = await getLocale();
  return (
    <>
      <h1 className="text-4xl font-bold">{t('goldenAlbums')}</h1>
      <Suspense fallback={<Loading />}>
        <AlbumList locale={locale} />
      </Suspense>
    </>
  );
}
