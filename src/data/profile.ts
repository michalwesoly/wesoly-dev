// Facts shown in "§ 03 Background" on the home page. Edit freely.

// The numbered list next to the background text.
export const FOCUS = [
  {
    title: "Incident response",
    text: "Triage, investigation and containment, from first alert to lessons learned.",
  },
  {
    title: "Detection & hunting",
    text: "Threat hunting and IOC/TTP analysis mapped to MITRE ATT&CK.",
  },
  {
    title: "AI security",
    text: "How LLMs and agents get attacked, and what responders need to see when they do.",
  },
];

// Certifications in order. A certification with pending: true is drawn as a dashed
// placeholder; set pending to false and add the year once it is earned.
export const CERTIFICATIONS: { name: string; year?: string; pending?: boolean }[] = [
  { name: "CompTIA Security+", year: "2025" },
  { name: "CompTIA SecAI+", pending: true },
  { name: "Microsoft SC-500", pending: true },
];

export const TOOLS = [
  "Splunk · SPL",
  "Google SecOps · YARA-L",
  "CrowdStrike Falcon · CQL",
  "Microsoft Defender XDR · KQL",
  "Torq · SOAR",
  "Wiz",
  "Proofpoint",
  "MITRE ATT&CK · ATLAS",
  "Python",
  "Go (learning)",
];
