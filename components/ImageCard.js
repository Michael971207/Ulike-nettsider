import Link from "next/link";

export default function ImageCard({
  src,
  alt,
  badge,
  title,
  text,
  href,
  className = "",
}) {
  const content = (
    <article className={`image-card ${className}`.trim()}>
      <div className="image-card-media">
        {src ? (
          <img src={src} alt={alt || title || "Image card"} />
        ) : (
          <div className="image-card-media image-card-placeholder">
            <span>{title ? title.charAt(0) : "B"}</span>
          </div>
        )}
        <div className="image-card-overlay" />
      </div>

      <div className="image-card-content">
        {badge ? <span className="section-badge">{badge}</span> : null}
        {title ? <h3>{title}</h3> : null}
        {text ? <p>{text}</p> : null}
      </div>
    </article>
  );

  if (href) {
    const external = href.startsWith("http");

    return external ? (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="image-card-link"
      >
        {content}
      </a>
    ) : (
      <Link href={href} className="image-card-link">
        {content}
      </Link>
    );
  }

  return content;
}