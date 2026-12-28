export type Store = "ios" | "android";
export type SocialPlatform = "instagram" | "tiktok" | "linkedin" | "x";

// Add the official HTTPS destinations here when they are ready for launch.
export const launchLinks: {
  stores: Record<Store, string>;
  socials: Record<SocialPlatform, string>;
  whatsapp: string;
} = {
  stores: { ios: "", android: "" },
  socials: { instagram: "", tiktok: "", linkedin: "", x: "" },
  whatsapp: "",
};

export function isLaunchLink(url: string) {
  return /^https:\/\//i.test(url);
}
