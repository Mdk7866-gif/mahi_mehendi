'use client';

import Image, { type ImageLoaderProps, type ImageProps } from 'next/image';

const cloudinaryUpload = /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//;

function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  const transformation = `c_limit,w_${width},q_${quality ?? 'auto'},f_auto`;
  return src.replace(cloudinaryUpload, (prefix) => `${prefix}${transformation}/`);
}

export default function CloudinaryImage({ src, alt, unoptimized, ...props }: Omit<ImageProps, 'loader'>) {
  const isCloudinaryImage = typeof src === 'string' && cloudinaryUpload.test(src);

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      loader={cloudinaryLoader}
      unoptimized={unoptimized || !isCloudinaryImage}
    />
  );
}
