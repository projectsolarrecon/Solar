// src/pages/resources/accountability-watch/2026-12-01.tsx
import React from "react";
import { AnalyticsHelmet as Helmet } from "../../../components/AnalyticsHelmet";
import { FileText, Info, Quote, Scale, Shield } from "lucide-react";
import ShareBar from "../../../components/solar/ShareBar";

export const teaserHighlights = [
  "A hospital patient, foster children, young athletes and children in private homes appear in cases involving existing relationships of care or trust.",
  "A former state legislator and a former mayor entered guilty pleas; a former police officer was sentenced to 40 years. Public standing is not a measure of individual safety.",
  "Civil accountability included an $800 million New York archdiocesan settlement and school-district settlements totaling $2.8 million.",
  "Minnesota's Bemidji investigation found repeated failures to address sexual harassment by school staff. Florida reporting and a Connecticut school investigation separately raise questions about institutional responsibility."
];

type Stage =
  | "Arrested / Charged"
  | "Charged / Indicted"
  | "Re-arrest / added charges"
  | "Guilty plea"
  | "Convicted"
  | "Sentenced"
  | "Civil lawsuit filed"
  | "AG settlement / stipulated judgment"
  | "AG report / investigative findings"
  | string;

type RegistryStatus =
  | "No prior registration noted"
  | "Previously registered"
  | "Registry status not mentioned";

type SourceLink = {
  label: string;
  href: string;
};

type CaseRowProps = {
  name: string;
  role: string;
  jurisdiction: string;
  stage: Stage;
  date: string;
  summary: React.ReactNode;
  registry: RegistryStatus;
  sources: SourceLink[];
  emoji?: string;
  whyIncluded?: React.ReactNode;
};

function Badge({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/40 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100">
      {icon}
      {children}
    </span>
  );
}

function StageBadge({ stage }: { stage: Stage }) {
  const tones: Record<string, string> = {
    "Civil lawsuit filed": "border-sky-300 bg-sky-50 text-sky-800",
    "AG settlement / stipulated judgment": "border-sky-300 bg-sky-50 text-sky-800",
    "AG report / investigative findings": "border-indigo-300 bg-indigo-50 text-indigo-800",
    "Arrested / Charged": "border-rose-300 bg-rose-50 text-rose-800",
    "Charged / Indicted": "border-indigo-300 bg-indigo-50 text-indigo-800",
    "Re-arrest / added charges": "border-rose-300 bg-rose-50 text-rose-800",
    "Guilty plea": "border-violet-300 bg-violet-50 text-violet-800",
    Convicted: "border-violet-300 bg-violet-50 text-violet-800",
    Sentenced: "border-emerald-300 bg-emerald-50 text-emerald-800",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        tones[stage] ?? "border-slate-300 bg-slate-50 text-slate-800"
      }`}
    >
      {stage}
    </span>
  );
}

function RegistryChip({ status }: { status: RegistryStatus }) {
  const isPreviouslyRegistered = status === "Previously registered";
  const display = isPreviouslyRegistered
    ? "Registry: Previously registered"
    : "Registry: No prior registration noted";

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        isPreviouslyRegistered
          ? "border-rose-300 bg-rose-50 text-rose-800"
          : "border-emerald-300 bg-emerald-50 text-emerald-800"
      }`}
    >
      {display}
    </span>
  );
}

function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          {eyebrow}
        </p>
      )}
      <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-950">{title}</h2>
      {children}
    </section>
  );
}

function Subgroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 mt-8 border-l-4 border-slate-300 bg-slate-50 px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-slate-700 first:mt-0">
      {children}
    </div>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-800">
        <Quote className="h-4 w-4" />
        Accountability frame
      </div>
      <p className="text-sm leading-6">{children}</p>
    </div>
  );
}

