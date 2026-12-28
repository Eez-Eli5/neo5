import { AppBadges } from "./app-badges";
import { LaunchUpdates } from "./launch-updates";
import { WhatsAppLink } from "./whatsapp-link";
import { isLaunchLink, launchLinks } from "../launch-config";

export function GetTheApp({
  showLaunchUpdates = false,
}: {
  showLaunchUpdates?: boolean;
}) {
  return (
    <section className="band" id="get" aria-labelledby="get-title">
      <div className="wrap">
        <div>
          <h2 id="get-title">Start your <span className="brand-inline">neo<span className="brand-digit">5</span></span> journey.</h2>
          <p>Coming soon to the App Store and Google Play.</p>
          <AppBadges />
          {showLaunchUpdates && <LaunchUpdates />}
          <WhatsAppLink
            url={isLaunchLink(launchLinks.whatsapp) ? launchLinks.whatsapp : ""}
          />
        </div>
        <img className="neo" src="/images/neo-cheering.webp" alt="" />
      </div>
    </section>
  );
}
