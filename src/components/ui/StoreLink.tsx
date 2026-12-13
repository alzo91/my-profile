import { Apple, Globe, Smartphone } from "lucide-react";
import { ButtonLink } from "./Button";

export type Store = "googlePlay" | "appStore" | "web";

const meta: Record<Store, { label: string; Icon: typeof Globe }> = {
  googlePlay: { label: "Google Play", Icon: Smartphone },
  appStore: { label: "App Store", Icon: Apple },
  web: { label: "Web", Icon: Globe },
};

/**
 * Outline store button with a generic glyph (not official badges).
 * `appName` builds the accessible label, e.g. "Fieldy on Google Play" (R-07 AC7).
 */
export function StoreLink({
  store,
  href,
  appName,
  onWord,
  newTabLabel,
}: {
  store: Store;
  href: string;
  appName: string;
  /** "no" (pt) / "on" (en). */
  onWord: string;
  newTabLabel: string;
}) {
  const { label, Icon } = meta[store];
  return (
    <ButtonLink
      href={href}
      external
      variant="secondary"
      className="min-h-9 px-3 py-1.5 text-xs"
      aria-label={`${appName} ${onWord} ${label} (${newTabLabel})`}
    >
      <Icon aria-hidden className="size-3.5" strokeWidth={1.5} />
      {label}
    </ButtonLink>
  );
}
