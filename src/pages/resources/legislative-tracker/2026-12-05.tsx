import type { ReactNode } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../../../components/SEO";
import ShareBar from "../../../components/solar/ShareBar";

/**
 * LegislativeTrackerMonthlyGoldenTemplate_LOCKED.tsx
 *
 * This is the approved structural scaffold for all future monthly
 * Legislative Tracker pages. The template is not inspiration; it is
 * the required layout. Replace month-specific content/data only.
 *
 * Based on approved live preview:
 * src/pages/resources/legislative-tracker/2099-01-02.tsx
 */

type ChipSet = {
  movement: string[];
  impact: string[];
  risk: string[];
};

type Source = {
  label: string;
  href: string;
  kind: "official" | "supplemental";
  type: string;
};

type ActionLink = {
  title: string;
  why: string;
  label: string;
  href: string;
  message: string;
};

type Development = {
  id: number;
  group: string;
  title: string;
  jurisdiction: string;
  date: string;
  summary: string;
  tone: "rose" | "amber" | "emerald" | "indigo";
  changed: ReactNode[];
  matters: ReactNode[];
  analysis: ReactNode[];
  watch: ReactNode[];
  chips: ChipSet;
  tags: string[];
  sources: Source[];
  action?: ActionLink;
};

type Metric = {
  label: string;
  value: string;
  body: string;
};

type WatchItemData = {
  title: string;
  posture: string;
  why: string;
  next: string[];
};

const slug = "2026-12-05";
const canonicalUrl = `https://thesolarproject.org/resources/legislative-tracker/${slug}`;

const tones = {
  rose: "border-rose-200 bg-rose-50 text-rose-950",
  amber: "border-amber-200 bg-amber-50 text-amber-950",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-950",
  indigo: "border-indigo-200 bg-indigo-50 text-indigo-950",
};

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/70 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-900 shadow-sm">
      {children}
    </span>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
    >
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-black tracking-tight text-slate-950">
        {title}
      </h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function InternalLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 hover:text-slate-700"
    >
      {children}
    </Link>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-4 hover:text-amber-950"
    >
      {children}
    </a>
  );
}

function MetricCard({ metric }: { metric: Metric }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-500">
        {metric.label}
      </p>
      <p className="mt-2 text-3xl font-black tracking-tight text-slate-950">
        {metric.value}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{metric.body}</p>
    </div>
  );
}

