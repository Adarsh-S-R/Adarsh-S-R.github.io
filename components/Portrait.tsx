import { Photo } from "@/components/Photo";
import { portrait } from "@/lib/photos";

export function Portrait() {
  return <Photo photo={portrait} sizes="92px" priority className="size-23 rounded-full object-cover grayscale" />;
}
