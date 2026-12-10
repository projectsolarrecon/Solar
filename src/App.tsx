import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';

import Layout from "./components/Layout";
import ScrollToTop from './components/ScrollToTop';
import GoogleAnalytics from './components/GoogleAnalytics';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogArchive from "./pages/BlogArchive";
import PolicingTheRegistryDisbelievingTheVictim from "./pages/blog/PolicingTheRegistryDisbelievingTheVictim";
import WhoChecksTheSupremeCourtsClaimsAboutDanger from "./pages/blog/WhoChecksTheSupremeCourtsClaimsAboutDanger";
import About from "./pages/About";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import Advocacy from "./pages/Advocacy";
import AdvocacyActionHub from "./pages/AdvocacyActionHub";
import NotFound from "./pages/NotFound";

// Auto-discover weekly pages under /resources/legislative-tracker
import LegislativeTracker from './pages/resources/LegislativeTracker';
const weeklyModules = import.meta.glob('./pages/resources/legislative-tracker/*.tsx');
// Accountability Watch (param-routed)
import AccountabilityWatchIndex from "./pages/resources/accountability-watch/Index";
import AccountabilityWatchWeekly from "./pages/resources/accountability-watch/Weekly";

// --- your blog + resource imports follow ---
import RethinkingRegistry from './pages/blog/RethinkingRegistry';
import LifeOnRegistry from './pages/blog/LifeOnRegistry';
import LegalRights from './pages/blog/LegalRights';
import DangerousMyth from './pages/blog/DangerousMyth';
import PrivateVsPublicDefender from './pages/blog/PrivateVsPublicDefender';
import PleaVsTrial from './pages/blog/PleaVsTrial';
import RegisterAllFelons from './pages/blog/RegisterAllFelons';
import VigilantismRegistry from './pages/blog/VigilantismRegistry';
import WhenSomeoneYouLoveIsAccused from './pages/blog/WhenSomeoneYouLoveIsAccused';
import HiddenCostsRegistries from './pages/blog/HiddenCostsRegistries';
import FederalSexCrimeProcess from './pages/blog/FederalSexCrimeProcess';
import StateSexCrimeProcess from './pages/blog/StateSexCrimeProcess';
import KnowYourRights from './pages/resources/KnowYourRights';
import HousingSearchGuide from './pages/resources/HousingSearchGuide';
import ReentryHousingDirectory from './pages/resources/ReentryHousingDirectory';
import JobSearchGuide from './pages/resources/JobSearchGuide';
import FederalProcessGuide from './pages/resources/FederalProcessGuide';
import StateProcessGuide from './pages/resources/StateProcessGuide';
import ReentryChecklist from './pages/resources/ReentryChecklist';
import MentalHealthDirectory from './pages/resources/MentalHealthDirectory';
import EmploymentDirectory from './pages/resources/EmploymentDirectory';
import FamilySupportGuide from './pages/resources/FamilySupportGuide';
import HighProfileCaseAnalysis from './pages/resources/HighProfileCaseAnalysis';
import ResearchDataResources from './pages/resources/ResearchDataResources';
import InterstateMovingGuide from './pages/resources/InterstateMovingGuide';
import InternationalTravelGuide from './pages/resources/InternationalTravelGuide';
import FinancialPlanningGuide from './pages/resources/FinancialPlanningGuide';
import FinancialSupportStrategies from './pages/resources/FinancialSupportStrategies';
import ResourceGuideSandbox from './pages/resources/ResourceGuideSandbox';
import RiskAssessmentGuide from './pages/resources/RiskAssessmentGuide';
import RecidivismEvidenceGuide from './pages/resources/RecidivismEvidenceGuide';
import RegistryEffectivenessEvidenceGuide from './pages/resources/RegistryEffectivenessEvidenceGuide';
import SupportedClaimsGuide from './pages/resources/SupportedClaimsGuide';
import RegistryComplianceVerificationGuide from './pages/resources/RegistryComplianceVerificationGuide';
import PoliceRegistryCPSEncountersGuide from './pages/resources/PoliceRegistryCPSEncountersGuide';
import HousingCrisisHomelessnessDisasterSurvivalGuide from './pages/resources/HousingCrisisHomelessnessDisasterSurvivalGuide';
import ScamsExtortionDoxxingHarassmentSurvivalGuide from './pages/resources/ScamsExtortionDoxxingHarassmentSurvivalGuide';
import LegislativeAdvocacyGuide from './pages/resources/LegislativeAdvocacyGuide';
import HighProfileCasesStrangerDanger from './pages/blog/HighProfileCasesStrangerDanger';
import FindingWorkAfterRegistry from './pages/blog/FindingWorkAfterRegistry';
import PoliticsAndHypocrisy from './pages/blog/PoliticsAndHypocrisy';
import TheEnforcers from './pages/blog/TheEnforcers';
import PoliticalTheater from './pages/blog/PoliticalTheater';
import CustodyWithoutCages from './pages/blog/CustodyWithoutCages';
import SanctuaryAndSilence from './pages/blog/SanctuaryAndSilence';
import PlayingFieldsAndSchoolyards from './pages/blog/PlayingFieldsAndSchoolyards';
import CommunityBetrayal from './pages/blog/CommunityBetrayal';
import TwoMenOneReleaseDate from "./pages/blog/TwoMenOneReleaseDate";
import WhoIsSOLAR from './pages/blog/WhoIsSOLAR';
import TenantRightsGuide from './pages/resources/TenantRightsGuide';
import WhenEverythingIsViolent from "./pages/blog/WhenEverythingIsViolent";
import BlogPost_DoNoHarm from './pages/blog/FirstDoNoHarm';
import CommunityTies from "./pages/blog/CommunityTies";
import ProfessionalLicensingGuide from "./pages/resources/ProfessionalLicensingGuide";
import ChildrenDisclosureToolkit from "./pages/resources/ChildrenDisclosureToolkit";
import InsideTheHouse from "./pages/blog/InsideTheHouse";
import AppealsGuide from "./pages/resources/AppealsGuide";
import SmallBusinessGuide from "./pages/resources/SmallBusinessGuide";
import ResidencyRestrictionsHousing from "./pages/blog/residency-restrictions-housing";
import PolicyAlternativesResidencyRestrictions from "./pages/resources/policy-alternatives-residency-restrictions";
import HighProfileCasesConclusion from "./pages/blog/2025-09-25-high-profile-cases-conclusion";
import BlogPopCultureSexCrime from "./pages/blog/BlogPopCultureSexCrime";
import WhySexOffenderRegistriesFailVictims from "./pages/blog/WhySexOffenderRegistriesFailVictims";
import WelcomeToTheNeighborhood from "./pages/blog/welcome-to-the-neighborhood";
import FollowTheMoney from "./pages/blog/FollowTheMoney";
import CommunityIntegrationGuide from "./pages/resources/community-integration-tips";
import FollowTheMoneyPart2 from "./pages/blog/FollowTheMoneyPart2";
import StateRegistryHub from "./pages/resources/state-registry";
import StateRegistryStatePage from "./pages/resources/state-registry/states/state";
import HalloweenSafetyMyth from "./pages/blog/HalloweenSafetyMyth";
import FollowTheMoneyPart3 from "./pages/blog/FollowTheMoneyPart3";
import FollowTheMoneyPart4 from "./pages/blog/FollowTheMoneyPart4";
import FollowTheMoneyPart5 from "./pages/blog/FollowTheMoneyPart5";
import WhatGoodistheRegistry from "./pages/blog/WhatGoodistheRegistry";
import FiftyLawsZeroLogic from "./pages/blog/FiftyLawsZeroLogic";
import CommunityReintegration from "./pages/blog/CommunityReintegration";
import ChildrenWeDontProtectPart1 from './pages/blog/ChildrenWeDontProtectPart1';
import TheCasesWeDontInvestigate from './pages/blog/TheCasesWeDontInvestigate';
import WhatPrisonIsActuallyLike from "./pages/blog/what-prison-is-actually-like";
import Prison_Dos_and_Donts_Guide from './pages/resources/Prison_Dos_and_Donts_Guide';
import UnderstandingRiskLevels from "./pages/blog/understanding-risk-levels";
import TheSafetyIllusion from './pages/blog/TheSafetyIllusion';
import WhenTheLabelBecomesTheTarget from './pages/blog/WhenTheLabelBecomesTheTarget';
import ThePeopleInTheRoom from "./pages/blog/ThePeopleInTheRoom";
import PrisonCommunicationMailVisitsMonitoring from "./pages/resources/PrisonCommunicationMailVisitsMonitoring";
import WeDontRegisterRisk from "./pages/blog/WeDontRegisterRisk";
import PermanentPunishmentPublicTemporaryShame from "./pages/blog/PermanentPunishmentPublicTemporaryShame";
import WhenRoomLaughsPolicyFails from "./pages/blog/WhenRoomLaughsPolicyFails";
import PrisonCultureMoralCertainty from "./pages/blog/PrisonCultureMoralCertainty";
import TheIllusionOfChildSafetyGradyJuddPoliceStingsTaylorCadle from "./pages/blog/TheIllusionOfChildSafetyGradyJuddPoliceStingsTaylorCadle";
import ChildSafetyTheaterIsntChildSafety from "./pages/blog/ChildSafetyTheaterIsntChildSafety";
import VancouverCasePublicListsNotPreventionPlan from "./pages/blog/VancouverCasePublicListsNotPreventionPlan";
import TheRegistryIsNotAPreventionPlan from "./pages/blog/the-registry-is-not-a-prevention-plan";
import SafetyZonesAreNotSafetySystems from "./pages/blog/safety-zones-are-not-safety-systems";
import PublicRegistriesDontExcuseInstitutionalFailure from "./pages/blog/PublicRegistriesDontExcuseInstitutionalFailure";
import TheDangerWasNeverQueerness from "./pages/blog/TheDangerWasNeverQueerness";
import WhyStrangerDangerBecameLawAndInstitutionalAbuseBecameAReport from "./pages/blog/WhyStrangerDangerBecameLawAndInstitutionalAbuseBecameAReport";
import TheChildrenWarnedThem from "./pages/blog/TheChildrenWarnedThem";
import GreenvilleCountyAllegationsRegistryMapsMiss from "./pages/blog/GreenvilleCountyAllegationsRegistryMapsMiss";
import CallingEverythingPedophiliaDoesNotProtectChildren from "./pages/blog/CallingEverythingPedophiliaDoesNotProtectChildren";
import AbuseAccessVulnerabilityNotJustAge from "./pages/blog/AbuseAccessVulnerabilityNotJustAge";
import PrimetimePredatorsStingCulture from "./pages/blog/PrimetimePredatorsStingCulture";
import ChildSafetyTheaterGoesLive from "./pages/blog/ChildSafetyTheaterGoesLive";
import AboveTheLawOrBecomingItManosphereChildSafetyHypocrisy from "./pages/blog/AboveTheLawOrBecomingItManosphereChildSafetyHypocrisy";
import SupervisionConditionsGuide from "./pages/resources/SupervisionConditionsGuide";
import LibertyForSomeRegistries from "./pages/blog/LibertyForSomeRegistries";
import SixteenChildrenNoRegistry from "./pages/blog/SixteenChildrenNoRegistry";
import RegisterEveryCrimeOrNone from "./pages/blog/RegisterEveryCrimeOrNone";
import WhyWePublishAccountabilityWatch from "./pages/blog/WhyWePublishAccountabilityWatch";
import TheCrimesWeMedicalize from "./pages/blog/TheCrimesWeMedicalize";
import TheRegistryPunishesAfterwardTrustedAccess from "./pages/blog/TheRegistryPunishesAfterwardTrustedAccess";
import EveryoneSawTheWarningSigns from "./pages/blog/EveryoneSawTheWarningSigns";
import ExposureIsNotPrevention from "./pages/blog/ExposureIsNotPrevention";
import EitherTheListWasArbitraryOrCongressHasSomeExplainingToDo from "./pages/blog/EitherTheListWasArbitraryOrCongressHasSomeExplainingToDo";
import ScottPetersonCaliforniaParoleRegistryRefusalBelieveChange from "./pages/blog/ScottPetersonCaliforniaParoleRegistryRefusalBelieveChange";
import TheRegistryTheCourtReviewedNoLongerExists from "./pages/blog/TheRegistryTheCourtReviewedNoLongerExists";
import WhoElseShouldKathleenParkerForgiveBehindBars from "./pages/blog/WhoElseShouldKathleenParkerForgiveBehindBars";
import WhatDoesASexOffenderLookLike from "./pages/blog/WhatDoesASexOffenderLookLike";
import NotYouDOJIndividualizedJustice from "./pages/blog/NotYouDOJIndividualizedJustice";
import TheManOnTheMapWasntTheDanger from "./pages/blog/TheManOnTheMapWasntTheDanger";
import ChrisHansenDoesntLikeFeelingExploited from "./pages/blog/ChrisHansenDoesntLikeFeelingExploited";
import AdamWalshAct20YearsResults from "./pages/blog/AdamWalshAct20YearsResults";
import ResultsDontSpeakForThemselves from "./pages/blog/ResultsDontSpeakForThemselves";
import ChrisHansenPrimetimeSpectacleOfPunishment from "./pages/blog/ChrisHansenPrimetimeSpectacleOfPunishment";
import SupportSubjectToModeratorApproval from "./pages/blog/SupportSubjectToModeratorApproval";
import PornhubSection230CsamAccountability from "./pages/blog/PornhubSection230CsamAccountability";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <ScrollToTop />
        <GoogleAnalytics />
        <Layout>
          <main>
            <Routes>
              {/* Main Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/advocacy" element={<Advocacy />} />
              <Route path="/advocacy/action-hub" element={<AdvocacyActionHub />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/archive" element={<BlogArchive />} />
              <Route path="/blog/support-subject-to-moderator-approval" element={<SupportSubjectToModeratorApproval />} />
              <Route path="/blog/pornhub-section-230-csam-accountability" element={<PornhubSection230CsamAccountability />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/blog/political-theater" element={<PoliticalTheater />} />

              {/* Resource Routes */}
              <Route path="/resources/know-your-rights" element={<KnowYourRights />} />
              <Route path="/resources/housing-search-guide" element={<HousingSearchGuide />} />
              <Route path="/resources/reentry-housing-directory" element={<ReentryHousingDirectory />} />
              <Route path="/resources/job-search-guide" element={<JobSearchGuide />} />
              <Route path="/resources/federal-process-guide" element={<FederalProcessGuide />} />
              <Route path="/resources/state-process-guide" element={<StateProcessGuide />} />
              <Route path="/resources/reentry-checklist" element={<ReentryChecklist />} />
              <Route path="/resources/mental-health-directory" element={<MentalHealthDirectory />} />
              <Route path="/resources/employment-directory" element={<EmploymentDirectory />} />
              <Route path="/resources/family-support-guide" element={<FamilySupportGuide />} />
              <Route path="/resources/high-profile-case-analysis" element={<HighProfileCaseAnalysis />} />
              <Route path="/resources/research-data-resources" element={<ResearchDataResources />} />
              <Route path="/resources/interstate-moving-guide" element={<InterstateMovingGuide />} />
              <Route path="/resources/international-travel-guide" element={<InternationalTravelGuide />} />
              <Route path="/resources/financial-planning-guide" element={<FinancialPlanningGuide />} />
              <Route path="/resources/financial-support-strategies" element={<FinancialSupportStrategies />} />
              <Route path="/resources/resource-guide-sandbox" element={<ResourceGuideSandbox />} />
              <Route path="/resources/risk-assessment-guide" element={<RiskAssessmentGuide />} />
              <Route path="/resources/recidivism-evidence-guide" element={<RecidivismEvidenceGuide />} />
              <Route path="/resources/registry-effectiveness-evidence-guide" element={<RegistryEffectivenessEvidenceGuide />} />
              <Route path="/resources/supported-claims-guide" element={<SupportedClaimsGuide />} />
              <Route path="/resources/registry-compliance-verification-guide" element={<RegistryComplianceVerificationGuide />} />
              <Route path="/resources/police-registry-cps-encounters" element={<PoliceRegistryCPSEncountersGuide />} />
              <Route path="/resources/housing-crisis-homelessness-disaster-survival-guide" element={<HousingCrisisHomelessnessDisasterSurvivalGuide />} />
              <Route path="/resources/scams-extortion-doxxing-harassment-survival-guide" element={<ScamsExtortionDoxxingHarassmentSurvivalGuide />} />
              <Route path="/resources/legislative-advocacy-guide" element={<LegislativeAdvocacyGuide />} />
              <Route path="/resources/tenant-rights" element={<TenantRightsGuide />} />
              <Route path="/resources/legislative-tracker" element={<LegislativeTracker />} />
              <Route path="/resources/legislative-tracker/:slug" element={<WeeklyUpdateLoader />} />
              <Route path="/resources/professional-licensing" element={<ProfessionalLicensingGuide />} />
              <Route path="/resources/children-disclosure-toolkit" element={<ChildrenDisclosureToolkit />} />
              <Route path="/resources/appeals-guide" element={<AppealsGuide />} />
              <Route path="/resources/small-business-guide" element={<SmallBusinessGuide />} />
              <Route path="/resources/policy-alternatives-residency-restrictions" element={<PolicyAlternativesResidencyRestrictions />} />
              {/* Accountability Watch */}
              <Route path="/resources/accountability-watch" element={<AccountabilityWatchIndex />} />
              <Route path="/resources/accountability-watch/:date" element={<AccountabilityWatchWeekly />} />
              <Route path="/resources/community-integration-tips" element={<CommunityIntegrationGuide />} />
              <Route path="/resources/state-registry" element={<StateRegistryHub />} />
              <Route path="/resources/state-registry/states/:state" element={<StateRegistryStatePage />} />
              <Route path="/resources/prison-dos-and-donts" element={<Prison_Dos_and_Donts_Guide />} />
              <Route path="/resources/supervision-conditions-guide" element={<SupervisionConditionsGuide />} />
              <Route path="/resources/prison-communication-mail-visits-monitoring" element={<PrisonCommunicationMailVisitsMonitoring />} />

              {/* Blog Routes */}
              <Route path="/blog/federal-sex-crime-process" element={<FederalSexCrimeProcess />} />
              <Route path="/blog/state-sex-crime-process" element={<StateSexCrimeProcess />} />
              <Route path="/blog/when-someone-you-love-is-accused" element={<WhenSomeoneYouLoveIsAccused />} />
              <Route path="/blog/hidden-costs-registries" element={<HiddenCostsRegistries />} />
              <Route path="/blog/plea-vs-trial" element={<PleaVsTrial />} />
              <Route path="/blog/private-vs-public-defender" element={<PrivateVsPublicDefender />} />
              <Route path="/blog/life-on-registry" element={<LifeOnRegistry />} />
              <Route path="/blog/rethinking-registry" element={<RethinkingRegistry />} />
              <Route path="/blog/legal-rights" element={<LegalRights />} />
              <Route path="/blog/dangerous-myth" element={<DangerousMyth />} />
              <Route path="/blog/vigilantism-registry" element={<VigilantismRegistry />} />
              <Route path="/blog/high-profile-cases-stranger-danger" element={<HighProfileCasesStrangerDanger />} />
              <Route path="/blog/finding-work-after-registry" element={<FindingWorkAfterRegistry />} />
              <Route path="/blog/politics-and-hypocrisy" element={<PoliticsAndHypocrisy />} />
              <Route path="/blog/the-enforcers" element={<TheEnforcers />} />
              <Route path="/blog/custody-without-cages" element={<CustodyWithoutCages />} />
              <Route path="/blog/sanctuary-and-silence" element={<SanctuaryAndSilence />} />
              <Route path="/blog/playing-fields-and-schoolyards" element={<PlayingFieldsAndSchoolyards />} />
              <Route path="/blog/community-betrayal" element={<CommunityBetrayal />} />
              <Route path="/blog/two-men-one-release-date" element={<TwoMenOneReleaseDate />} />
              <Route path="/blog/who-is-solar" element={<WhoIsSOLAR />} />
              <Route path="/blog/when-everything-is-violent" element={<WhenEverythingIsViolent />} />
              <Route path="/blog/first-do-no-harm" element={<BlogPost_DoNoHarm />} />
              <Route path="/blog/community-ties" element={<CommunityTies />} />
              <Route path="/blog/inside-the-house" element={<InsideTheHouse />} />
              <Route path="/blog/residency-restrictions-housing" element={<ResidencyRestrictionsHousing />} />
              <Route path="/blog/2025-09-25-high-profile-cases-conclusion" element={<HighProfileCasesConclusion />} />
              <Route path="/blog/classics-and-cancel-culture" element={<BlogPopCultureSexCrime />} />
              <Route path="/blog/why-sex-offender-registries-fail-victims" element={<WhySexOffenderRegistriesFailVictims />} />
              <Route path="/blog/welcome-to-the-neighborhood" element={<WelcomeToTheNeighborhood />} />
              <Route path="/blog/follow-the-money" element={<FollowTheMoney />} />
              <Route path="/blog/follow-the-money-part2" element={<FollowTheMoneyPart2 />} />
              <Route path="/blog/halloween-safety-myth" element={<HalloweenSafetyMyth />} />
              <Route path="/blog/follow-the-money-part-3" element={<FollowTheMoneyPart3 />} />
              <Route path="/blog/follow-the-money-part-4" element={<FollowTheMoneyPart4 />} />
              <Route path="/blog/follow-the-money-part-5" element={<FollowTheMoneyPart5 />} />
              <Route path="/blog/what-good-is-the-registry" element={<WhatGoodistheRegistry />} />
              <Route path="/blog/fifty-laws-zero-logic" element={<FiftyLawsZeroLogic />} />
              <Route path="/blog/community-reintegration" element={<CommunityReintegration />} />
              <Route path="/blog/children-we-dont-protect-part1" element={<ChildrenWeDontProtectPart1 />} />
              <Route path="/blog/the-cases-we-dont-investigate" element={<TheCasesWeDontInvestigate />} />
              <Route path="/blog/what-prison-is-actually-like" element={<WhatPrisonIsActuallyLike />} />
              <Route path="/blog/understanding-risk-levels" element={<UnderstandingRiskLevels />} />
              <Route path="/blog/the-safety-illusion" element={<TheSafetyIllusion />} />
              <Route path="/blog/when-the-label-becomes-the-target" element={<WhenTheLabelBecomesTheTarget />} />
              <Route path="/blog/the-people-in-the-room" element={<ThePeopleInTheRoom />} />
              <Route path="/blog/we-dont-register-risk" element={<WeDontRegisterRisk />} />
              <Route path="/blog/permanent-punishment-public-temporary-shame-powerful" element={<PermanentPunishmentPublicTemporaryShame />} />
              <Route path="/blog/when-the-room-laughs-policy-fails" element={<WhenRoomLaughsPolicyFails />} />
              <Route path="/blog/prison-culture-loves-moral-certainty-until-the-accused-works-there" element={<PrisonCultureMoralCertainty />} />
              <Route path="/blog/the-illusion-of-child-safety-grady-judd-police-stings-taylor-cadle" element={<TheIllusionOfChildSafetyGradyJuddPoliceStingsTaylorCadle />} />
              <Route path="/blog/child-safety-theater-isnt-child-safety" element={<ChildSafetyTheaterIsntChildSafety />} />
              <Route path="/blog/vancouver-case-public-lists-not-prevention-plan" element={<VancouverCasePublicListsNotPreventionPlan />} />
              <Route path="/blog/the-registry-is-not-a-prevention-plan" element={<TheRegistryIsNotAPreventionPlan />} />
              <Route path="/blog/safety-zones-are-not-safety-systems" element={<SafetyZonesAreNotSafetySystems />} />
              <Route path="/blog/public-registries-dont-excuse-institutional-failure" element={<PublicRegistriesDontExcuseInstitutionalFailure />} />
              <Route path="/blog/the-danger-was-never-queerness" element={<TheDangerWasNeverQueerness />} />
              <Route path="/blog/why-stranger-danger-became-law-and-institutional-abuse-became-a-report" element={<WhyStrangerDangerBecameLawAndInstitutionalAbuseBecameAReport />} />
              <Route path="/blog/the-children-warned-them" element={<TheChildrenWarnedThem />} />
              <Route path="/blog/greenville-county-allegations-registry-maps-miss" element={<GreenvilleCountyAllegationsRegistryMapsMiss />} />
              <Route path="/blog/calling-everything-pedophilia-does-not-protect-children" element={<CallingEverythingPedophiliaDoesNotProtectChildren />} />
              <Route path="/blog/abuse-access-vulnerability-not-just-age" element={<AbuseAccessVulnerabilityNotJustAge />} />
              <Route path="/blog/primetime-predators-sting-culture" element={<PrimetimePredatorsStingCulture />} />
              <Route path="/blog/child-safety-theater-goes-live" element={<ChildSafetyTheaterGoesLive />} />
              <Route path="/blog/above-the-law-or-becoming-it-manosphere-child-safety-hypocrisy" element={<AboveTheLawOrBecomingItManosphereChildSafetyHypocrisy />} />
              <Route path="/blog/liberty-for-some-registries-lifelong-punishment-american-exceptionalism" element={<LibertyForSomeRegistries />} />
              <Route path="/blog/sixteen-children-no-registry" element={<SixteenChildrenNoRegistry />} />
