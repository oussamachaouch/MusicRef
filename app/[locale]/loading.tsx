import React from 'react'
import Image from "next/image";
import Link from "next/link";

const loading = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 auto-rows-[minmax(0,_1fr)] md:grid-cols gap-28 mt-8 p-8">
        <div className="bg-white shadow-md rounded-lg transition">
          <div className="h-full grid grid-rows-2 gap-4">
          <div className="row-span-2 animate-pulse">
            <Image 
              className="mb-2 size-full object-cover"
              src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png"
              width={500}
              height={500}
              alt="Picture of the author"
            />
          </div>
          <div className="p-4 max-w-sm w-full mx-auto">
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-6 py-1">
                <div className="h-2 bg-slate-300 rounded"></div>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-2 bg-slate-300 rounded col-span-2"></div>
                    <div className="h-2 bg-slate-300 rounded col-span-1"></div>
                  </div>
                  <div className="h-2 bg-slate-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-lg transition">
          <div className="h-full grid grid-rows-2 gap-4">
          <div className="row-span-2 animate-pulse">
            <Image 
              className="mb-2 size-full object-cover"
              src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png"
              width={500}
              height={500}
              alt="Picture of the author"
            />
          </div>
          <div className="p-4 max-w-sm w-full mx-auto">
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-6 py-1">
                <div className="h-2 bg-slate-300 rounded"></div>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-2 bg-slate-300 rounded col-span-2"></div>
                    <div className="h-2 bg-slate-300 rounded col-span-1"></div>
                  </div>
                  <div className="h-2 bg-slate-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-lg transition">
          <div className="h-full grid grid-rows-2 gap-4">
          <div className="row-span-2 animate-pulse">
            <Image 
              className="mb-2 size-full object-cover"
              src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png"
              width={500}
              height={500}
              alt="Picture of the author"
            />
          </div>
          <div className="p-4 max-w-sm w-full mx-auto">
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-6 py-1">
                <div className="h-2 bg-slate-300 rounded"></div>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-2 bg-slate-300 rounded col-span-2"></div>
                    <div className="h-2 bg-slate-300 rounded col-span-1"></div>
                  </div>
                  <div className="h-2 bg-slate-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-lg transition">
          <div className="h-full grid grid-rows-2 gap-4">
          <div className="row-span-2 animate-pulse">
            <Image 
              className="mb-2 size-full object-cover"
              src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png"
              width={500}
              height={500}
              alt="Picture of the author"
            />
          </div>
          <div className="p-4 max-w-sm w-full mx-auto">
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-6 py-1">
                <div className="h-2 bg-slate-300 rounded"></div>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-2 bg-slate-300 rounded col-span-2"></div>
                    <div className="h-2 bg-slate-300 rounded col-span-1"></div>
                  </div>
                  <div className="h-2 bg-slate-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
    </div>
  )
}

export default loading;