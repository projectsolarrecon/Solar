// All event names and parameters are validated here before they can reach GA.
export type EventParams = Record<string, string | number>;
const searchTopics: ReadonlyArray<readonly [string, readonly string[]]> = [
  [
    "registry_relief",
    [
      "registry removal",
      "registration removal",
      "deregistration",
      "off the registry",
      "relief",
      "termination of registration",
      "petition for removal"
    ]
  ],
  [
    "international_travel",
    [
      "international travel",
      "passport",
      "foreign travel",
      "international megan",
      "travel abroad"
    ]
  ],
  [
    "interstate_moving",
    [
      "interstate",
      "relocation",
      "moving",
      "move to",
      "transfer"
    ]
  ],
  [
    "housing",
    [
      "housing",
      "residency",
      "residence restrictions",
      "homeless",
      "rent",
      "tenant"
    ]
  ],
  [
    "employment",
    [
      "employment",
      "job",
      "jobs",
      "career",
      "apprenticeship",
      "licensing",
      "workforce"
    ]
  ],
  [
    "supervision",
    [
      "supervised release",
      "probation",
      "parole",
      "supervision",
      "early termination"
    ]
  ],
  [
    "registration_compliance",
    [
      "registration",
      "register",
      "sorna",
      "verification",
      "reporting",
      "registry rules",
      "online identifiers"
    ]
  ],
  [
    "legal_process",
    [
      "appeal",
      "sentencing",
      "court",
      "courts",
      "legal",
      "attorney",
      "lawyer"
    ]
  ],
  [
    "legislation",
    [
      "legislation",
      "legislative",
      "bill",
      "bills",
      "implementation"
    ]
  ],
  [
    "family_support",
    [
      "family",
      "children",
      "disclosure",
      "support group"
    ]
  ],
  [
    "health",
    [
      "health care",
      "healthcare",
      "mental health",
      "therapy",
      "treatment"
    ]
  ],
  [
    "research",
    [
      "research",
      "recidivism",
      "risk assessment",
      "evidence",
      "statistics"
    ]
  ],
  [
    "advocacy",
    [
      "advocacy",
      "reform",
      "recon"
    ]
  ],
  [
    "reentry",
    [
      "reentry",
      "prison",
      "release",
      "financial"
    ]
  ]
];
const stateNames = "alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new hampshire|new jersey|new mexico|new york|north carolina|north dakota|ohio|oklahoma|oregon|pennsylvania|rhode island|south carolina|south dakota|tennessee|texas|utah|vermont|virginia|washington|west virginia|wisconsin|wyoming".split("|");
const states = "al ak az ar ca co ct de fl ga hi id il in ia ks ky la me md ma mi mn ms mo mt ne nv nh nj nm ny nc nd oh ok or pa ri sc sd tn tx ut vt va wa wv wi wy".split(" ");
const employmentLinks = new Map<string,string>([
  [
    "https://www.careeronestop.org/JusticeImpacted/default.aspx",
    "careerOneStopJustice"
  ],
  [
    "https://www.careeronestop.org/LocalHelp/AmericanJobCenters/american-job-centers.aspx",
    "careerOneStopAjc"
  ],
  [
    "https://www.careeronestop.org/JusticeImpacted/Toolkit/find-reentry-programs.aspx",
    "careerOneStopReentry"
  ],
  [
    "https://www.apprenticeship.gov/",
    "apprenticeshipHome"
  ],
  [
    "https://www.apprenticeship.gov/career-seekers/with-employment-barriers",
    "apprenticeshipBarriers"
  ],
  [
    "https://www.dol.gov/agencies/eta/reentry",
    "dolReentry"
  ],
  [
    "https://secondchancebusinesscoalition.org/",
    "secondChanceBusinessCoalition"
  ],
  [
    "https://secondchancebusinesscoalition.org/find-partners",
    "scbcPartnerMap"
  ],
  [
    "https://www.honestjobs.com/for-job-seekers",
    "honestJobs"
  ],
  [
    "https://clearinghouse.lac.org/",
    "hireNetworkClearinghouse"
  ],
  [
    "https://jailstojobs.org/",
    "jailsToJobs"
  ],
  [
    "https://bonds4jobs.com/",
    "federalBonding"
  ],
  [
    "https://www.dol.gov/agencies/eta/wotc",
    "dolWotc"
  ],
  [
    "https://www.irs.gov/businesses/small-businesses-self-employed/work-opportunity-tax-credit",
    "irsWotc"
  ],
  [
    "https://consumer.ftc.gov/articles/employer-background-checks-and-your-rights",
    "ftcBackgroundChecks"
  ],
  [
    "https://www.eeoc.gov/arrestandconviction",
    "eeocArrestConviction"
  ],
  [
    "https://help.lyft.com/hc/en-us/all/articles/115012925687-Driver-requirements",
    "lyftDriverRequirements"
  ],
  [
    "https://www.uber.com/us/en/newsroom/background-checks/",
    "uberBackgroundChecks"
  ],
  [
    "https://careers.walmart.com/",
    "walmartCareers"
  ],
  [
    "https://corporate.target.com/careers",
    "targetCareers"
  ],
  [
    "https://careers.homedepot.com/",
    "homeDepotCareers"
  ],
  [
    "https://talent.lowes.com/us/en",
    "lowesCareers"
  ],
  [
    "https://www.thekrogerco.com/careers/",
    "krogerCareers"
  ],
  [
    "https://careers.mcdonalds.com/",
    "mcdonaldsCareers"
  ],
  [
    "https://www.amazon.jobs/",
    "amazonJobs"
  ],
  [
    "https://www.jobs-ups.com/",
    "upsJobs"
  ],
  [
    "https://careers.fedex.com/",
    "fedexCareers"
  ],
  [
    "https://www.aramarkcareers.com/",
    "aramarkCareers"
  ],
  [
    "https://www.compassgroupcareers.com/",
    "compassCareers"
  ],
  [
    "https://us.sodexo.com/careers",
    "sodexoCareers"
  ],
  [
    "https://careers.wm.com/",
    "wasteManagementCareers"
  ],
  [
    "https://careers.marriott.com/",
    "marriottCareers"
  ],
  [
    "https://jobs.hilton.com/us/en",
    "hiltonCareers"
  ],
  [
    "https://www.randstadusa.com/jobs/",
    "randstadJobs"
  ]
]);
const approvedDomains = new Set(["www.narsol.org","narsol.org","all4consolaws.org","www.all4consolaws.org","smart.ojp.gov","www.justice.gov","www.uscourts.gov","www.ussc.gov","bjs.ojp.gov","www.federalregister.gov","travel.state.gov","interstatecompact.org","compacts.csg.org","www.congress.gov","www.govinfo.gov","www.aclu.org","www.nacdl.org","www.law.cornell.edu","www.legislature.gov","www.careeronestop.org","www.apprenticeship.gov","www.dol.gov","www.eeoc.gov","www.honestjobs.com"]);
const resources = new Set(employmentLinks.values());
const positions = ["ineffective","lasting-harm","closer-to-home","inconsistent-danger","punitive","one-size-fits-all","permanent-underclass","recon"];
const recipients = ["state-lawmaker","federal-lawmaker","local-official","journalist"];
const formats = ["email","phone","letter","testimony","letter-to-editor"];
const searchSurfaces = ["site","state_registry","legislative_tracker"];
const forms = ["contact","resource_request","newsletter"];
const shareMethods = ["facebook","x","linkedin","reddit","whatsapp","telegram","email","copy_link"];
const topicIds = new Set([...searchTopics.map(([id]) => id), "state_lookup", "other"]);
function member(v: unknown, list: readonly string[] | ReadonlySet<string>): v is string {
  return typeof v === "string" && (Array.isArray(list) ? list.includes(v) : (list as ReadonlySet<string>).has(v));
}
function normalizeQuery(query: string): string {
  return query.toLowerCase().trim().replace(/\s+/g, " ");
}
// Never return any substring of the typed text. Only fixed topic IDs.
export function classifySearch(query: string): { search_topic: string; state_code?: string } {
  const q = normalizeQuery(query);
  const state = stateNames.indexOf(q);
  if (state >= 0) return { search_topic: "state_lookup", state_code: states[state] };
  for (const [id, terms] of searchTopics) {
    if (terms.some(term => (" " + q.replace(/[^a-z ]/g, " ") + " ").includes(" " + term + " "))) return { search_topic: id };
  }
  return { search_topic: "other" };
}
export function searchPayload(surface: string, query: string, count: number) {
  const q = normalizeQuery(query);
  if (q.length < 2 || !Number.isFinite(count) || count < 0) return null;
  const stateCode = surface === "state_registry" && states.includes(q) ? q : undefined;
  return { search_surface: surface, ...(stateCode ? { search_topic: "state_lookup", state_code: stateCode } : classifySearch(q)), result_band: count === 0 ? "none" : count === 1 ? "one" : count <= 5 ? "two_to_five" : "six_plus" };
}
export function classifyLink(raw: string, origin: string, allowed: ReadonlySet<string>): { name: string; params: EventParams } | null {
  try {
    const u = new URL(raw, origin);
    if (!["http:","https:"].includes(u.protocol) || u.username || u.password) return null;
    if (u.origin === origin) {
      const path = u.pathname === "/" ? "/" : u.pathname.replace(/\/+$/, "");
      if (!allowed.has(path)) return null;
      if (/^\/resources\/state-registry\/states\/[a-z]{2}$/.test(path)) return {name:"solar_resource_select",params:{target_path:path}};
      if (/^\/resources\/(legislative-tracker|accountability-watch)\/[^/]+$/.test(path) || path === "/advocacy/action-hub" || path.startsWith("/resources/") || path.startsWith("/blog/")) return {name:"solar_resource_select",params:{target_path:path}};
      return null;
    }
    const clean = u.origin + u.pathname;
    const resource = employmentLinks.get(clean);
    if (resource) return {name:"solar_outbound",params:{resource_id:resource}};
    if (approvedDomains.has(u.hostname)) return {name:"solar_outbound",params:{resource_domain:u.hostname}};
    return null;
  } catch { return null; }
}
// Construct a new object from recognized keys only. Unknown names, values and
// paths fail closed; no arbitrary object is spread into a Google event.
export function validateEvent(name: string, input: Record<string, unknown>, allowed: ReadonlySet<string>): EventParams | null {
  const out: EventParams = {};
  const take = (key: string, list: readonly string[] | ReadonlySet<string>, required = true) => {
    const value = input[key];
    if (value === undefined && !required) return true;
    if (!member(value, list)) return false;
    out[key] = value; return true;
  };
  switch(name) {
    case "solar_search":
      if (!take("search_surface",searchSurfaces) || !take("search_topic",topicIds) || !take("result_band",["none","one","two_to_five","six_plus"]) || !take("state_code",states,false)) return null;
      break;
    case "solar_search_select":
      if (!take("search_surface",searchSurfaces) || !take("target_path",allowed)) return null;
      break;
    case "solar_resource_select":
      if (!take("target_path",allowed)) return null;
      break;
    case "solar_outbound":
      if (input.resource_id !== undefined) { if (!take("resource_id",resources)) return null; }
      else if (!take("resource_domain",approvedDomains)) return null;
      break;
    case "solar_share":
      if (!take("share_method",shareMethods)) return null;
      break;
    case "solar_read_depth":
      if (input.depth !== 25 && input.depth !== 50 && input.depth !== 75 && input.depth !== 90) return null;
      out.depth = input.depth; break;
    case "solar_form":
      if (!take("form_type",forms) || !take("form_stage",["start","attempt","success","error"])) return null;
      break;
    case "solar_advocacy":
      if (!take("advocacy_action",["context_open","draft_ready","copy","print","reset"]) || !take("policy_topic",positions,false) || !take("recipient_type",recipients,false) || !take("message_format",formats,false) || !take("source_path",allowed,false)) return null;
      break;
    case "solar_script_copy":
    case "solar_print":
      break;
    default: return null;
  }
  return out;
}
