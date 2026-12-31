import { Image } from "lucide-react";
import { siteImages, type ImageKey } from "../../config/images";

export function SiteImage({
  image,
  className = "",
  priority = false,
}: {
  image: ImageKey;
  className?: string;
  priority?: boolean;
}) {
  const slot = siteImages[image];
  return (
    <div
      className={`site-image ${slot.src !== null ? "has-image" : ""} ${className}`}
      style={{ aspectRatio: slot.ratio }}
      data-image-id={slot.id}
    >
      {slot.src !== null ? (
        <img
          src={slot.src}
          alt={slot.alt}
          width={Number(slot.dimensions.split(" × ")[0])}
          height={Number(slot.dimensions.split(" × ")[1])}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      ) : (
        <div className="image-placeholder">
          <span className="image-corner" aria-hidden="true">
            {slot.id}
          </span>
          <div className="image-placeholder-copy">
            <Image size={27} strokeWidth={1} aria-hidden="true" />
            <p className="image-label">INSERT IMAGE HERE — {slot.id}</p>
            <p className="image-subject">{slot.subject}</p>
            <p className="image-detail">
              {slot.page} · {slot.section}{" "}
              <span>
                Recommended {slot.ratio.replace(" / ", ":")} · {slot.dimensions}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