<Route
  path="/blog/register-every-crime-or-none"
  element={<RegisterEveryCrimeOrNone />}
/>
<Route
  path="/blog/register-all-felons"
  element={<RegisterEveryCrimeOrNone />}
/>
<Route
  path="/blog/why-we-publish-accountability-watch"
  element={<WhyWePublishAccountabilityWatch />}
/>
<Route
  path="/blog/the-crimes-we-medicalize-castration-arousal-testing-sex-offenses"
  element={<TheCrimesWeMedicalize />}
/>
<Route
  path="/blog/the-registry-punishes-afterward-trusted-access" element={<TheRegistryPunishesAfterwardTrustedAccess />} />
<Route
  path="/blog/everyone-saw-the-warning-signs"
  element={<EveryoneSawTheWarningSigns />} />
<Route
  path="/blog/exposure-is-not-prevention"
  element={<ExposureIsNotPrevention />} />
<Route
  path="/blog/either-the-list-was-arbitrary-or-congress-has-some-explaining-to-do"
 element={<EitherTheListWasArbitraryOrCongressHasSomeExplainingToDo />} />
<Route
  path="/blog/scott-peterson-california-parole-registry-refusal-believe-change" element={<ScottPetersonCaliforniaParoleRegistryRefusalBelieveChange />} />