function CaseRow({
  name,
  role,
  jurisdiction,
  stage,
  date,
  summary,
  registry,
  sources,
  emoji = "",
  whyIncluded,
}: CaseRowProps) {
  return (
    <article className="mb-5 rounded-2xl border border-slate-300/80 bg-slate-50/80 p-4 shadow-md shadow-slate-200/60 last:mb-0 sm:p-5">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          {emoji && <div className="pt-1 text-2xl">{emoji}</div>}
          <div>
            <h3 className="text-lg font-bold text-slate-950">{name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-slate-700">{role}</p>
          </div>
        </div>
        <div className="text-left text-sm text-slate-600 sm:text-right">
          <p className="font-semibold text-slate-800">{date}</p>
          <p>{jurisdiction}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <StageBadge stage={stage} />
        <RegistryChip status={registry} />
      </div>

      <div className="mt-3 text-sm leading-6 text-slate-700">{summary}</div>

      {whyIncluded && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950">
          <span className="font-bold">Why included: </span>
          {whyIncluded}
        </div>
      )}

      {sources.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {sources.map((source) => (
            <a
              key={source.href}
              href={source.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:border-slate-500 hover:text-slate-950"
            >
              {source.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function AccountabilityWatch20261201() {
  const pageTitle = "Accountability Watch — November 2026 Roundup | SOLAR";

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content="November 2026 Accountability Watch roundup tracking authority, access, institutional accountability, and registry-relevance patterns in verified sexual-offense and child-exploitation cases."
        />
      </Helmet>

      <main className="min-h-screen bg-slate-100">
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2">
              <Badge icon={<Shield className="h-3.5 w-3.5" />}>Accountability Watch</Badge>
              <Badge icon={<Scale className="h-3.5 w-3.5" />}>November 2026 roundup</Badge>
              <Badge icon={<FileText className="h-3.5 w-3.5" />}>Verified-source shortlist</Badge>
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              Accountability Watch — November 2026 Roundup
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">
              November's cases reveal the distance between the risks people are taught to fear and those that arise inside familiar relationships. From a hospital room and foster household to youth sports, religious institutions and public office, authority and access recur across criminal proceedings and institutional investigations.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              The month also documents delayed accountability: civil settlements, a state investigation of school misconduct and new proceedings involving longstanding allegations. Public safety depends on understanding the settings in which harm occurs, not simply on identifying people with past convictions.
            </p>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm leading-6 text-slate-100">
              <div className="mb-2 flex items-center gap-2 font-bold uppercase tracking-[0.16em] text-slate-300">
                <Info className="h-4 w-4" />
                Framing note
              </div>
              Allegations are not findings of guilt. This roundup covers 29 criminal, civil and institutional developments from November 1–30, 2026. Cases are selected for their relevance to authority, trusted access, public legitimacy or institutional accountability; they are not a statistical sample.
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <ShareBar title={pageTitle} url="https://thesolarproject.org/resources/accountability-watch/2026-12-01" />

          <div className="mt-6 space-y-6">
            <Section title="At a Glance" eyebrow="What November shows">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-700">
                <p>
                  November's through-line is the power of familiar relationships. The 11 new arrest and charge entries and 11 plea, conviction and sentencing entries involve adults with access to children, patients, household members or community institutions, alongside people with public or professional standing.
                </p>
                <p className="mt-3">
                  Four civil or administrative developments and three institutional-accountability stories give the month an additional dimension. In Bemidji, state investigators identified repeated district failures to address employee sexual harassment. Religious and school-district litigation shows how long accountability may take.
                </p>
                <p className="mt-3">
                  Most of the cited sources do not report prior registration. That is not independent verification of registry history. But the cases illuminate what a registry-centered account of safety leaves out: the ordinary relationships and positions of trust through which harm can occur, often before any qualifying conviction.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {teaserHighlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
<PullQuote>
                A public registry looks backward at convictions. Prevention must look at the circumstances in which harm can arise.
              </PullQuote>
            </Section>

            <Section title="New Arrests & Charges" eyebrow="Criminal procedure">
              <Subgroup>Healthcare / therapy</Subgroup>
              <CaseRow
                name="Ernest Ussin Jr."
                role="Hospital patient care technician"
                jurisdiction="Carrollton, Texas"
                stage="Arrested / Charged"
                date="November 3, 2026"
                registry="No prior registration noted"
                summary={"Police arrested a patient care technician at Carrollton Regional Medical Center on an indecent assault charge after a patient reported sexual misconduct. Detectives said there may be additional victims; the hospital reported that it terminated his employment."}
                whyIncluded={"Patients depend on healthcare workers for intimate care and physical safety. The allegation concerns access arising directly from that dependence."}
                sources={[
                  { label: "CBS Texas", href: "https://www.cbsnews.com/texas/news/carrollton-hospital-employee-arrested-patient-sexual-assault/" },
                  { label: "FOX 4 / police account", href: "https://www.fox4news.com/news/carrollton-hospital-employee-arrested-indecent-assault" },
                ]}
              />
              <Subgroup>Other trusted authority</Subgroup>
              <CaseRow
                name="Ryan Lujan"
                role="Person alleged to hold a position of trust"
                jurisdiction="Mesa County, Colorado"
                stage="Arrested / Charged"
                date="November 4, 2026"
                registry="Registry status not mentioned"
                summary={"The Mesa County Sheriff's Office arrested Lujan on two felony counts of sexual assault on a child by a person in a position of trust. The release does not specify the relationship."}
                whyIncluded={"The alleged position of trust is an element of the charges, although the precise access relationship remains undisclosed."}
                sources={[
                  { label: "Mesa County Sheriff's Office", href: "https://crimewatch.net/us/co/mesa/sheriff/134177/post/arrest-child-sex-assault-case" },
                ]}
              />
              <Subgroup>Law enforcement / corrections</Subgroup>
              <CaseRow
                name="Steven Calderon"
                role="New York State Police sergeant"
                jurisdiction="New York / federal"
                stage="Charged / Indicted"
                date="November 5, 2026"
                registry="No prior registration noted"
                summary={"Federal prosecutors announced charges of sexual exploitation of two minors and possession of child sexual abuse material (CSAM). The allegations involve covert recordings of children."}
                whyIncluded={"The accused held sworn public authority; the alleged conduct involved access to children in private settings. His law-enforcement role is not alleged to have directly facilitated every offense."}
                sources={[
                  { label: "DOJ / USAO SDNY", href: "https://www.justice.gov/usao-sdny/pr/us-attorney-charges-new-york-state-police-sergeant-sexually-exploiting-two-minors-and" },
                  { label: "Times Union", href: "https://www.timesunion.com/capitol/article/nysp-sergeant-charged-possession-child-sex-abuse-22515182.php" },
                ]}
              />
              <Subgroup>Education / youth sports</Subgroup>
              <CaseRow
                name="Christopher Ewell Jr."
                role="West Mecklenburg High School basketball coach"
                jurisdiction="Charlotte, North Carolina"
                stage="Arrested / Charged"
                date="November 5, 2026"
                registry="No prior registration noted"
                summary={"Ewell was arrested on charges involving alleged sexual activity with a 17-year-old student. Reporting describes alleged access to alcohol and contact at his home."}
                whyIncluded={"The allegations concern a coach-student relationship extending beyond the campus, illustrating how school-based trust can carry into private settings."}
                sources={[
                  { label: "WSOC-TV", href: "https://www.wsoctv.com/news/local/west-mecklenburg-high-school-coach-faces-felony-indecent-liberties-charges-involving-student/ITAJVYGTEBCWRBSM56XV6QGGIU/" },
                ]}
              />
              <Subgroup>Youth sports / youth groups</Subgroup>
              <CaseRow
                name="Guy Monseair"
                role="Former rowing coach"
                jurisdiction="Massachusetts / New York"
                stage="Arrested / Charged"
                date="November 5, 2026"
                registry="No prior registration noted"
                summary={"Monseair was arrested in New York on Massachusetts charges involving alleged historical child sexual abuse connected to rowing. USRowing subsequently banned him."}
                whyIncluded={"Organized sport affords coaches credibility and repeated contact with young athletes; accountability in this case followed allegations concerning an earlier period."}
                sources={[
                  { label: "Boston Globe", href: "https://www.bostonglobe.com/2026/11/06/metro/guy-monseair-rowing-coach-rape-allegations/" },
                ]}
              />
              <Subgroup>Household / caregiver authority</Subgroup>
              <CaseRow
                name="Bradley Borsuk"
                role="Foster and adoptive household member"
                jurisdiction="Pinellas County, Florida"
                stage="Arrested / Charged"
                date="November 5, 2026"
                registry="No prior registration noted"
                summary={"Borsuk was arrested on a felony molestation charge involving a child placed in the household he shared with his husband, who had separately been arrested earlier in 2026 in a child-exploitation investigation."}
                whyIncluded={"Children placed in foster homes depend on the adults entrusted with their care. This allegation illustrates the particular vulnerability created by household authority."}
                sources={[
                  { label: "ION Tampa Bay", href: "https://iontb.com/husband-of-seminole-foster-and-adoptive-parent-arrested-on-child-molestation-charge/" },
                ]}
              />
              <Subgroup>Household authority / professional legitimacy</Subgroup>
              <CaseRow
                name="Brian Monaco"
                role="Physician"
                jurisdiction="Shreveport, Louisiana"
                stage="Arrested / Charged"
                date="November 9 reporting, 2026"
                registry="Registry status not mentioned"
                summary={"Police arrested Monaco on sexual battery and domestic-abuse-related charges. The allegations concern intimate-partner violence, including incidents reportedly occurring in the presence of children, not abuse of patients."}
                whyIncluded={"The relevant alleged power relationship is within the household. Professional prestige should not obscure the possibility of harm in private relationships."}
                sources={[
                  { label: "KSLA", href: "https://www.ksla.com/2026/11/09/doctor-arrested-battery-sexual-battery-charges-by-shreveport-police/" },
                ]}
              />
              <Subgroup>Youth programs / business authority</Subgroup>
              <CaseRow
                name="Jeffrey Martinov"
                role="Former youth coach and youth-program executive"
                jurisdiction="Hillsborough, California / federal"
                stage="Arrested / Charged"
                date="November 12, 2026"
                registry="No prior registration noted"
                summary={"Martinov was arrested on a federal child-exploitation charge involving allegations of covert recordings of children visiting private residences. Reporting describes a background in youth Scrabble coaching, educational leadership and trampoline-park management."}
                whyIncluded={"His youth-facing professional history and the alleged private access illustrate how familiar adults and socially legitimate roles can intersect with vulnerability."}
                sources={[
                  { label: "San Francisco Chronicle / federal complaint", href: "https://www.sfchronicle.com/crime/article/hillsborough-arrest-child-sexual-abuse-material-22553857.php" },
                ]}
              />
              <Subgroup>Youth sports / community organizations</Subgroup>
              <CaseRow
                name="Agenis Apdul Santos"
                role="Coach at Garland Police Boxing Gym"
                jurisdiction="Garland, Texas"
                stage="Re-arrest / added charges"
                date="November 12–16, 2026"
                registry="No prior registration noted"
                summary={"A coach at the police-affiliated boxing gym was accused of sexual assault involving a teenage student. A second child sexual-assault charge was subsequently reported."}
                whyIncluded={"Youth sports provide repeated access, and the association with a police community program adds a layer of public legitimacy."}
                sources={[
                  { label: "FOX 4 Dallas-Fort Worth", href: "https://www.fox4news.com/news/garland-police-boxing-gym-coach-facing-2nd-child-sex-assault-charge" },
                ]}
              />
              <Subgroup>Clergy / religious institutions</Subgroup>
              <CaseRow
                name="Michael and Melanie Chandler"
                role="Pastor and reported children's ministry leader"
                jurisdiction="St. Cloud, Florida"
                stage="Arrested / Charged"
                date="November 19, 2026"
                registry="No prior registration noted"
                summary={"Michael Chandler, a pastor at Grace Pointe Church, was charged with sexual battery by a custodian. Melanie Chandler faces a separate child-neglect charge; police allege she knew of the abuse and failed to protect the child."}
                whyIncluded={"Religious leadership and custodial authority overlap here. The charges also raise a separate question about the responsibility of adults entrusted with a child's welfare."}
                sources={[
                  { label: "WFTV / police account", href: "https://www.wftv.com/news/local/st-cloud-pastor-wife-arrested-following-child-sexual-battery-investigation/AWO7YVDCJBEDFCRUTRP3UDCTRE/" },
                ]}
              />
              <Subgroup>Public profile / online influence</Subgroup>
              <CaseRow
                name="Adam Cease"
                role="TikTok content creator"
                jurisdiction="California / federal"
                stage="Charged / Indicted"
                date="November 19, 2026"
                registry="Registry status not mentioned"
                summary={"A federal grand jury indicted Cease on charges of coercion and enticement of a minor and distribution of CSAM. The indictment was announced the following day."}
                whyIncluded={"An online public profile can confer familiarity and legitimacy. Whether Cease's creator status directly facilitated the alleged offenses is not established by the cited release."}
                sources={[
                  { label: "DOJ / USAO Eastern District of California", href: "https://www.justice.gov/usao-edca/pr/el-dorado-county-tiktok-creator-charged-coercion-and-enticement-and-distribution-child" },
                ]}
              />
            </Section>

            <Section title="Pleas / Convictions / Sentencings" eyebrow="Adjudicated outcomes">
              <Subgroup>Law enforcement / corrections</Subgroup>
              <CaseRow
                name="Sinmi Asomuyide"
                role="Former Kokomo police officer"
                jurisdiction="Indiana / federal"
                stage="Sentenced"
                date="November 4, 2026"
                registry="No prior registration noted"
                summary={"Asomuyide received a 40-year federal prison sentence after convictions arising from the on-duty sexual assault of a minor, false statements to investigators and destruction of records."}
                whyIncluded={"This case documents misuse of governmental power and subsequent obstruction, rather than merely an association with a trusted occupation."}
                sources={[
                  { label: "DOJ / Civil Rights Division", href: "https://www.justice.gov/opa/pr/former-kokomo-police-department-officer-sentenced-40-years-prison-sexually-assaulting-minor" },
                  { label: "The Indiana Lawyer", href: "https://www.theindianalawyer.com/articles/former-kokomo-officer-sentenced-to-40-years-after-conviction-tied-to-sexual-assault" },
                ]}
              />
              <Subgroup>Clergy / education</Subgroup>
              <CaseRow
                name="Laurence LaPointe"
                role="Catholic priest and former school chaplain"
                jurisdiction="Baltimore, Maryland"
                stage="Guilty plea / sentencing"
                date="November 4, 2026"
                registry="No prior registration noted"
                summary={"LaPointe pleaded guilty to a fourth-degree sex offense and common-law assault involving a Gilman School student in the 1970s. He received a three-year suspended sentence."}
                whyIncluded={"Religious and educational authority combined in a setting where accountability arrived decades after the conduct."}
                sources={[
                  { label: "Maryland Attorney General", href: "https://oag.maryland.gov/News/Pages/Attorney-General-Brown-Announces-Guilty-Plea-of-Catholic-Priest-to-Fourth-Degree-Sex-Offense-and-Assault.aspx" },
                  { label: "WEAA", href: "https://www.weaa.org/news/2026-11-05/former-gilman-school-pastor-pleads-guilty-to-sexually-abusing-a-students-in-the-1970s" },
                ]}
              />
              <Subgroup>Education / religious institutions</Subgroup>
              <CaseRow
                name="Gregory Gafford"
                role="Former music teacher"
                jurisdiction="Jacksonville, Florida"
                stage="Guilty plea / sentencing"
                date="November 5, 2026"
                registry="No prior registration noted"
                summary={"Gafford pleaded guilty to a reduced charge and received five years of sex-offender probation and credit for time served. Reporting also identified an earlier allegation involving a student in 2011. Registration is required following the current disposition."}
                whyIncluded={"The recurring student-related allegations make the history of school-based trust and the handling of earlier concerns relevant; the earlier allegation is not itself a conviction."}
                sources={[
                  { label: "Action News Jax", href: "https://www.actionnewsjax.com/news/local/former-jacksonville-teacher-arrested-lewd-molestation-pleads-guilty-lesser-charge/T7KGUURLXRCS5HGI5TDLLQORJA/" },
                ]}
              />
              <Subgroup>Education / youth sports</Subgroup>
              <CaseRow
                name="Eric Sean Williams"
                role="Substitute teacher and youth sports volunteer"
                jurisdiction="Fairfax County, Virginia"
                stage="Sentenced"
                date="November 6, 2026"
                registry="No prior registration noted"
                summary={"Williams was sentenced following an earlier guilty plea for sexual abuse of a child. The court imposed 40 years with all but 12 years and 11 months suspended."}
                whyIncluded={"Teaching, volunteering and sports are overlapping routes to community trust and contact with children."}
                sources={[
                  { label: "Annandale Today / prosecutor account", href: "https://annandaletoday.com/former-teacher-at-st-michael-sentenced-for-sexual-abuse/" },
                ]}
              />
              <Subgroup>Politics / civic leadership / education</Subgroup>
              <CaseRow
                name="David Elliott Pritt"
                role="Former state legislator and teacher"
                jurisdiction="West Virginia / federal"
                stage="Guilty plea"
                date="November 10, 2026"
                registry="No prior registration noted"
                summary={"Pritt pleaded guilty to attempted production of CSAM following communications with a minor. The broader prosecution also included allegations involving a student and witness interference."}
                whyIncluded={"Political standing and educational authority are two distinct sources of legitimacy. The adjudicated offense must be distinguished from other allegations in the prosecution."}
                sources={[
                  { label: "DOJ / USAO Southern District of West Virginia", href: "https://www.justice.gov/usao-sdwv/pr/ex-fayette-county-legislator-and-teacher-pleads-guilty-child-pornography-crime" },
                  { label: "West Virginia Public Broadcasting", href: "https://wvpublic.org/story/government/former-delegate-teacher-pleads-guilty-to-attempted-child-porn/" },
                ]}
              />
              <Subgroup>Household / caregiver authority</Subgroup>
              <CaseRow
                name="Arthur Martynuska"
                role="Household caregiver"
                jurisdiction="Western Pennsylvania / federal"
                stage="Sentenced"
                date="November 10, 2026"
                registry="No prior registration noted"
                summary={"Martynuska was sentenced to 20 years in federal prison for producing and distributing CSAM involving a child who lived in his home and was in his care."}
                whyIncluded={"The production offense arose from direct household access to a child, making the distinction between the creation of abuse material and its subsequent circulation important."}
                sources={[
                  { label: "DOJ / USAO Western District of Pennsylvania", href: "https://www.justice.gov/usao-wdpa/pr/pitcairn-resident-sentenced-two-decades-prison-production-and-distribution-child" },
                ]}
              />
              <Subgroup>Business / executive authority / public profile</Subgroup>
              <CaseRow
                name="Edward Kramer"
                role="Dragon Con co-founder"
                jurisdiction="Gwinnett County, Georgia"
                stage="Sentenced / probation revoked"
                date="November 12, 2026"
                registry="Registry status not mentioned"
                summary={"A judge revoked Kramer's first-offender status after probation violations and imposed a 40-year sentence with five years in prison. The proceedings stem from his 2000 arrest and 2013 plea; November's event was a revocation, not a new finding of sexual assault against additional victims."}
                whyIncluded={"The long procedural history of a prominent entertainment-industry figure illustrates delayed accountability. His prominence alone does not establish how the underlying offenses occurred."}
                sources={[
                  { label: "Gwinnett County District Attorney", href: "https://www.gwinnettcounty.com/-/news-events/news-releases/news-details/dracon-con-co-founder-jailed-for-child-molestation-case" },
                ]}
              />
              <Subgroup>Personal trust / caregiver access</Subgroup>
              <CaseRow
                name="Wade S. Christofferson"
                role="Trusted adult"
                jurisdiction="Ohio and Utah / federal"
                stage="Sentenced"
                date="November 17, 2026"
                registry="Registry status not mentioned"
                summary={"Christofferson was sentenced to 45 years in federal prison for sexual abuse involving minors in two states. Prosecutors also described historical allegations dating to the 1980s."}
                whyIncluded={"The prosecution identifies exploitation of established relationships of trust, with accountability occurring well after some of the reported conduct."}
                sources={[
                  { label: "DOJ / USAO Southern District of Ohio", href: "https://www.justice.gov/usao-sdoh/pr/dublin-man-who-sexually-abused-minors-ohio-utah-sentenced-45-years-prison" },
                ]}
              />
              <Subgroup>Politics / civic leadership / performing arts</Subgroup>
              <CaseRow
                name="Chad-Alan Carr"
                role="Former Gettysburg mayor and theater director"
                jurisdiction="Adams County, Pennsylvania"
                stage="Guilty plea"
                date="November 17, 2026"
                registry="No prior registration noted"
                summary={"Carr entered negotiated guilty pleas to a felony involving depiction of child sexual abuse and two misdemeanor corruption-of-minors counts. Other charges were withdrawn or dismissed. Reporting connects one case to his community theater work."}
                whyIncluded={"Community arts leadership provided a relationship with a young person involved in the case; elected office added public prominence but was not alleged to be the setting of the offenses."}
                sources={[
                  { label: "Hanover Evening Sun via AOL", href: "https://www.aol.com/articles/gettysburg-ex-mayor-pleads-guilty-172635000.html" },
                  { label: "LocalNews1", href: "https://localnews1.org/former-gettysburg-mayor-pleads-guilty-to-child-sexual-abuse-related-charges/" },
                ]}
              />
              <Subgroup>Household / caregiver authority</Subgroup>
              <CaseRow
                name="Samuel Cervantes"
                role="Entrusted caregiver"
                jurisdiction="Fulton County, Georgia"
                stage="Sentenced"
                date="November 23 announcement, 2026"
                registry="No prior registration noted"
                summary={"Cervantes was convicted and sentenced to life with the possibility of parole for sexual abuse of a child entrusted to his care while her mother attended a funeral out of state."}
                whyIncluded={"An ordinary arrangement for temporary care created the opportunity for abuse. The vulnerability arose from dependency on a familiar adult."}
                sources={[
                  { label: "CBS Atlanta / district attorney account", href: "https://www.cbsnews.com/atlanta/news/man-sentenced-to-life-for-sexually-abusing-7-year-old-while-her-mother-was-out-of-town-da-says/" },
                  { label: "Atlanta News First", href: "https://www.atlantanewsfirst.com/2026/11/23/man-sentenced-life-prison-sexually-abusing-7-year-old/" },
                ]}
              />
              <Subgroup>Personal access / household authority</Subgroup>
              <CaseRow
                name="Destiny Giuliano-Ahalt"
                role="Adult with access to very young children"
                jurisdiction="Maryland / federal"
                stage="Guilty plea"
                date="November 24, 2026"
                registry="No prior registration noted"
                summary={"Giuliano-Ahalt pleaded guilty in a federal case involving sexual abuse of three children under three years old and production and distribution of recordings of abuse."}
                whyIncluded={"The case involves direct physical access to exceptionally vulnerable children. The precise caregiving relationship is not disclosed in the federal release and should not be inferred."}
                sources={[
                  { label: "DOJ / USAO Maryland", href: "https://www.justice.gov/usao-md/pr/maryland-woman-pleads-guilty-sexually-exploiting-multiple-minors-under-three-years-old" },
                  { label: "Southern Maryland Chronicle", href: "https://southernmarylandchronicle.com/2026/11/29/chesapeake-beach-woman-guilty-plea-child-exploitation/" },
                ]}
              />
            </Section>

            <Section title="Civil / Administrative Actions" eyebrow="Civil and institutional accountability">
              <Subgroup>Clergy / institutional accountability</Subgroup>
              <CaseRow
                name="Archdiocese of New York"
                role="Catholic archdiocese"
                jurisdiction="New York"
                stage="Settlement finalized"
                date="November 5, 2026"
                registry="Registry status not mentioned"
                summary={"The archdiocese finalized an $800 million global settlement addressing approximately 1,300 sexual-abuse claims. The proposed agreement was announced in October; formal execution in November is the development tracked here."}
                whyIncluded={"The scale of the settlement reflects the long-term human and financial consequences of abuse within a trusted religious institution."}
                sources={[
                  { label: "Archdiocese settlement FAQ", href: "https://www.archny.org/posts/11052026-faq" },
                  { label: "Insurance Journal", href: "https://amp.insurancejournal.com/news/east/2026/11/06/891824.htm" },
                ]}
              />
              <Subgroup>Education / institutional oversight</Subgroup>
              <CaseRow
                name="Fresno Unified School District"
                role="Public school district / former substitute teacher Samuel Lofty Confectioner"
                jurisdiction="Fresno, California"
                stage="Civil settlement announced"
                date="November 19, 2026"
                registry="Previously registered"
                summary={"Attorneys announced a $1.8 million settlement involving allegations of abuse by a former substitute teacher from 2001 through 2003 and failures by school officials to intervene. Confectioner received a prison sentence and registration requirement in a separate student's case in 2007."}
                whyIncluded={"The allegations concern employee-student access and delayed intervention. The reported registration requirement came after the period of alleged abuse at issue in the civil case; earlier registration is not established."}
                sources={[
                  { label: "GV Wire / district response", href: "https://gvwire.com/2026/11/19/victims-attorneys-announce-1-8m-settlement-in-fresno-unified-sexual-abuse-case/" },
                ]}
              />
              <Subgroup>Clergy / institutional accountability</Subgroup>
              <CaseRow
                name="Archdiocese of Baltimore"
                role="Catholic archdiocese / bankruptcy proceedings"
                jurisdiction="Maryland / federal bankruptcy court"
                stage="Court ruling in civil case"
                date="November 23, 2026"
                registry="Registry status not mentioned"
                summary={"A bankruptcy judge set a January 31, 2027 deadline for reaching a final agreement. If negotiations fail, seven survivors' lawsuits may proceed in state court."}
                whyIncluded={"The ruling illustrates the procedural barriers survivors may face when seeking accountability from a large religious institution."}
                sources={[
                  { label: "The Baltimore Banner", href: "https://www.thebanner.com/community/religion/archdiocese-bankruptcy-case-UW25UZHZYNHLBPG7BZGYJC2EJE/" },
                ]}
              />
              <Subgroup>Education / professional access</Subgroup>
              <CaseRow
                name="Lawrence Public Schools"
                role="Public school district / former speech pathologist"
                jurisdiction="Lawrence, Kansas"
                stage="Civil settlement reported"
                date="November 25 reporting, 2026"
                registry="Registry status not mentioned"
                summary={"The school district agreed to a $1 million settlement, the first among five related lawsuits alleging sexual abuse by a former school speech pathologist."}
                whyIncluded={"Specialized school services are another setting in which children depend on adults with professional authority. Multiple civil claims raise questions about institutional responsibility."}
                sources={[
                  { label: "The Lawrence Times", href: "https://lawrencekstimes.com/2026/11/25/usd497-settles-first-lawsuit-1m/" },
                ]}
              />
            </Section>

            <Section title="Institutional Shielding & Findings" eyebrow="Oversight and structural risk">
              <Subgroup>Law enforcement / education / oversight failure</Subgroup>
              <CaseRow
                name="John Carrasquillo"
                role="Former corrections officer and school employee"
                jurisdiction="Central Florida"
                stage="Investigative report"
                date="November 13, 2026"
                registry="No prior registration noted"
                summary={"FOX 35 examined how a former corrections officer with substantiated internal-affairs findings of sexual misconduct later worked at Poinciana High School. The earlier sexual allegations did not result in arrests. His more recent school-related child-abuse charge concerns alleged nonsexual conduct, and he pleaded not guilty."}
                whyIncluded={"The accountability issue is how institutions respond to documented misconduct within trusted public roles. The report illustrates how risks can arise inside institutions that the public relies on for safety."}
                sources={[
                  { label: "FOX 35 investigative report", href: "https://www.fox35orlando.com/news/how-former-corrections-officer-history-sex-abuse-allegations-landed-job-working-kids" },
                ]}
              />
              <Subgroup>Education / systemic oversight failure</Subgroup>
              <CaseRow
                name="Bemidji Area Public Schools"
                role="Public school district / state civil rights investigation"
                jurisdiction="Minnesota"
                stage="AG report / investigative findings"
                date="November 18, 2026"
                registry="Registry status not mentioned"
                summary={"The Minnesota Department of Human Rights announced probable-cause findings of violations of state civil rights law involving sexual harassment of students by school staff and repeated failures by district leadership to stop it. Reporting describes allegations involving at least a dozen employees over nearly two decades."}
                whyIncluded={"This official investigation concerns systemic failures, not simply isolated allegations against one employee. It puts institutional responsibility at the center of prevention."}
                sources={[
                  { label: "Minnesota Department of Human Rights", href: "https://mn.gov/mdhr/news-community/newsroom/civilrightsupdates.jsp?id=1061-774785" },
                  { label: "Minnesota Reformer", href: "https://minnesotareformer.com/2026/11/18/state-bemidji-area-schools-mishandled-sexual-harassment-assault-allegations-for-nearly-20-years/" },
                ]}
              />
              <Subgroup>Education / religious institutions</Subgroup>
              <CaseRow
                name="Fairfield College Preparatory School"
                role="Jesuit school / former teacher"
                jurisdiction="Connecticut"
                stage="Accountability review underway"
                date="November 23 announcement, 2026"
                registry="Registry status not mentioned"
                summary={"The school retained an independent investigator after a second former student alleged sexual abuse by a former teacher. A settlement involving the first allegation was reached in October. The school said authorities had been notified."}
                whyIncluded={"Repeated allegations involving a trusted educator make the institutional response relevant. The investigation is ongoing and is not a finding of concealment or guilt."}
                sources={[
                  { label: "CT Insider", href: "https://www.ctinsider.com/news/article/fairfield-prep-investigator-sex-abuse-claims-22546106.php" },
                ]}
              />
            </Section>

            <Section title="Watchlist" eyebrow="Developments to monitor">
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                <li><strong>Bemidji Area Public Schools:</strong> monitor corrective action, state proceedings and any related civil litigation.</li>
                <li><strong>Bradley Borsuk / foster household:</strong> follow the investigation, any additional charges and the response of responsible institutions.</li>
                <li><strong>John Carrasquillo:</strong> monitor responses by the agencies involved and any further findings concerning the handling of misconduct.</li>
                <li><strong>Archdiocese of Baltimore:</strong> watch the January 31, 2027 settlement deadline and any resulting litigation.</li>
                <li><strong>Destiny Giuliano-Ahalt:</strong> sentencing is scheduled for February 11, 2027.</li>
              </ul>
            </Section>
            <section className="rounded-3xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700 shadow-sm sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-slate-950">Legal and registry note</h2>
              <p>Arrests, charges, indictments, civil allegations and investigative findings are not convictions. Defendants are presumed innocent unless and until proven guilty. Civil settlements, administrative findings and procedural rulings have their own legal posture and do not establish criminal guilt.</p>
              <p className="mt-3">Registry labels reflect only the reviewed public sources. Under the series display convention, “Registry status not mentioned” also appears as “Registry: No prior registration noted.” This does not establish that a person was never registered, and is not a nationwide registry search. A registration requirement following conviction does not establish prior registration. Where a registration requirement is documented after the underlying conduct, the timing is identified. Institutional entries may not concern an identifiable individual.</p>
              <p className="mt-3">This is a curated set of November developments, not a representative statistical sample or a measure of the prevalence of sexual offending.</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
