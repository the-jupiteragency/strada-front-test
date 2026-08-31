import NextImage, { type ImageProps as NextImageProps } from "next/image";
import type { StaticImageData } from "next/image";

// S3 images use pre-signed URLs (X-Amz-Signature) that are tied to a specific
// requester IP/time window. When Next.js Image Optimization re-fetches the URL
// from its own server process, the AWS signature check fails → 403.
// Solution: skip Next.js image optimization for pre-signed S3 URLs so the
// browser requests the image directly from S3 without any server-side proxy.
const S3_SIGNED_PARAM = "X-Amz-Signature";

function isSignedS3Url(src: string | StaticImageData | undefined): boolean {
  if (!src || typeof src !== "string") return false;
  return src.includes(S3_SIGNED_PARAM);
}

export default function Image(props: NextImageProps) {
  const unoptimized = isSignedS3Url((props as any).src);
  return <NextImage {...props} unoptimized={unoptimized} />;
}