function ChipGroup({ title, labels }: { title: string; labels: string[] }) {
  return (
    <div>
      <p className="text-[11px] font-black uppercase tracking-[0.18em] text-indigo-700">
        {title}
      </p>
      <div className="mt-1 flex flex-wrap gap-2">
        {labels.map((label) => (
          <span
            key={label}
            className="rounded-full border border-indigo-200 bg-white px-2.5 py-1 text-xs font-bold text-indigo-800"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function SolarAnalysis({ chips, children }: { chips: ChipSet; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">
        SOLAR analysis
      </p>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <ChipGroup title="Movement" labels={chips.movement} />
        <ChipGroup title="Impact" labels={chips.impact} />
        <ChipGroup title="Risk / opportunity" labels={chips.risk} />
      </div>
      <div className="mt-3 space-y-2 text-sm leading-6 text-indigo-950">
        {children}
      </div>
    </div>
  );
}

function ContentBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
        {title}
      </p>
      <div className="mt-1 space-y-2 text-sm leading-6 text-slate-800">
        {children}
      </div>
    </div>
  );
}

function SourcePill({ source }: { source: Source }) {
  const official = source.kind === "official";

  return (
    <a
      href={source.href}
      target="_blank"
      rel="noreferrer"
      title={source.type}
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold underline underline-offset-2 ${
        official
          ? "border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100"
          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
      }`}
    >
      {source.label} ↗
    </a>
  );
}

function CopyButton({
  copied,
  onCopy,
}: {
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800"
    >
      {copied ? "Copied!" : "Copy message"}
    </button>
  );
}

function DevelopmentCard({
  development,
  copiedId,
  onCopy,
}: {
  development: Development;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const actionId = `development-${development.id}`;

  return (
    <article className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${tones[development.tone]}`}
        >
          {development.group}
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
          {development.jurisdiction}
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
          {development.date}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-black leading-snug text-slate-950">
        {development.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        {development.summary}
      </p>

      <div className="mt-4 grid gap-3">
        <ContentBox title="What changed">
          {development.changed.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
        </ContentBox>

        <ContentBox title="Why it matters">
          {development.matters.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
        </ContentBox>

        <SolarAnalysis chips={development.chips}>
          {development.analysis.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
        </SolarAnalysis>

        <ContentBox title="What to watch">
          <ul className="list-disc space-y-1 pl-5">
            {development.watch.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </ContentBox>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {development.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {development.sources.map((source) => (
          <SourcePill key={source.href} source={source} />
        ))}
      </div>

      {development.action && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-sm font-black text-slate-950">
            {development.action.title}
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-700">
            {development.action.why}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton
              copied={copiedId === actionId}
              onCopy={() => onCopy(actionId, development.action!.message)}
            />
            <a
              href={development.action.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {development.action.label} ↗
            </a>
          </div>
        </div>
      )}
    </article>
  );
}

function ActionCard({
  action,
  copied,
  onCopy,
}: {
  action: ActionLink;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="font-black text-slate-950">{action.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">{action.why}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <CopyButton copied={copied} onCopy={onCopy} />
        <a
          href={action.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          {action.label} ↗
        </a>
      </div>
    </div>
  );
}

function WatchItem({ item }: { item: WatchItemData }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="font-black text-slate-950">{item.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        <span className="font-bold text-slate-900">Current posture:</span>{" "}
        {item.posture}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        <span className="font-bold text-slate-900">Why it matters:</span>{" "}
        {item.why}
      </p>
      <div className="mt-2 text-sm leading-6 text-slate-700">
        <span className="font-bold text-slate-900">Watch next:</span>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {item.next.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Replace all dummy data below with the approved monthly handoff.
 */

const metrics: Metric[] = [{
label: "Key Developments",
value: "16 + 1",
body: "Sixteen in-window developments, plus one separately dated housing-policy context item."
},
{
label: "Dominant Posture",
value: "Mixed",
body: "Courts narrowed or preserved existing protections while two Oklahoma laws took effect and 2027 proposals emerged."
},
{
label: "Rights / Relief Counterpoint",
value: "3",
body: "Michigan's procedural and retroactivity protections, and a federal SORNA relief order in Utah."
},
{
label: "Action Paths",
value: "3",
body: "Two focused Texas advocacy asks and a Montana bill-tracking path."
}];

const developments: Development[] = [{
id: 1,
group: "Courts & Rights",
title: "Tennessee: appeals court reverses protections against retroactive registration",
jurisdiction: "Sixth Circuit · Tennessee",
date: "November 13, 2026",
summary: "Eight plaintiffs lost important lower-court protections, but the panel did not decide whether all geographical restrictions are constitutional.",
tone: "rose",
changed: [<><ExternalLink href={"https://www.govinfo.gov/content/pkg/USCOURTS-ca6-25-06122/pdf/USCOURTS-ca6-25-06122-0.pdf"}>{"John Doe #1 v. Lee"}</ExternalLink>{" (No. 25-6122) reversed the district court's conclusion that Tennessee's regime was unconstitutional retroactive punishment as applied to eight people whose conduct preceded the original 1995 registry. The appellate panel held the challenged offense classifications, including publicly displayed designations, were not punitive for ex post facto purposes."}</>,
"The court separately held that the plaintiffs lacked standing against the Tennessee Bureau of Investigation director over geographical restrictions because other officials enforce them. Those claims were to be dismissed without prejudice, not rejected on their merits."],
matters: ["For the eight plaintiffs, the decision takes away the protection of a broad district-court injunction. For other Tennessee registrants, it narrows one route to challenge retroactive classifications and underscores how important the identity of the enforcement defendant can be.",
"Families navigating restrictions experience them in combination: where a person can live, work and go, alongside reporting and public disclosure. A ruling addressing discrete statutory provisions does not resolve every part of that lived experience."],
analysis: ["This is negative movement because existing judicial protection was reversed, not because Tennessee enacted a new law this month. The court's standing ruling should not be mistaken for a substantive endorsement of every restriction.",
"SOLAR's concern is that constitutional analysis can become disconnected from the cumulative burdens a registration system places on an individual and household."],
watch: ["Watch for rehearing or further appellate review and properly directed challenges to geographical restrictions."],
chips: {
movement: ["Negative movement"],
impact: ["Retroactivity concern",
"Rights concern"],
risk: ["Litigation risk",
"Watch closely"]
},
tags: ["Tennessee",
"retroactivity",
"standing"],
sources: [{
label: "Sixth Circuit opinion",
href: "https://www.govinfo.gov/content/pkg/USCOURTS-ca6-25-06122/pdf/USCOURTS-ca6-25-06122-0.pdf",
kind: "official",
type: "Published appellate opinion"
}]
},
{
id: 2,
group: "Courts & Rights",
title: "Michigan: due-process protection survives, broader classification challenges fail",
jurisdiction: "Sixth Circuit · Michigan",
date: "November 13, 2026",
summary: "An important procedural win for people with non-Michigan convictions came alongside limits on broader challenges to the registry.",
tone: "amber",
changed: [<><ExternalLink href={"https://www.govinfo.gov/content/pkg/USCOURTS-ca6-25-01413/pdf/USCOURTS-ca6-25-01413-0.pdf"}>{"Doe v. Whitmer"}</ExternalLink>{" (Nos. 25-1413/1414) affirmed the finding that Michigan's processes for determining registration and tier placement for people with non-Michigan convictions violate procedural due process. It also upheld offense-based tiers and removal-eligibility restrictions against the constitutional challenges at issue."}</>,
"The panel rejected the challenged vagueness claims involving education, employment and vehicle reporting, and remanded retroactivity and related plea-agreement claims for consideration of mootness after intervening Michigan Supreme Court rulings."],
matters: ["A person moving from another jurisdiction can face a new registration term or classification even without a new offense. Meaningful notice and a chance to contest that determination matter when the consequences can last for decades.",
"The ruling does not require statewide individualized risk assessment, nor does its remand automatically restore registration for people already removed under state-court decisions."],
analysis: ["Mixed movement reflects a concrete procedural protection alongside continued categorical barriers to relief. A fair procedure is valuable, but it is not the same as a fair classification standard.",
"The enduring policy question is whether offense labels alone justify ongoing burdens that bear little relationship to a person's current circumstances."],
watch: ["Monitor Michigan State Police procedures for non-Michigan convictions and the district court's remand."],
chips: {
movement: ["Mixed movement"],
impact: ["Due-process concern",
"Relief exclusion"],
risk: ["Implementation risk",
"Watch closely"]
},
tags: ["Michigan",
"classification",
"interstate registration"],
sources: [{
label: "Sixth Circuit opinion",
href: "https://www.govinfo.gov/content/pkg/USCOURTS-ca6-25-01413/pdf/USCOURTS-ca6-25-01413-0.pdf",
kind: "official",
type: "Published appellate opinion"
}]
},
{
id: 3,
group: "Courts & Rights",
title: "Michigan: mandatory in-person reporting is not a Fourth Amendment seizure",
jurisdiction: "Sixth Circuit · Michigan",
date: "November 13, 2026",
summary: "The panel rejected a distinct constitutional theory for challenging compulsory registration visits.",
tone: "indigo",
changed: [<><ExternalLink href={"https://law.justia.com/cases/federal/appellate-courts/ca6/25-1415/25-1415-2026-11-13.html"}>{"John Does v. Michigan State Police"}</ExternalLink>{" (No. 25-1415) affirmed dismissal of a challenge to three mandatory in-person reporting requirements. The court held the requirements did not constitute seizures within the meaning of the Fourth Amendment even though noncompliance can trigger criminal penalties."}</>,
"The case addressed the seizure theory, not whether every reporting obligation is reasonable under every constitutional provision."],
matters: ["In-person reporting takes time away from work and caregiving and can be particularly onerous for people without reliable transportation or with disabilities. The ruling forecloses this particular constitutional route to reducing those burdens."],
analysis: ["Neutral movement denotes preservation of existing duties, not approval of their practical burden. Policymakers can still ask whether routine personal appearances are necessary or whether less disruptive reporting methods would accomplish the same objective."],
watch: ["Watch for challenges under other constitutional theories and legislative proposals for remote verification."],
chips: {
movement: ["Neutral movement"],
impact: ["Compliance burden",
"Rights concern"],
risk: ["Court limitation"]
},
tags: ["Michigan",
"reporting",
"Fourth Amendment"],
sources: [{
label: "Sixth Circuit opinion (court text via Justia)",
href: "https://law.justia.com/cases/federal/appellate-courts/ca6/25-1415/25-1415-2026-11-13.html",
kind: "official",
type: "Appellate opinion reproduced by Justia"
}]
},
{
id: 4,
group: "Courts & Rights",
title: "Michigan Supreme Court reinforces the bar on retroactive registration",
jurisdiction: "Michigan Supreme Court",
date: "November 20, 2026",
summary: "The state high court applied its earlier constitutional ruling to another individual case.",
tone: "emerald",
changed: [<>{"In "}<ExternalLink href={"https://www.michbar.org/Portals/0/opinions/supreme/2026/112026/86869.pdf"}>{"People v. Montgomery"}</ExternalLink>{" (No. 169267), the Michigan Supreme Court reversed the Court of Appeals and vacated the inconsistent portion of a trial-court order. Applying Michigan's 2021 registration law to the defendant's 2005 conduct constituted unconstitutional retroactive punishment."}</>,
"The order reaffirmed that the 2021 law cannot be applied to people whose qualifying conduct preceded the 2011 amendments and rejected severance or revival of previous versions as a remedy."],
matters: ["This is a concrete illustration of earlier constitutional holdings reaching individual cases. For affected households, removal from an unlawfully imposed regime can mean fewer recurring compliance demands and less exposure to public registration.",
"Eligibility turns on the relevant conduct and legal history, not simply on the date a person was added to the registry."],
analysis: ["Positive movement reflects actual relief in an individual case and continued application of the state court's retroactivity protections. It is a reminder that constitutional limits must translate into workable administrative outcomes."],
watch: ["Watch lower-court proceedings and implementation for people with multiple convictions or disputed offense dates."],
chips: {
movement: ["Positive movement"],
impact: ["Relief expansion",
"Retroactivity protection"],
risk: ["Implementation risk"]
},
tags: ["Michigan",
"retroactivity",
"removal"],
sources: [{
label: "Certified Michigan Supreme Court order",
href: "https://www.michbar.org/Portals/0/opinions/supreme/2026/112026/86869.pdf",
kind: "official",
type: "Court order hosted by State Bar of Michigan"
}]
},
{
id: 5,
group: "Courts & Rights",
title: "Florida: statewide constitutional challenge is split by federal district",
jurisdiction: "Northern District of Florida",
date: "November 20, 2026",
summary: "The case remains alive, but litigation over the combined burden of state and local restrictions now faces additional procedural obstacles.",
tone: "indigo",
changed: [<>{"In "}<ExternalLink href={"https://floridaactioncommittee.org/wp-content/uploads/2026/11/246Order-On-Motions.pdf"}>{"Florida Action Committee v. Keefe"}</ExternalLink>{" (No. 4:26-cv-00388-MW-MJF), Judge Mark Walker dismissed local defendants outside the Northern District without prejudice and dismissed the remaining amended complaint for pleading deficiencies."}</>,
"FAC may file a corrected complaint against FDLE Commissioner Larry Keefe, Gainesville, and Washington, Calhoun, Jackson, Holmes and Levy counties by December 11. Claims against other municipalities and counties may be refiled in the Middle or Southern Districts. The court did not decide the constitutional merits."],
matters: ["A household living under both Florida's statewide rules and local ordinances experiences their effects together. Separate lawsuits may increase expense and complexity and make it harder to litigate the cumulative effect of layered restrictions.",
"The order neither validates the registry nor adds a new compliance requirement."],
analysis: ["Neutral movement reflects the absence of a merits ruling or new duty, even though fragmentation is an unfavorable procedural development. Access to meaningful judicial review is itself a practical concern when legal burdens cross local boundaries."],
watch: ["December 11 deadline for the corrected Northern District complaint; watch for separate filings in Florida's other districts."],
chips: {
movement: ["Neutral movement"],
impact: ["Due-process concern",
"Housing barrier"],
risk: ["Litigation risk",
"Deadline approaching"]
},
tags: ["Florida",
"constitutional litigation",
"local ordinances"],
sources: [{
label: "November 20 court order (ECF 246)",
href: "https://floridaactioncommittee.org/wp-content/uploads/2026/11/246Order-On-Motions.pdf",
kind: "official",
type: "Court order hosted by plaintiff"
},
{
label: "FAC case update",
href: "https://floridaactioncommittee.org/judge-walker-splits-up-fac-v-keefe-into-smaller-portions/",
kind: "supplemental",
type: "Plaintiff's explanation"
}]
},
{
id: 6,
group: "Courts & Rights",
title: "Utah federal court recognizes completion of SORNA term and alternative reduction",
jurisdiction: "District of Utah · Federal",
date: "November 5, 2026",
summary: "A sentencing court confirmed that a Tier I registration term was completed and granted clean-record relief in the alternative.",
tone: "emerald",
changed: [<>{"In "}<ExternalLink href={"https://www.govinfo.gov/content/pkg/USCOURTS-utd-2_07-cr-00071/pdf/USCOURTS-utd-2_07-cr-00071-0.pdf"}>{"United States v. Martinez"}</ExternalLink>{" (No. 2:07-CR-71-DAK), the court determined that the defendant's federal Tier I registration period had run for more than 15 years since his April 2011 release. The court therefore treated the reduction motion as moot."}</>,
"If the registration period began later, the court granted a reduction to ten years under the federal clean-record provision. It reaffirmed that the sentencing court has jurisdiction to consider such motions."],
matters: ["Establishing completion of federal SORNA obligations can be difficult when the state registry continues to list a person. This decision offers an example of a court clarifying the federal obligation.",
"It is an individual district-court ruling, not automatic nationwide relief or a termination of independent state requirements. The ten-year reduction applies only to eligible Tier I individuals who satisfy the statutory criteria."],
analysis: ["Positive movement recognizes that a statutory registration term can have a meaningful end. A clear, accessible procedure for confirming eligibility matters as much as the existence of the relief provision itself."],
watch: ["Watch comparable federal sentencing-court motions and state treatment of federal termination orders where state law makes them relevant."],
chips: {
movement: ["Positive movement"],
impact: ["Relief expansion",
"Compliance clarity"],
risk: ["Reform opening"]
},
tags: ["federal",
"SORNA",
"Tier I"],
sources: [{
label: "District court decision and order",
href: "https://www.govinfo.gov/content/pkg/USCOURTS-utd-2_07-cr-00071/pdf/USCOURTS-utd-2_07-cr-00071-0.pdf",
kind: "official",
type: "Federal court order"
}]
},
{
id: 7,
group: "Courts & Rights",
title: "New York: federal court declines emergency relief from registry exposure",
jurisdiction: "Eastern District of New York",
date: "November 6, 2026",
summary: "Privacy and reputational injuries did not establish entitlement to emergency suspension of the plaintiff's registration duties.",
tone: "indigo",
changed: [<>{"In "}<ExternalLink href={"https://docs.justia.com/cases/federal/district-courts/new-york/nyedce/1:2026cv04050/548322/9"}>{"Best v. New York State Division of Criminal Justice Services"}</ExternalLink>{" (No. 26-CV-4050), Judge Nina Morrison denied a temporary restraining order and preliminary injunction seeking to halt dissemination of registry information and enforcement related to disputed obligations."}</>,
"The court found the plaintiff had not established the necessary likelihood of success on the claims presented, including procedural due process; a later conviction independently triggered registration."],
matters: ["Public exposure and uncertainty over registration duties can affect housing, work and relationships while litigation is pending. Emergency relief requires more than demonstrating those hardships.",
"The decision addresses the preliminary-injunction standard rather than finally resolving the entire underlying challenge."],
analysis: ["Neutral movement reflects retention of existing requirements. The practical lesson is that a person may continue to bear substantial burdens while seeking judicial review, even when the merits remain unresolved."],
watch: ["Watch further proceedings on the underlying claims."],
chips: {
movement: ["Neutral movement"],
impact: ["Public notification",
"Due-process concern"],
risk: ["Court limitation"]
},
tags: ["New York",
"injunction",
"public disclosure"],
sources: [{
label: "November 6 order (court filing via Justia)",
href: "https://docs.justia.com/cases/federal/district-courts/new-york/nyedce/1:2026cv04050/548322/9",
kind: "official",
type: "Court order reproduced by Justia"
}]
},
{
id: 8,
group: "Newly Operative Laws",
title: "Oklahoma expands safety zones to additional youth-oriented locations",
jurisdiction: "Oklahoma",
date: "November 1, 2026",
summary: "A broader set of recreational and commercial locations now falls within Oklahoma's safety-zone provisions.",
tone: "rose",
changed: [<>{"HB 3040 expanded "}<ExternalLink href={"https://www.oscn.net/applications/OCISWeb/DeliverDocument.asp?CiteID=436748"}>{"21 O.S. §1125"}</ExternalLink>{" to cover locations primarily catering to or serving minors, including skating rinks, youth recreation centers, public swimming pools, arcades, amusement parks and water parks."}</>,
"The law imposes a 500-foot loitering restriction on people covered by subsection A(1) and separate entry restrictions on people designated habitual or aggravated offenders or their out-of-state equivalents. Statutory exceptions remain. This is a presence and loitering law, not a new blanket residential exclusion."],
matters: ["An ordinary outing can become legally complicated when a business serves both children and adults. Families must distinguish between passing through an area, loitering, entering a covered location and living nearby rather than assume those rules are interchangeable."],
analysis: ["Negative movement reflects an operative expansion of geographical restrictions. SOLAR favors clear, individualized and evidence-based safety measures over an open-ended list of places that increases uncertainty for people trying to comply."],
watch: ["Watch enforcement interpretations of primarily serving minors, boundaries, notice and the statutory exceptions."],
chips: {
movement: ["Negative movement"],
impact: ["Compliance burden",
"Family-stability impact"],
risk: ["Enforcement risk",
"Clarification needed"]
},
tags: ["Oklahoma",
"presence restrictions",
"safety zones"],
sources: [{
label: "Oklahoma statute §1125",
href: "https://www.oscn.net/applications/OCISWeb/DeliverDocument.asp?CiteID=436748",
kind: "official",
type: "Codified state law"
}]
},
{
id: 9,
group: "Newly Operative Laws",
title: "Oklahoma adds qualifying recording-related felonies to the registry",
jurisdiction: "Oklahoma",
date: "November 1, 2026",
summary: "The state has expanded both criminal punishment and the set of convictions that trigger registration.",
tone: "rose",
changed: [<><ExternalLink href={"https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=552026"}>{"HB 4104"}</ExternalLink>{" adds qualifying felony offenses under the state's unlawful observation and recording provisions to the registration statute. Repeat offenses involving clandestine observation and unlawful image capture can become felonies, and qualifying secret recording in private spaces also triggers registration."}</>,
"The law took effect November 1. The House described prison exposure of one to five years and fines up to $5,000 for the felony offenses."],
matters: ["Invasive recording and voyeurism cause real harm. The new law also creates long-term registration consequences beyond the criminal sentence, including reporting, public exposure where applicable and collateral barriers to housing and work."],
analysis: ["Negative movement reflects expansion of registration eligibility. That assessment does not minimize the underlying offenses: it distinguishes accountability for harmful conduct from the separate question of whether public registration provides an additional preventive benefit."],
watch: ["Watch classification, duration and application of the amended statute to older conduct; do not assume retroactivity without legal review."],
chips: {
movement: ["Negative movement"],
impact: ["Registry expansion",
"Punishment expansion"],
risk: ["Retroactivity concern",
"Watch closely"]
},
tags: ["Oklahoma",
"registration triggers",
"sentencing"],
sources: [{
label: "HB 4104 — enrolled session law",
href: "https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=552026",
kind: "official",
type: "2026 session law, chapter 330"
},
{
label: "Oklahoma House explanation",
href: "https://www.okhouse.gov/posts/news-20261029_1",
kind: "official",
type: "Legislative press release"
}]
},
{
id: 10,
group: "2027 Legislative Outlook",
title: "Texas proposes 1,000- and 2,500-foot victim-residence proximity restrictions",
jurisdiction: "Texas",
date: "November 9 & 17, 2026 · Prefiled",
summary: "Two distinct bills would create broad restrictions on going near private residences, including for existing registrants.",
tone: "amber",
changed: [<><ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00615I.htm"}>{"HB 615"}</ExternalLink>{" would prohibit going within 1,000 feet of the residence of a victim who was under 18 when the offense occurred or the residence of a family member of that victim, defined within the second degree of blood relationship or affinity. It does not require that the victim be related to the registrant."}</>,
<><ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/SB00415I.htm"}>{"SB 415"}</ExternalLink>{" would prohibit going within 2,500 feet of a victim's residence regardless of the victim's age, with an exception if the victim moves within that distance of the person's residence. Both proposals reach people required to register regardless of when their underlying conduct occurred and propose a September 1, 2027 effective date."}</>],
matters: ["These are proposed restrictions on going near residences, not merely on choosing a home. Depending on the geography, they could affect ordinary travel, access to services, established family relationships and residential stability.",
"Victim safety is a legitimate objective, but a person must also be able to determine where a legal boundary exists and how to comply without unintended violations."],
analysis: ["Neutral movement reflects prefiling, with no new operative restriction. The prospective burden and retroactivity concern are substantial; individualized protective orders and clear notice merit consideration before a blanket distance rule."],
watch: ["Watch committee referrals, grandfathering, exceptions, notice procedures and differences between the two bills."],
chips: {
movement: ["Neutral movement"],
impact: ["Housing barrier",
"Family-stability impact",
"Retroactivity concern"],
risk: ["Advocacy opening",
"Watch closely"]
},
tags: ["Texas",
"proximity",
"2027 session"],
sources: [{
label: "HB 615 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00615I.htm",
kind: "official",
type: "Official legislative text"
},
{
label: "SB 415 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/SB00415I.htm",
kind: "official",
type: "Official legislative text"
}],
action: {
title: "Ask Texas lawmakers to narrow proximity proposals",
why: "HB 615 and SB 415 would make ordinary movement near private residences subject to new geographical restrictions. Victim protection and predictable, individualized boundaries can coexist.",
label: "Find your Texas legislators",
href: "https://wrm.capitol.texas.gov/",
message: "Please review HB 615 and SB 415 for individualized necessity, clear notice, workable exceptions and safeguards for established residences. Please identify evidence supporting the proposed distances and consider targeted protective orders rather than blanket restrictions."
}
},
{
id: 11,
group: "2027 Legislative Outlook",
title: "Texas considers three registration bills for improper educator-student relationships",
jurisdiction: "Texas",
date: "November 9, 2026 · Prefiled",
summary: "Overlapping bills combine registration expansion with different approaches to punishment and victim protection.",
tone: "amber",
changed: [<><ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00140I.htm"}>{"HB 140"}</ExternalLink>{", "}<ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00143I.htm"}>{"HB 143"}</ExternalLink>{" and "}<ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00186I.htm"}>{"HB 186"}</ExternalLink>{" would add improper educator-student relationships under Penal Code §21.12 to reportable convictions or adjudications. HB 143 additionally addresses limitations, protective orders and victim rights."}</>,
"HB 186 would increase the minimum prison term to ten years and restrict deferred adjudication, mandatory supervision and parole eligibility. The proposals are distinct vehicles, not identical companions."],
matters: ["Abuse of authority in education calls for effective institutional safeguards, accountability and victim support. Registration adds a separate set of long-term legal consequences whose preventive value should be evaluated independently of those measures.",
"The proposals could affect incarceration, supervision and future registration obligations for people convicted under this provision."],
analysis: ["Neutral movement reflects filing rather than enactment. SOLAR supports serious attention to abuse within trusted institutions while asking whether added registration and sentencing mandates improve prevention and proportionality."],
watch: ["Watch which bill advances, how the sentencing and registration provisions differ, and whether lawmakers consider individualized outcomes."],
chips: {
movement: ["Neutral movement"],
impact: ["Registry expansion",
"Punishment expansion"],
risk: ["Advocacy opening",
"Watch closely"]
},
tags: ["Texas",
"educators",
"institutional accountability"],
sources: [{
label: "HB 140 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00140I.htm",
kind: "official",
type: "Official legislative text"
},
{
label: "HB 143 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00143I.htm",
kind: "official",
type: "Official legislative text"
},
{
label: "HB 186 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00186I.htm",
kind: "official",
type: "Official legislative text"
}],
action: {
title: "Ask for evidence and proportionality in registration expansion",
why: "Texas has several overlapping bills extending registration and punishment for additional offenses. Registration should be assessed separately from professional discipline and criminal accountability.",
label: "Find your Texas legislators",
href: "https://wrm.capitol.texas.gov/",
message: "Please evaluate HB 140, HB 143, HB 186 and HB 1151 separately for their registration effects. Support meaningful institutional prevention and accountability, but require evidence of additional public-safety benefit, proportionality and a realistic pathway to relief before expanding registration."
}
},
{
id: 12,
group: "2027 Legislative Outlook",
title: "Texas proposes a broader expansion of reportable convictions",
jurisdiction: "Texas",
date: "November 13, 2026 · Prefiled",
summary: "HB 1151 combines new registration triggers with a narrower interstate-duration provision.",
tone: "amber",
changed: [<><ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB01151I.htm"}>{"HB 1151"}</ExternalLink>{" would expand the definition of reportable convictions or adjudications to include additional offenses such as improper educator-student relationships, sexual coercion and indecent assault."}</>,
"The proposal also links registration status to the convicting jurisdiction for a specified out-of-state conviction category. It is not a universal interstate registration-termination rule. Its general application provision concerns offenses committed beginning September 1, 2027."],
matters: ["Adding offenses to Chapter 62 can bring people into registration even after their criminal sentences end. Conversely, a provision recognizing another jurisdiction's registration status could matter for a subset of interstate cases.",
"People moving across state lines must not assume that relief or expiration in one jurisdiction automatically carries over to another."],
analysis: ["Neutral movement describes the bill's current status. The expansion and separate interstate language should be evaluated on their own merits rather than treating the entire bill as uniformly beneficial or harmful."],
watch: ["Compare the final language to existing Article 62.001 and examine the exact out-of-state category and effective-date provisions."],
chips: {
movement: ["Neutral movement"],
impact: ["Registry expansion",
"Interstate compliance"],
risk: ["Clarification needed",
"Watch closely"]
},
tags: ["Texas",
"registration eligibility",
"interstate"],
sources: [{
label: "HB 1151 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB01151I.htm",
kind: "official",
type: "Official legislative text"
}]
},
{
id: 13,
group: "2027 Legislative Outlook",
title: "Texas proposes mandatory attorney suspension and disbarment for registrable convictions",
jurisdiction: "Texas",
date: "November 9, 2026 · Prefiled",
summary: "Registration-triggering convictions would become an independent categorical basis for professional exclusion.",
tone: "amber",
changed: [<><ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00512I.htm"}>{"HB 512"}</ExternalLink>{" would amend Government Code §81.078 to require suspension of an attorney from practice during the appeal of a qualifying conviction and disbarment once the conviction is final. The proposal applies prospectively to covered conduct."}</>],
matters: ["Professional discipline protects clients and the integrity of legal services. A categorical registration-based rule also raises questions about individualized fitness, rehabilitation and whether the underlying conviction already falls within existing disciplinary standards.",
"The consequence is loss of a livelihood, not simply another administrative reporting duty."],
analysis: ["Neutral movement reflects a proposal, not a current change in eligibility. SOLAR's concern is the use of registration-triggering status as a substitute for a tailored assessment of professional fitness and public protection."],
watch: ["Watch possible exceptions, reinstatement provisions and the relationship to existing bar discipline."],
chips: {
movement: ["Neutral movement"],
impact: ["Employment barrier",
"Reentry barrier"],
risk: ["Advocacy opening"]
},
tags: ["Texas",
"professional licensing",
"employment"],
sources: [{
label: "HB 512 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00512I.htm",
kind: "official",
type: "Official legislative text"
}]
},
{
id: 14,
group: "2027 Legislative Outlook",
title: "Texas proposes registration-based firearm purchase and possession prohibitions",
jurisdiction: "Texas",
date: "November 9, 2026 · Prefiled",
summary: "Two bills would establish separate prohibitions tied specifically to registration obligations.",
tone: "amber",
changed: [<><ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00576I.htm"}>{"HB 576"}</ExternalLink>{" would prohibit firearm purchases by people subject to Chapter 62 registration. "}<ExternalLink href={"https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00612I.htm"}>{"HB 612"}</ExternalLink>{" would prohibit possession. Both propose related notice requirements and prospective applicability to covered conduct beginning September 1, 2027."}</>],
matters: ["Existing federal and state conviction-based prohibitions already apply to many people on registries. These bills make registration itself an additional legal trigger and could therefore affect people whose underlying convictions would not otherwise create the same prohibition."],
analysis: ["Neutral movement reflects prefiling. The policy question is whether registration is an appropriate independent basis for a categorical restriction of rights, and whether the restriction is justified by evidence rather than duplicating existing law."],
watch: ["Watch amendments, constitutional review and interaction with current conviction-based restrictions."],
chips: {
movement: ["Neutral movement"],
impact: ["Rights concern",
"Collateral consequences"],
risk: ["Litigation risk"]
},
tags: ["Texas",
"constitutional rights",
"collateral consequences"],
sources: [{
label: "HB 576 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00576I.htm",
kind: "official",
type: "Official legislative text"
},
{
label: "HB 612 — introduced text",
href: "https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00612I.htm",
kind: "official",
type: "Official legislative text"
}]
},
{
id: 15,
group: "2027 Legislative Outlook",
title: "Montana would constrain plea negotiations that avoid registration",
jurisdiction: "Montana",
date: "November 24, 2026 · Introduced",
summary: "HB 42 targets decisions that may prevent sexual or violent offender registration from attaching in the first place.",
tone: "amber",
changed: [<><ExternalLink href={"https://bills.legmt.gov/#/laws/bill/3/LC0269?"}>{"HB 42"}</ExternalLink>{" would require prosecutors to charge registrable sexual or violent offenses when probable cause exists and prohibit reducing or substituting a nonregistrable offense for the purpose of avoiding registration."}</>,
"The proposal generally requires a court evidentiary hearing and findings concerning probable cause or newly discovered evidence before certain negotiated reductions. Legitimate prosecutorial decisions unrelated to avoiding registration remain possible. The bill would apply to prosecutions beginning October 1, 2027."],
matters: ["Charging decisions and negotiated dispositions often reflect evidentiary uncertainty, the circumstances of an offense and the interests of all parties. Restricting that flexibility could affect trial exposure, costs and the availability of individualized outcomes.",
"This is not simply a new offense category; it seeks to make registration harder to avoid through the ordinary criminal process."],
analysis: ["Neutral movement denotes introduction only. SOLAR sees a serious proportionality question in making registration an overriding consideration in charging and plea decisions, rather than evaluating whether the negotiated outcome serves justice and safety."],
watch: ["Watch committee assignment, testimony from prosecutors and defense counsel, and exceptions for legitimate charging decisions."],
chips: {
movement: ["Neutral movement"],
impact: ["Registry expansion",
"Due-process concern",
"Punishment expansion"],
risk: ["Advocacy opening",
"Watch closely"]
},
tags: ["Montana",
"plea agreements",
"prosecutorial discretion"],
sources: [{
label: "Montana Legislature — HB 42",
href: "https://bills.legmt.gov/#/laws/bill/3/LC0269?",
kind: "official",
type: "Official bill explorer"
},
{
label: "Introduced legislative print via LegiScan",
href: "https://legiscan.com/MT/text/HB42/id/3467497",
kind: "supplemental",
type: "Legislative document mirror"
}],
action: {
title: "Preserve individualized charging and plea decisions in Montana",
why: "HB 42 would constrain prosecutors and courts when registration might otherwise be avoided through a negotiated disposition.",
label: "Track HB 42 on the Montana Legislature site",
href: "https://bills.legmt.gov/#/laws/bill/3/LC0269?",
message: "Please examine HB 42's impact on prosecutorial discretion, evidentiary hearings, negotiated dispositions and individualized justice. Registration should not become the controlling objective of a prosecution at the expense of proportionate, evidence-based outcomes."
}
},
{
id: 16,
group: "Agencies / Implementation & Policy Context",
title: "Iowa proposes replacement registration regulations",
jurisdiction: "Iowa Department of Public Safety",
date: "November 3–4, 2026 · Public proceedings",
summary: "An administrative rewrite could shape how Iowa's recently changed registration law is applied in practice.",
tone: "amber",
changed: [<><ExternalLink href={"https://rules.iowa.gov/Notice/Details/0644D"}>{"ARC 0644D"}</ExternalLink>{" proposes replacing administrative Chapter 83 to implement Iowa Code chapter 692A and conform to 2026 SF 2379. The notice covers prescribed forms, registration and verification procedures, records disclosure and removal of records when qualifying circumstances arise."}</>,
"The November public-comment deadline was November 4. Final adoption is not established by the proposal itself."],
matters: ["The details of administrative forms and procedures can determine whether a person understands a duty, whether an agency corrects an erroneous record and how easily eligible people can establish that their obligations ended.",
"Clear implementation matters especially when a technical violation can expose someone to criminal consequences."],
analysis: ["Unclear movement reflects the proposed rule's posture and the need to distinguish procedural clarification from any new practical burden. SOLAR favors accessible verification, predictable notices and straightforward correction or removal procedures."],
watch: ["Monitor final adoption, operative date and differences between the proposed and final rule text."],
chips: {
movement: ["Unclear movement"],
impact: ["Agency implementation",
"Compliance clarity"],
risk: ["Implementation risk"]
},
tags: ["Iowa",
"administrative rules",
"verification"],
sources: [{
label: "ARC 0644D — notice of intended action",
href: "https://rules.iowa.gov/Notice/Details/0644D",
kind: "official",
type: "Official rulemaking notice"
},
{
label: "Iowa administrative rules tracker",
href: "https://www.legis.iowa.gov/law/administrativeRules/tracker?an=661",
kind: "official",
type: "Official rulemaking tracker"
}]
},
{
id: 17,
group: "Agencies / Implementation & Policy Context",
title: "Florida housing restrictions and residential clustering: November policy context",
jurisdiction: "Central Florida",
date: "November 2, 2026 · Follow-up coverage",
summary: "Advocacy coverage revisited an October investigation illustrating the housing effects of overlapping restrictions.",
tone: "indigo",
changed: [<>{"On November 2, "}<ExternalLink href={"https://floridaactioncommittee.org/florida-residency-restrictions-contribute-to-sex-offender-clusters-in-central-florida-neighborhoods/"}>{"Florida Action Committee's coverage"}</ExternalLink>{" discussed an earlier WKMG News 6 investigation into concentrations of registrants in Central Florida neighborhoods. The underlying reporting appeared in October and examined how residency restrictions and limited housing options contribute to clustering."}</>,
"This item is policy context rather than a new November law, court ruling or original investigation."],
matters: ["When large parts of a community are unavailable to people subject to residence restrictions, the remaining lawful housing supply can be concentrated in lower-cost areas. This affects household stability and the ability to find housing near employment, treatment and support networks.",
"The reporting is not a controlled causal or recidivism study and should not be treated as proof of either."],
analysis: ["Neutral movement reflects no new legal obligation. The housing issue illustrates why lawmakers should examine the actual distributional consequences of exclusion zones and whether they advance safety rather than simply displace people."],
watch: ["Watch local policy discussions and research comparing lawful housing availability, stability and public-safety outcomes."],
chips: {
movement: ["Neutral movement"],
impact: ["Housing barrier",
"Family-stability impact"],
risk: ["Advocacy opening"]
},
tags: ["Florida",
"housing",
"policy context"],
sources: [{
label: "FAC — November 2 follow-up",
href: "https://floridaactioncommittee.org/florida-residency-restrictions-contribute-to-sex-offender-clusters-in-central-florida-neighborhoods/",
kind: "supplemental",
type: "Advocacy context citing October WKMG reporting"
}]
}];

const watchlist: WatchItemData[] = [{
title: "Florida statewide registry litigation",
posture: "Corrected Northern District complaint due December 11.",
why: "Fragmentation could complicate review of overlapping state and local restrictions.",
next: ["Monitor the amended complaint and potential Middle and Southern District filings."]
},
{
title: "Tennessee — Doe v. Lee",
posture: "Lower-court relief reversed or vacated; geographical claims dismissed without prejudice.",
why: "Retroactive classifications and correct enforcement defendants remain central issues.",
next: ["Watch for further appellate review or renewed challenges."]
},
{
title: "Michigan — retroactivity and due process",
posture: "State-court protections continue while the federal litigation is partly remanded.",
why: "Implementation determines whether eligible people actually receive relief and fair classification procedures.",
next: ["Monitor state police practices and the remand."]
},
{
title: "Texas — 90th Legislature",
posture: "Nine registration-related bills prefiled in November.",
why: "Proximity rules, registration triggers and collateral consequences could expand substantially.",
next: ["Watch committee referrals, amendments and hearings when the session begins in January."]
},
{
title: "Montana — HB 42",
posture: "Introduced for 2027.",
why: "The bill targets charging and plea discretion in registration-triggering cases.",
next: ["Monitor committee hearings, testimony and amendments."]
},
{
title: "Iowa — administrative Chapter 83",
posture: "November public-comment period closed.",
why: "Forms, verification and record-removal processes determine real-world compliance burdens.",
next: ["Track adoption and compare final language to the proposed rule."]
}];

const actionCenterItems = developments
  .filter((d) => d.action)
  .slice(0, 3)
  .map((d) => d.action!) as ActionLink[];

export default function LegislativeTrackerNovember2026(): React.JSX.Element {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1400);
    } catch {
      setCopiedId(null);
    }
  };

  const grouped = developments.reduce<Record<string, Development[]>>(
    (acc, item) => {
      acc[item.group] = acc[item.group] ?? [];
      acc[item.group].push(item);
      return acc;
    },
    {}
  );

  return (
    <main className="min-h-screen bg-slate-100">
      <SEO
        title="Legislative Tracker — November 2026 Update | The SOLAR Project"
        description="November 2026 registry policy: Tennessee and Michigan court rulings, federal SORNA relief, Oklahoma laws, Texas and Montana proposals, and Iowa implementation."
        canonical={canonicalUrl}
      />

      <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
          <Link
            to="/resources/legislative-tracker"
            className="text-sm font-semibold text-white/90 underline underline-offset-4 hover:text-white print:hidden"
          >
            ← Back to Legislative Tracker
          </Link>

          <div className="mt-5 flex flex-wrap gap-2">
            <Badge>Legislative Tracker</Badge>
            <Badge>Monthly Update</Badge>
            <Badge>Federal / State / Courts</Badge>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-black tracking-tight md:text-5xl">
            Legislative Tracker — November 2026 Update
          </h1>

          <p className="mt-5 max-w-4xl text-base leading-7 text-slate-200 md:text-lg">
            November brought contrasting constitutional rulings, a federal registration-relief decision, new Oklahoma restrictions, and an early look at the 2027 legislative agenda. Here is what changed, what it means for impacted households, and what comes next.
          </p>

          <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm leading-6 text-slate-100">
            <p>
              <span className="font-bold text-white">Update scope:</span>{" "}
              November 1–30, 2026 (Eastern Time). We track substantive legislative, court and administrative events, distinguishing enacted law from proposals and separately labeling earlier reporting discussed this month.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 font-bold text-slate-900 shadow hover:bg-slate-100"
            >
              Print
            </button>
            <a
              href="#glance"
              className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 font-semibold text-white ring-1 ring-white/30 hover:bg-white/15"
            >
              At a Glance
            </a>
            <a
              href="#throughline"
              className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 font-semibold text-white ring-1 ring-white/30 hover:bg-white/15"
            >
              Throughline
            </a>
            <a
              href="#developments"
              className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 font-semibold text-white ring-1 ring-white/30 hover:bg-white/15"
            >
              Key Developments
            </a>
            <a
              href="#actions"
              className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 font-semibold text-white ring-1 ring-white/30 hover:bg-white/15"
            >
              Action Center
            </a>
          </div>

          <div className="mt-6">
            <ShareBar />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 md:px-6">
        <Section id="glance" eyebrow="At a Glance" title="What moved in November">
          <div className="grid gap-4 md:grid-cols-4">
            {metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-black text-slate-950">
              Why this update matters
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              The month's rulings illustrate how differently constitutional limits can operate across jurisdictions. Even when relief is legally available, the procedure for obtaining it matters. Meanwhile, new geographical restrictions and proposed registration triggers underscore the continuing pressure to expand the system.
            </p>
          </div>
        </Section>

        <Section
          id="throughline"
          eyebrow="Monthly Throughline"
          title="The bigger pattern behind this update"
        >
          <div className="space-y-4 text-sm leading-7 text-slate-700">
            <p>
              On November 13, three Sixth Circuit decisions drew sharply different boundaries around registration challenges. Tennessee plaintiffs lost broad protection against retroactive application, while Michigan retained important procedural safeguards and continued to apply its own retroactivity decisions. For families, the distinction between a constitutional right and a practical route to relief is central to {" "}<InternalLink to="/advocacy#position-statement">evidence-based registry reform</InternalLink>.
            </p>
            <p>
              Oklahoma expanded existing restrictions and Texas and Montana lawmakers began laying groundwork for 2027. Those developments raise a familiar question: does each new restriction address demonstrated risk, or merely widen the reach of registration? Our {" "}<InternalLink to="/resources">practical resources</InternalLink>{" "} help families navigate current requirements, while {" "}<InternalLink to="/resources/accountability-watch">Accountability Watch</InternalLink>{" "} examines the institutional prevention gaps that registry-centered policy often leaves untouched.
            </p>
          </div>
        </Section>

        <Section
          id="developments"
          eyebrow="Key Developments"
          title="November 2026 developments"
        >
          <div className="space-y-6">
            {Object.entries(grouped).map(([group, items]) => (
              <div key={group} className="space-y-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-3">
                  <h3 className="text-sm font-black uppercase tracking-[0.18em] text-slate-600">
                    {group}
                  </h3>
                </div>
                <div className="grid gap-4">
                  {items.map((development) => (
                    <DevelopmentCard
                      key={development.id}
                      development={development}
                      copiedId={copiedId}
                      onCopy={copyText}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="actions"
          eyebrow="Action Center"
          title="Most useful action paths"
        >
          <p className="text-sm leading-6 text-slate-700">
            These are focused opportunities to follow pending proposals and raise questions about evidence, proportionality, individualized review and family stability before the 2027 legislative sessions.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {actionCenterItems.map((action, index) => (
              <ActionCard
                key={action.title}
                action={action}
                copied={copiedId === `action-${index}`}
                onCopy={() => copyText(`action-${index}`, action.message)}
              />
            ))}
          </div>
        </Section>

        <Section id="watchlist" eyebrow="Rolling Watchlist" title="What to watch next">
          <div className="grid gap-4">
            {watchlist.map((item) => (
              <WatchItem key={item.title} item={item} />
            ))}
          </div>
        </Section>

        <Section
          id="methodology"
          eyebrow="Source Note"
          title="How SOLAR tracks and vets this"
        >
          <div className="space-y-3 text-sm leading-6 text-slate-700">
            <p>
              SOLAR prioritizes official sources first: bill pages, enacted
              laws, court opinions, agency notices, government reports, and
              official public-comment portals. Reporting, advocacy explainers,
              and civic-data sources may be used as supplemental context, but
              they should not replace official sources when official sources are
              available.
            </p>
            <p>
              The housing-context item is explicitly distinguished from the sixteen in-window developments. This is a selective nationwide review, not an exhaustive audit of every jurisdiction or legal advice. The purpose of this tracker is to identify legal and policy
              developments that affect registry duties, reentry, housing, family
              stability, relief pathways, due process, supervision, and
              evidence-based reform.
            </p>
          </div>
        </Section>
      </div>
    </main>
  );
}

export const teasers = {
glance: ["Tennessee loses retroactivity protections while Michigan preserves important due-process safeguards.",
"Oklahoma implements two burden-expanding laws; Texas and Montana prepare 2027 proposals.",
"A Utah federal court recognizes completion of a Tier I SORNA term."],
highlights: ["Three Sixth Circuit decisions on November 13 expose the limits of registry litigation.",
"Florida’s statewide challenge faces a December 11 amended-complaint deadline.",
"Texas proximity bills and Montana’s plea-discretion proposal warrant close attention."]
};
