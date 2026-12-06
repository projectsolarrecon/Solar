import SEO from "../components/SEO";
import { useAnalyticsPreference } from "../components/GoogleAnalytics";
import { hasPrivacySignal, isProduction, setPreference } from "../utils/analytics";

export default function PrivacyPolicy() {
  const preference = useAnalyticsPreference();
  const blocked = hasPrivacySignal();
  return (
    <div className="bg-white text-slate-800">
      <SEO title="Privacy & Analytics Settings | The SOLAR Project" description="Learn how SOLAR handles optional website analytics, communications and privacy preferences." />
      <article className="max-w-3xl mx-auto px-5 py-12 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Privacy &amp; Analytics Settings</h1>
          <p>Access to SOLAR's public information does not require an account or an agreement to analytics. You can turn optional measurement off at any time.</p>
        </header>
        <section aria-labelledby="analytics-settings" className="rounded-lg border border-slate-300 bg-slate-50 p-5 space-y-3">
          <h2 id="analytics-settings" className="text-xl font-semibold">Your analytics preference</h2>
          <p role="status">{blocked ? "Analytics disabled by your browser privacy signal." : !isProduction() ? "Analytics is disabled on this development or preview site." : preference === "default-enabled" ? "Optional analytics enabled by default for this visit." : preference === "granted" ? "Optional analytics allowed." : preference === "denied" ? "Optional analytics declined." : preference === "pending" ? "Checking the applicable regional analytics setting." : "Optional analytics not enabled."}</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={!isProduction()} onClick={() => setPreference("denied")} className="rounded border border-slate-600 px-4 py-2 font-semibold">Decline analytics</button>
            <button type="button" disabled={blocked || !isProduction()} onClick={() => setPreference("granted")} className="rounded border border-slate-600 px-4 py-2 font-semibold disabled:opacity-50">Allow analytics</button>
          </div>
          <p className="text-sm">Your choice is stored in this browser when storage is available. You can change it here at any time. We honor Global Privacy Control and Do Not Track signals.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Optional measurement</h2>
          <p>SOLAR uses Google Analytics 4 to understand website traffic and the usefulness of published content. Analytics is enabled by default for visitors whose approximate network location is in the United States, unless they decline or send a supported browser privacy signal. For visitors outside the United States, or when the regional setting cannot be determined, analytics remains off unless they choose to allow it. Google may process browser and device information, approximate location, identifiers stored in cookies (configured to expire after 60 days without renewal), page activity and referral information. This is not anonymous browsing.</p>
          <p>To determine the regional setting, our hosting provider Netlify uses approximate country information from the network request. The policy response contains only the applicable analytics mode; we do not request GPS access or send this location check to Google Analytics. Network location can be inaccurate.</p>
          <p>Our measurement design limits page URLs to known public paths, removes query strings and fragments from page-view reporting, and uses restricted referrer information. We measure selected interactions, including categorized search demand and result counts, resource and share actions, reading progress, form stages, and predefined advocacy topics and actions. Search text is classified locally into predefined categories; raw queries, form answers, personal case details, visitor perspectives and advocacy draft text are not intentionally sent to Google Analytics. We do not use this measurement for personalized advertising.</p>
          <p>Declining analytics does not restrict access to resources. Declining or withdrawing your permission prevents future collection by our optional tag, but does not delete information previously collected.</p>
          <p><a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites that use its services</a></p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Communications and submissions</h2>
          <p>When you voluntarily contact SOLAR, request resources or subscribe, we receive the information you provide to handle that request. Website forms are processed through our hosting provider, Netlify. Email and other service providers may process communications as needed to deliver those services. Please do not submit sensitive records or unnecessary identifying information. Contacting SOLAR does not establish an attorney-client relationship.</p>
          <p>Our hosting provider may process technical request information for site operation and security, including when optional analytics is declined. External links have their own privacy practices.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Privacy questions</h2>
          <p>To ask about information you have submitted, or to request correction or deletion where possible, contact <a className="underline break-all" href="mailto:projectsolarrecon@gmail.com">projectsolarrecon@gmail.com</a>.</p>
        </section>
      </article>
    </div>
  );
}
