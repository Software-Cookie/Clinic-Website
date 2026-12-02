export type VerticalId = "dental" | "cosmetic" | "physio" | "law" | "accounting";

export type Service = {
  slug: string;
  name: string;
  summary: string;
  detail: string;
  includes: string[];
};

export type Vertical = {
  id: VerticalId;
  label: string;
  schemaType: string;
  fallbackName: string;
  sceneAlt: string;
  description: string;
  problemTitle: string;
  problems: { title: string; body: string }[];
  solutionTitle: string;
  solutionBody: string;
  services: Service[];
  approach: { title: string; body: string }[];
};

export const verticals: Record<VerticalId, Vertical> = {
  dental: {
    id: "dental",
    label: "Dental clinic",
    schemaType: "Dentist",
    fallbackName: "Your dental clinic",
    sceneAlt: "A 3D tooth that opens into a cross-section as you scroll",
    description: "Dental care with clear explanations, planned treatment and appointments you can book online.",
    problemTitle: "Small dental problems rarely stay small.",
    problems: [
      { title: "A twinge you keep ignoring", body: "Sensitivity to cold or sweet food can have several causes. An examination finds out which one you have." },
      { title: "Putting off the dentist", body: "Worry about pain or cost keeps many people away. You should know what will happen, and what it costs, before anything starts." },
      { title: "Advice that doesn't add up", body: "Treatment is easier to agree to when someone shows you what they found and explains your options." },
    ],
    solutionTitle: "See what's happening. Then decide together.",
    solutionBody: "Choose a treatment to learn what it involves, who it suits and how to book it.",
    services: [
      { slug: "check-ups", name: "Check-ups and cleaning", summary: "A full look at your teeth and gums, with a professional clean.", detail: "Routine visits help catch decay and gum problems while they are simpler to treat.", includes: ["Teeth and gum examination", "Scale and polish", "Home care advice"] },
      { slug: "restorative", name: "Fillings and root canal", summary: "Repair damaged teeth and treat infection inside the tooth.", detail: "Your dentist explains how far the damage goes and which repair fits it.", includes: ["Diagnosis and X-rays where needed", "Tooth-coloured restorations", "Root canal treatment"] },
      { slug: "implants", name: "Dental implants", summary: "A fixed replacement for one or more missing teeth.", detail: "Implants are not right for everyone. An assessment checks your bone and gum health first.", includes: ["Suitability assessment", "Written treatment plan", "Follow-up care"] },
      { slug: "aligners", name: "Braces and aligners", summary: "Straighten teeth and correct your bite.", detail: "Compare fixed braces and clear aligners based on your teeth, routine and budget.", includes: ["Bite assessment", "Options compared", "Progress reviews"] },
    ],
    approach: [
      { title: "Examine", body: "We look first and record what we find." },
      { title: "Explain", body: "You see your options, with costs, before you decide." },
      { title: "Treat and review", body: "Treatment follows the plan you agreed, with a follow-up." },
    ],
  },
  cosmetic: {
    id: "cosmetic",
    label: "Cosmetic and dermatology clinic",
    schemaType: "MedicalClinic",
    fallbackName: "Your skin clinic",
    sceneAlt: "A 3D glass serum bottle with floating droplets",
    description: "Skin assessments and cosmetic treatment plans shaped around your skin and your goals.",
    problemTitle: "Good skincare shouldn't be guesswork.",
    problems: [
      { title: "A shelf of products that don't help", body: "What works depends on your skin type and condition, so advice needs to start there." },
      { title: "Conflicting advice online", body: "A skin assessment replaces trends with a recommendation made for you." },
      { title: "Worry about looking overdone", body: "You should be able to discuss the result you want, and what is realistic, before any treatment." },
    ],
    solutionTitle: "A plan made for your skin.",
    solutionBody: "Choose a treatment to see what it involves and whether it may suit you.",
    services: [
      { slug: "skin-assessment", name: "Skin assessment", summary: "Understand your skin type, concerns and options.", detail: "A consultation to review your skin, history and current routine.", includes: ["Skin and history review", "Routine advice", "Personal treatment plan"] },
      { slug: "acne-pigmentation", name: "Acne and pigmentation", summary: "Treatment for breakouts, marks and uneven tone.", detail: "The right approach depends on the cause, so assessment comes first.", includes: ["Cause assessment", "Treatment options", "Progress reviews"] },
      { slug: "peels-facials", name: "Medical peels and facials", summary: "Clinical treatments chosen for your skin.", detail: "Your clinician explains preparation, downtime and aftercare in advance.", includes: ["Suitability check", "In-clinic treatment", "Aftercare guidance"] },
      { slug: "injectables", name: "Anti-wrinkle and fillers", summary: "Subtle treatment planned with a qualified clinician.", detail: "A consultation covers suitability, risks and realistic results before any treatment.", includes: ["Medical consultation", "Risks explained", "Follow-up review"] },
    ],
    approach: [
      { title: "Assess", body: "We start with your skin and medical history." },
      { title: "Plan", body: "You get clear options, risks and costs." },
      { title: "Care", body: "Treatment and aftercare follow your plan." },
    ],
  },
  physio: {
    id: "physio",
    label: "Physiotherapy centre",
    schemaType: "Physiotherapy",
    fallbackName: "Your physiotherapy centre",
    sceneAlt: "A 3D knee joint that bends as you scroll",
    description: "Physiotherapy assessment and rehabilitation plans to help you move with confidence.",
    problemTitle: "Pain changes how you move.",
    problems: [
      { title: "Stiffness that won't ease", body: "When a joint stops moving well, the body works around it. An assessment finds where the problem starts." },
      { title: "An injury that keeps returning", body: "Resting can settle symptoms without restoring strength or control." },
      { title: "Recovery without a plan", body: "After surgery or injury, knowing what to do each week makes progress easier to follow." },
    ],
    solutionTitle: "Find the cause. Rebuild the movement.",
    solutionBody: "Choose a service to see how assessment and rehabilitation work.",
    services: [
      { slug: "assessment", name: "Movement assessment", summary: "Find what is limiting your movement.", detail: "A hands-on assessment of your pain, strength and range of motion.", includes: ["History and goals", "Movement testing", "Rehabilitation plan"] },
      { slug: "sports-injury", name: "Sports injury rehab", summary: "A staged return to training and sport.", detail: "Your plan progresses based on how your body responds.", includes: ["Injury assessment", "Strength programme", "Return-to-sport stages"] },
      { slug: "post-surgery", name: "Post-surgery recovery", summary: "Rehabilitation that follows your surgeon's guidance.", detail: "We coordinate exercises and milestones with your post-operative instructions.", includes: ["Post-operative review", "Guided exercises", "Milestone tracking"] },
      { slug: "back-neck", name: "Back and neck pain", summary: "Care for persistent or recurring pain.", detail: "Treatment combines hands-on care, exercise and advice for daily life.", includes: ["Posture and movement review", "Manual therapy", "Home exercises"] },
    ],
    approach: [
      { title: "Assess", body: "We find what is limiting your movement." },
      { title: "Rebuild", body: "You follow a plan matched to your goals." },
      { title: "Return", body: "We help you get back to what you do." },
    ],
  },
  law: {
    id: "law",
    label: "Law firm",
    schemaType: "LegalService",
    fallbackName: "Your law firm",
    sceneAlt: "A 3D bronze scale of justice that settles into balance",
    description: "Clear legal advice, a defined strategy and direct access to the people handling your matter.",
    problemTitle: "Legal trouble rarely waits for a good time.",
    problems: [
      { title: "You don't know where you stand", body: "Rights, deadlines and risks are hard to judge when you are in the middle of a dispute." },
      { title: "The process feels opaque", body: "You should know the next step, who is handling it and what it is likely to cost." },
      { title: "One decision can carry weight", body: "Advice taken before you sign, reply or file can keep more options open." },
    ],
    solutionTitle: "Clear advice. A considered strategy.",
    solutionBody: "Choose a practice area to see how we can help with your matter.",
    services: [
      { slug: "corporate", name: "Corporate and commercial", summary: "Advice for companies, founders and transactions.", detail: "From formation to agreements and governance.", includes: ["Contracts", "Company matters", "Transaction support"] },
      { slug: "disputes", name: "Civil disputes", summary: "Negotiation, settlement and litigation.", detail: "We assess your position and explain the routes open to you.", includes: ["Case assessment", "Negotiation", "Court representation"] },
      { slug: "property", name: "Property law", summary: "Title, transactions and property disputes.", detail: "Review documents and risks before you commit.", includes: ["Title review", "Sale and lease documents", "Dispute advice"] },
      { slug: "family", name: "Family law", summary: "Discreet advice through difficult decisions.", detail: "Understand your rights and options in confidence.", includes: ["Confidential consultation", "Mediation support", "Court representation"] },
    ],
    approach: [
      { title: "Listen", body: "We take the full facts, in confidence." },
      { title: "Advise", body: "You get your options, risks and likely costs." },
      { title: "Act", body: "We carry out the strategy you approve." },
    ],
  },
  accounting: {
    id: "accounting",
    label: "Accounting firm",
    schemaType: "AccountingService",
    fallbackName: "Your accounting firm",
    sceneAlt: "3D glass columns that move from disorder into alignment",
    description: "Accounting, tax and advisory support that keeps your numbers clear and your filings on time.",
    problemTitle: "Unclear numbers lead to unclear decisions.",
    problems: [
      { title: "Deadlines that creep up", body: "Late filings add avoidable stress and can bring penalties." },
      { title: "Books you can't read", body: "If reports don't answer your questions, they aren't helping you run the business." },
      { title: "Tax questions without answers", body: "Planning works best before the year ends, not when the return is due." },
    ],
    solutionTitle: "Order in the numbers. Confidence in the decision.",
    solutionBody: "Choose a service to see what we take care of for you.",
    services: [
      { slug: "tax", name: "Tax planning and filing", summary: "Compliant filing with planning through the year.", detail: "We prepare your returns and review your position ahead of deadlines.", includes: ["Return preparation", "Tax planning review", "Notice support"] },
      { slug: "bookkeeping", name: "Bookkeeping", summary: "Accurate records and regular reporting.", detail: "Keep your accounts current and ready when you need them.", includes: ["Transaction records", "Reconciliations", "Monthly reports"] },
      { slug: "audit", name: "Audit and assurance", summary: "Independent review of your financial statements.", detail: "We plan the work with you and explain what we need early.", includes: ["Audit planning", "Statement review", "Findings report"] },
      { slug: "advisory", name: "Business advisory", summary: "Financial insight for your next decision.", detail: "Budgets, forecasts and structure for growing businesses.", includes: ["Budgets and forecasts", "Cash flow review", "Structuring advice"] },
    ],
    approach: [
      { title: "Review", body: "We look at where your finances stand today." },
      { title: "Organise", body: "We set up records, timelines and responsibilities." },
      { title: "Advise", body: "You get regular, plain-language reporting." },
    ],
  },
};

const requested = process.env.NEXT_PUBLIC_VERTICAL as VerticalId | undefined;
export const activeVertical: Vertical = (requested && verticals[requested]) || verticals.dental;
