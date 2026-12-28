import type { ReactNode } from "react";
import {
  isLaunchLink,
  launchLinks,
  type SocialPlatform,
  type Store,
} from "../launch-config";

export function StoreBadge({
  platform,
  children,
}: {
  platform: Store;
  children: ReactNode;
}) {
  const url = launchLinks.stores[platform];
  const available = isLaunchLink(url);
  const isIos = platform === "ios";
  const store = isIos ? "App Store" : "Google Play";
  const label = available
    ? isIos
      ? "Download on the"
      : "Get it on"
    : isIos
      ? "Coming soon on the"
      : "Coming soon on";

  return (
    <a
      className="badge"
      href={available ? url : "#get"}
      target={available ? "_blank" : undefined}
      rel={available ? "noopener" : undefined}
      aria-label={available ? label + " " + store : store + ", coming soon"}
    >
      {children}
      <span>
        <small>{label}</small>
        <b>{store}</b>
      </span>
    </a>
  );
}

export function SocialLink({
  platform,
  label,
  children,
}: {
  platform: SocialPlatform;
  label: string;
  children: ReactNode;
}) {
  const url = launchLinks.socials[platform];
  if (!isLaunchLink(url)) {
    return (
      <a
        role="link"
        aria-disabled="true"
        aria-label={label}
        title="Coming soon"
      >
        {children}
      </a>
    );
  }
  return (
    <a href={url} target="_blank" rel="noopener" aria-label={label}>
      {children}
    </a>
  );
}