<Route
  path="/blog/the-registry-the-court-reviewed-no-longer-exists"
element={<TheRegistryTheCourtReviewedNoLongerExists />} />
<Route
  path="/blog/who-else-should-kathleen-parker-forgive-behind-bars" element={<WhoElseShouldKathleenParkerForgiveBehindBars />} />
<Route
  path="/blog/what-does-a-sex-offender-look-like"
  element={<WhatDoesASexOffenderLookLike />} />
<Route
  path="/blog/not-you-doj-individualized-justice-registered-people" element={<NotYouDOJIndividualizedJustice />} />
<Route
  path="/blog/the-man-on-the-map-wasnt-the-danger"
  element={<TheManOnTheMapWasntTheDanger />} />
<Route
  path="/blog/chris-hansen-doesnt-like-feeling-exploited"
  element={<ChrisHansenDoesntLikeFeelingExploited />} />
<Route
  path="/blog/adam-walsh-act-20-years-results"
  element={<AdamWalshAct20YearsResults />} />
<Route
  path="/blog/results-dont-speak-for-themselves"
  element={<ResultsDontSpeakForThemselves />} />
<Route
  path="/blog/chris-hansen-primetime-spectacle-of-punishment"
  element={<ChrisHansenPrimetimeSpectacleOfPunishment />} />

              <Route path="/blog/policing-the-registry-disbelieving-the-victim" element={<PolicingTheRegistryDisbelievingTheVictim />} />
              <Route path="/blog/who-checks-the-supreme-courts-claims-about-danger" element={<WhoChecksTheSupremeCourtsClaimsAboutDanger />} />

              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </Layout>
      </div>
    </Router>
  );
}

function WeeklyUpdateLoader(): JSX.Element {
  const { slug } = useParams();
  if (!slug) return <div className="p-6">Update not found.</div>;

  const matchKey = Object.keys(weeklyModules).find(k => k.endsWith(`/${slug}.tsx`));
  if (!matchKey) return <div className="p-6">Update not found.</div>;

  const LazyComp = lazy(weeklyModules[matchKey] as any);

  return (
    <Suspense fallback={<div className="p-6">Loading…</div>}>
      <LazyComp />
    </Suspense>
  );
}

export default App;