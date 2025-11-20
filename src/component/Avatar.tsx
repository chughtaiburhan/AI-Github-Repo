import Image from "next/image";
import React, { ImgHTMLAttributes } from "react";

// Allowed sizes
type AvatarSize = "sm" | "md";

// Interface
interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "width" | "height"> {
  src: string;
  size?: AvatarSize;
  className?: string;
  isBordered?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  size = "md",
  className = "",
  isBordered = false,
  ...props
}) => {
  // Make sure dimension is always a number
  const dimension: number = size === "md" ? 64 : 48;

  return (
    <Image
      src={src}
      alt="Avatar"
      width={dimension}   // ✅ number
      height={dimension}  // ✅ number
      className={`rounded-full object-cover ${className}`}
      style={{
        borderWidth: isBordered ? 2 : 0,
        borderStyle: isBordered ? "solid" : undefined,
        borderColor: isBordered ? "#6B7280" : undefined,
      }}
      {...props}
    />
  );
};

export default Avatar;
