import { useEffect, useRef, useState } from "react";

const LazyImage = ({
  placeholderImg,
  id,
  src,
  alt,
  className,
}: LazyImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!imgRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px",
      }
    );

    observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  const handleLoad = () => setIsLoading(false);

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  return (
    <figure
      className={`${className} overflow-hidden relative min-h-92`}
      id={id}
    >
      <img
        src={placeholderImg}
        alt=""
        className={`absolute z-10 inset-0 size-full object-cover ${
          isLoading || hasError ? "opacity-100" : "opacity-0"
        } transition-opacity duration-300`}
      />

      <img
        ref={imgRef}
        src={shouldLoad ? src : undefined}
        alt={alt}
        className={`z-0 absolute inset-0 size-full object-cover ${
          isLoading ? "opacity-0" : "opacity-100"
        } transition-opacity duration-300`}
        onLoad={handleLoad}
        onError={handleError}
      />
    </figure>
  );
};

export default LazyImage;
