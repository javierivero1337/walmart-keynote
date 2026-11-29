import type { ComponentType } from "react";
import { LinkbertoStory } from "./LinkbertoStory";
import { LinkbertoWorkload } from "./LinkbertoWorkload";
import {
  Slide1Title,
  Slide2Intro,
  Slide3Catalyst,
  Slide3NormalcyBias,
  Slide4CurveIntro,
  Slide4Curve,
  Slide4WaterRise,
  Slide4Futuro,
  Slide4AgentDomains,
  Slide4MexicoAiAdoption,
  Slide4AgentWorkflow,
  Slide5Velocity,
  Slide5MuskAlgorithm,
  Slide6EntrenaIntro,
  Slide6Paradox,
  Slide6SelfPlayResult,
  Slide6HumanFeedback,
  Slide6ImprovementLoop,
  Slide7Trap,
  Slide8Pivot,
  Slide9Curiosity,
  Slide10Initiative,
  Slide11Optimism,
  Slide12Synthesis,
  Slide13Outro,
  Slide14CourseOffer,
  type WaterFillStage,
} from "./HumanStackSlides";

export interface SlideRuntimeProps {
  hideCollectiveLogo?: boolean;
  coverWebsiteLabel?: string;
  coverTitleLine1?: string;
  coverTitleLine2?: string;
  isFalsoStackTitleRevealed?: boolean;
  isStackTransitioning?: boolean;
  isSynthesisSubtextVisible?: boolean;
  onRevealSynthesisSubtext?: () => void;
  isAlphaZeroRevealed?: boolean;
  onRevealAlphaZero?: () => void;
  isHumanFeedbackRevealed?: boolean;
  curveMilestoneIndex?: number;
  waterFillStage?: WaterFillStage;
  onWaterFillComplete?: () => void;
  velocityCompanyIndex?: number;
  onSelectVelocityCompany?: (index: number) => void;
  muskStepIndex?: number;
  linkbertoStep?: number;
  onApproveLinkberto?: () => void;
  showLinkbertoTeam?: boolean;
  isOutroCollapsed?: boolean;
  enableHumanSkillBulletReveal?: boolean;
  isHumanSkillBulletsRevealed?: boolean;
}

export const SLIDE_COMPONENTS: Record<string, ComponentType<SlideRuntimeProps>> = {
  slide_1_title: Slide1Title,
  slide_2_intro: Slide2Intro,
  slide_3_catalyst: Slide3Catalyst,
  slide_3_normalcy_bias: Slide3NormalcyBias,
  slide_4_curve_intro: Slide4CurveIntro,
  slide_4_curve: Slide4Curve,
  slide_4_water_rise: Slide4WaterRise,
  slide_4_futuro: Slide4Futuro,
  slide_4_agent_domains: Slide4AgentDomains,
  slide_4_mexico_ai_adoption: Slide4MexicoAiAdoption,
  slide_4_agent_workflow: Slide4AgentWorkflow,
  slide_4_linkberto: LinkbertoStory,
  slide_4_linkberto_workload: LinkbertoWorkload,
  slide_5_velocity: Slide5Velocity,
  slide_5_musk_algorithm: Slide5MuskAlgorithm,
  slide_6_entrena_intro: Slide6EntrenaIntro,
  slide_6_paradox: Slide6Paradox,
  slide_6_self_play_result: Slide6SelfPlayResult,
  slide_6_human_feedback: Slide6HumanFeedback,
  slide_6_improvement_loop: Slide6ImprovementLoop,
  slide_7_trap: Slide7Trap,
  slide_8_pivot: Slide8Pivot,
  slide_9_curiosity: Slide9Curiosity,
  slide_10_initiative: Slide10Initiative,
  slide_11_optimism: Slide11Optimism,
  slide_12_synthesis: Slide12Synthesis,
  slide_13_outro: Slide13Outro,
  slide_14_course_offer: Slide14CourseOffer,
};

export {
  Slide1Title,
  Slide2Intro,
  Slide3Catalyst,
  Slide4CurveIntro,
  Slide4Curve,
  Slide4Futuro,
  Slide4AgentDomains,
  Slide4MexicoAiAdoption,
  Slide5Velocity,
  Slide5MuskAlgorithm,
  Slide6EntrenaIntro,
  Slide6Paradox,
  Slide6SelfPlayResult,
  Slide6HumanFeedback,
  Slide7Trap,
  Slide8Pivot,
  Slide9Curiosity,
  Slide10Initiative,
  Slide11Optimism,
  Slide12Synthesis,
  Slide13Outro,
};
