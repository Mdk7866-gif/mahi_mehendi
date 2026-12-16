'use client';

import Image, { type ImageProps } from 'next/image';

const cloudinaryUpload = /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//;

type CloudinaryImageProps = Omit<ImageProps, 'loader' | 'quality' | 'sizes' | 'unoptimized'> & {
  thumbnail?: boolean;
};

export default function CloudinaryImage({ src, alt, thumbnail = false, ...props }: CloudinaryImageProps) {
  // Use the same thumbnail URL across devices and pages to reuse one Cloudinary variant.
  const imageSrc = thumbnail && typeof src === 'string'
    ? src.replace(cloudinaryUpload, '$&c_limit,w_480,q_75,f_webp/')
    : src;

  return <Image {...props} src={imageSrc} alt={alt} unoptimized />;
}
