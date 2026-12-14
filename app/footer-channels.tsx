import { T } from "./language";
import styles from "./footer-channels.module.css";

// These are previews only. Add anchors once the official URLs are available.
const channels = {
  LinkedIn: (
    <path
      fillRule="evenodd"
      d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2Zm1 8v9h3v-9Zm1.5-5a1.65 1.65 0 1 0 .01 3.3A1.65 1.65 0 0 0 6.5 5ZM10 10v9h3v-4.7c0-2.7 3.2-2.9 3.2 0V19H19v-5.6c0-4.5-4.5-4.3-6.1-2.4v-1Z"
    />
  ),
  Facebook: (
    <path d="M22 12a10 10 0 1 0-11.6 9.87v-7H8v-2.9h2.4V9.8c0-2.5 1.5-3.9 3.8-3.9l2.25.2v2.5H15c-1.2 0-1.55.75-1.55 1.55V12h2.8l-.45 2.9h-2.35v7A10 10 0 0 0 22 12Z" />
  ),
  Instagram: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
      </g>
      <circle cx="17.5" cy="6.6" r="1.15" />
    </>
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M12 4.6c-8.9 0-10.6 0-10.6 7.4S3.1 19.4 12 19.4 22.6 19.4 22.6 12 20.9 4.6 12 4.6ZM10 8.7v6.6l5.7-3.3Z"
    />
  ),
  WhatsApp: (
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="M3 21l1.3-4.7A9 9 0 1 1 7.7 20Z"
      />
      <path d="M8 7c.4-.3 1.1-.4 1.4.1l1.2 2.5c.2.5-.6 1.2-1 1.7.7 1.5 1.8 2.6 3.4 3.2l1.2-1.4c.3-.3.6-.3.9-.1l2.3 1.1c.6.3.1 1.6-.3 2.1-2.8 3.6-13.9-5.6-9.1-9.2Z" />
    </>
  ),
};

function Play() {
  return (
    <svg viewBox="0 0 26 28" aria-hidden="true">
      <path fill="#44c5f6" d="M2 1v26l13-13z" />
      <path fill="#35d18b" d="M2 1l13 13 4-4z" />
      <path fill="#ffca34" d="M15 14l4-4 6 3.3q1.2.7 0 1.4L19 18z" />
      <path fill="#ff5252" d="M2 27l13-13 4 4z" />
    </svg>
  );
}

function Apple() {
  return (
    <svg viewBox="0 0 24 26" fill="currentColor" aria-hidden="true">
      <path d="M17.4.3c.2 3-2.1 6-5.1 6.1-.3-2.8 2.3-5.9 5.1-6.1ZM21.7 9.1c-3.5 2-3.7 7.2.6 9.2-1.2 3.4-3.5 7.1-5.7 7.1-1.5 0-2.4-1-4.3-1s-3 1-4.3 1C5 25.4.5 17.8 1.6 12c.7-3.4 3.3-5.5 6.3-5.5 1.6 0 3.2 1.2 4.3 1.2s3.1-1.3 5-1.2c1.9.1 3.4 1 4.5 2.6Z" />
    </svg>
  );
}

export function StoreBadges() {
  return (
    <div>
      <h3>
        <T>Download the app</T>
      </h3>
      <div className={styles.stores} lang="en">
        <span className={styles.badge}>
          <Play />
          <span>
            <small>GET IT ON</small>Google Play
          </span>
        </span>
        <span className={styles.badge}>
          <Apple />
          <span>
            <small>Download on the</small>App Store
          </span>
        </span>
      </div>
    </div>
  );
}

export function SocialIcons() {
  return (
    <div>
      <h3>
        <T>Social media</T>
      </h3>
      <div className={styles.social}>
        {Object.entries(channels).map(([name, icon]) => (
          <span key={name} title={name}>
            <svg
              role="img"
              aria-label={name}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              {icon}
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
