'use client'

import {FC, useState} from "react";
import {ProjectImage} from "~/types/project.types";
import Image from "next/image";
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from "~/components/ui/carousel";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface PhotoCollageProps {
  images: ProjectImage[]
  fallbackAlt: string
}

const PhotoCollage: FC<PhotoCollageProps> = ({images, fallbackAlt}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const coverImage = images.find(img => img.isCover) ?? images[0]

  return (
    <section className="flex flex-col gap-4">
      <div
        className="relative w-full aspect-video rounded-xl overflow-hidden cursor-zoom-in border bg-muted shadow-sm group"
        onClick={() => setLightboxIndex(images.findIndex(img => img.id === coverImage.id))}
      >
        <Image
          src={coverImage?.imageUrl ?? '/placeholder.jpg'}
          alt={coverImage?.alt ?? fallbackAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      <Carousel
        opts={{align: "start", dragFree: true}}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {images.map((img, index) => {
            return (
              <CarouselItem key={img.id} className="pl-2 md:pl-4 basis-1/4 sm:basis-1/5">
                <button
                  type="button"
                  className="w-full aspect-[4/3] relative rounded-lg overflow-hidden cursor-zoom-in "
                  onClick={() => setLightboxIndex(index)}
                >
                  <Image
                    src={img.imageUrl}
                    alt={img.alt ?? `Thumbnail ${index}`}
                    fill
                    className="object-cover"
                    sizes="20vw"
                  />
                </button>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <div className="hidden sm:block">
          <CarouselPrevious className="left-0.5 h-8 w-8" />
          <CarouselNext className="right-0.5 h-8 w-8" />
        </div>
      </Carousel>

      {lightboxIndex !== null && (
        <Lightbox
          open
          index={lightboxIndex}
          close={() => setLightboxIndex(null)}
          slides={images.map(img => ({src: img.imageUrl, alt: img.alt ?? fallbackAlt}))}
        />
      )}
    </section>
  );
};

export default PhotoCollage;