import Image from "next/image";

interface CoverImageProps {
  src: string;
  alt: string;
  /** 화면 위쪽에 바로 보이는 이미지면 true (먼저 불러옴) */
  isPriority?: boolean;
  sizes: string;
  className?: string;
}

/** 16:9 비율로 잘라 보여주는 대표 이미지 */
export function CoverImage({ src, alt, isPriority = false, sizes, className = "" }: CoverImageProps) {
  return (
    <div className={`relative aspect-video overflow-hidden rounded-xl border border-line bg-panel ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={isPriority} className="object-cover" />
    </div>
  );
}
