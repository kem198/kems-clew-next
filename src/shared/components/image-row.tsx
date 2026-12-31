import { cn } from "@/shared/lib/cn";
import Image from "next/image";

type ImageRowProps = {
  images: string[];
  className?: string;
};

/**
 * 画像を横に並べる
 *
 * 1 枚の時は X の埋め込みと同じくらいの幅 (550px) にする。
 *
 * MDX での使用例:
 *
 * <ImageRow images={["/assets/notes/example/a.webp"]} />
 * <ImageRow images={["/assets/notes/example/a.webp", "/assets/notes/example/b.webp"]} />
 */
export function ImageRow({ images, className }: ImageRowProps) {
  const isSingle = images.length === 1;

  return (
    <div
      className={cn(
        "flex gap-2",
        isSingle && "max-w-[550px]",
        className,
      )}
    >
      {images.map((src, index) => (
        <div key={index} className="flex-1">
          <Image
            src={src}
            alt=""
            width={800}
            height={600}
            className="h-auto w-full"
          />
        </div>
      ))}
    </div>
  );
}
