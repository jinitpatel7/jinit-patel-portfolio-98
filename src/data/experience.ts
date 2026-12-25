import type { ImageMetadata } from "astro";
import vertiv from "@/assets/logos/vertiv.png";
import osuArc from "@/assets/logos/osu-arc.jpg";
import sgt from "@/assets/logos/sgt.jpg";
import buckeyeVertical from "@/assets/logos/buckeye-vertical.jpg";
import bsli from "@/assets/logos/bsli.png";
import hondajet from "@/assets/logos/hondajet.png";

export interface Role {
  /** Used in links such as /experience#honda. */
  id: string;
  kind: "Work" | "Research" | "Team";
  company: string;
  role: string;
  dates: string;
  place?: string;
  logo: ImageMetadata;
  url: string;
  highlight: { value: string; label: string };
  points: string[];
  /** Links the role to a case study in projects.ts. */
  projectId?: string;
}

const all: Role[] = [
  {
    id: "honda",
    kind: "Work",
    company: "Honda Aircraft Company",
    role: "Propulsion & Fuel Systems Engineering Intern",
    dates: "May 2026 – August 2026",
    place: "Greensboro, NC",
    logo: hondajet,
    url: "https://www.hondajet.com/",
    highlight: { value: "3.5 → 5.2", label: "air exchanges per minute in the critical zone" },
    points: [
      "Ran geometry sensitivity analyses on a 17-chamber, 32-port flammable-fluid ventilation network in Amesim, and found the restriction and orifice change that raised critical-zone airflow.",
      "Owned the design, build and test of a modular airflow rig with 10 differential-pressure channels, using CATIA, CNC machining, TIG welding and 3D-printed ducting.",
      "Automated extraction of 416 mass-flow outputs per simulation batch with Python, Excel/VBA and MATLAB, saving 55 minutes every batch.",
      "Cleaned up rig pressure data with FFT analysis and a 1 Hz, 4th-order low-pass filter.",
    ],
    projectId: "honda-ventilation",
  },
  {
    id: "vertiv",
    kind: "Work",
    company: "Vertiv",
    role: "Mechanical Engineering Intern",
    dates: "May 2025 – September 2025",
    place: "Delaware, OH",
    logo: vertiv,
    url: "https://www.vertiv.com/en-us/",
    highlight: { value: "75+", label: "electromechanical components in Creo" },
    points: [
      "Prototyped and iterated a patent-pending actuation lever in carbon-fiber composite FDM, checking torsional strength in ANSYS.",
      "Developed 75+ electromechanical components in Creo, with drawings in GD&T and MBD.",
      "Cut manual engineering hours by 80% with Python automation.",
      "Executed ECOs and managed BOMs in Oracle Agile.",
    ],
    projectId: "switch-handle-lever",
  },
  {
    id: "osu-arc",
    kind: "Research",
    company: "OSU Aerospace Research Center",
    role: "Undergraduate Research Intern",
    dates: "May 2024 – December 2024",
    place: "Columbus, OH",
    logo: osuArc,
    url: "https://arc.osu.edu/",
    highlight: { value: "15°", label: "of jet deflection at Mach 0.9" },
    points: [
      "Investigated plasma-actuated thrust vectoring, using PIV and schlieren imaging to see the flow field.",
      "Designed an SLA-printed nozzle in SolidWorks that saved $10,000 in production cost.",
      "Ran 2D RANS CFD in ANSYS Fluent that landed within ±5% of experiment.",
      "Co-authored an AIAA paper and presented at the 33rd Annual Ohio Space Grant Consortium Symposium.",
    ],
    projectId: "plasma-thrust-vectoring",
  },
  {
    id: "sigma-gamma-tau",
    kind: "Team",
    company: "Sigma Gamma Tau",
    role: "Treasurer",
    dates: "December 2024 – Present",
    logo: sgt,
    url: "https://u.osu.edu/sgtosu/",
    highlight: { value: "$6,000", label: "annual budget" },
    points: [
      "Run financial planning and operations for the aerospace honor society, funding its events, professional development and chapter activities.",
    ],
  },
  {
    id: "buckeye-vertical",
    kind: "Team",
    company: "Buckeye Vertical",
    role: "Avionics and Structures Member",
    dates: "August 2024 – May 2025",
    logo: buckeyeVertical,
    url: "https://www.buckeyevertical.org/",
    highlight: { value: "15 mi", label: "range on a payload drone" },
    points: [
      "Built a UAS payload drone with autopilot on a 20-member competition team.",
      "Tuned ArduPilot PID loops in QGroundControl for steadier flight.",
    ],
  },
  {
    id: "bsli",
    kind: "Team",
    company: "BSLI, NASA Student Launch",
    role: "Team Member",
    dates: "August 2022 – May 2024",
    logo: bsli,
    url: "https://www.bsli.space/",
    highlight: { value: "12 ft", label: "carbon-fiber fuselage" },
    points: [
      "Fabricated the rocket's fuselage and fins with wet layups, CNC routing and laser cutting, contributing to three successful launches.",
      "Gained 50 ft of peak altitude by optimizing the aerodynamic geometry in OpenRocket.",
    ],
  },
];

const month = (text: string) => Date.parse(`1 ${text} UTC`);

export type Status = "Current" | "Upcoming" | "Past";

/** Works out the status from the dates, so it stays right each time the site is built. */
export const statusOf = (dates: string, now = Date.now()): Status => {
  const [start, end] = dates.split(" – ") as [string, string];
  if (month(start) > now) return "Upcoming";
  if (end === "Present") return "Current";
  const last = new Date(month(end));
  return last.setUTCMonth(last.getUTCMonth() + 1) > now ? "Current" : "Past";
};

/** Newest first. */
export const roles = all.sort((a, b) => month(b.dates.split(" – ")[0]!) - month(a.dates.split(" – ")[0]!));

export const education = [
  { degree: "M.S. Aerospace Engineering", detail: "Expected May 2027" },
  { degree: "B.S. Aerospace Engineering", detail: "May 2026, minor in Computer Science, 3.885 GPA" },
];

export const skills = [
  { group: "Simulation", items: ["ANSYS Fluent", "ANSYS Mechanical", "Amesim", "STAR-CCM+", "XFLR5", "CFD", "FEA"] },
  { group: "Design", items: ["SolidWorks", "CATIA", "Creo", "GD&T", "DFM/DFA", "Design reviews", "FAA 14 CFR Part 23"] },
  { group: "Fabrication", items: ["SLA and FDM printing", "Composite layups", "CNC routing and milling", "TIG welding", "Sheet metal forming", "Soldering and wiring"] },
  { group: "Code and data", items: ["Python", "MATLAB/Simulink", "C++", "PyTorch", "TensorFlow and Keras", "NumPy", "Teamcenter", "Cura", "Kaizen"] },
];
