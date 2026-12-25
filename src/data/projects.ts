import type { ImageMetadata } from "astro";
import kazeVideo from "@/assets/projects/Kaze_X1_Thumbnail.mp4";
import calorieVideo from "@/assets/projects/Calorie_Burn_Machine_Learning_Thumbnail.mp4";
import leverVideo from "@/assets/projects/Switch_Handle_Lever_Thumbnail.mp4";
import kazePoster from "@/assets/projects/Kaze_X1_Poster.jpg";
import caloriePoster from "@/assets/projects/Calorie_Burn_Poster.jpg";
import leverPoster from "@/assets/projects/Switch_Handle_Lever_Poster.jpg";
import kazeCad from "@/assets/projects/kaze-cad.jpg";
import kazeProfile from "@/assets/projects/kaze-profile.jpg";
import kazeLofts from "@/assets/projects/kaze-lofts.jpg";
import kazeSurface from "@/assets/projects/kaze-surface.jpg";
import kazeTail from "@/assets/projects/kaze-tail.jpg";
import plasmaNozzle from "@/assets/projects/plasma-nozzle.jpg";
import plasmaPiv from "@/assets/projects/plasma-piv.jpg";
import plasmaCfd from "@/assets/projects/plasma-cfd.jpg";
import speakerFea from "@/assets/projects/speaker-fea.jpg";
import speakerPrint from "@/assets/projects/speaker-print.jpg";
import speakerMounted from "@/assets/projects/speaker-mounted.jpg";
import geModel from "@/assets/projects/ge-model.jpg";
import geDomain from "@/assets/projects/ge-domain.jpg";
import geReference from "@/assets/projects/ge-reference.jpg";

/** Which gallery filter an engineering image belongs to. */
export type FigureKind = "hardware" | "testing" | "cad";

export interface Figure {
  kind: FigureKind;
  src: ImageMetadata;
  alt: string;
  caption: string;
}

/** What fills the top of a card and case study. */
export type Media =
  | { kind: "video"; src: string; poster: ImageMetadata; alt: string }
  | { kind: "image"; src: ImageMetadata; alt: string }
  | { kind: "ventilation"; alt: string };

export interface Project {
  id: string;
  title: string;
  /** Shorter name for cards and next/previous links. */
  shortTitle: string;
  context: string;
  description: string;
  dates: string;
  skills: string[];
  media: Media;
  /** One or two numbers worth remembering. */
  highlights: { value: string; label: string }[];
  links?: { label: string; url: string }[];
  figures?: Figure[];
  /** Adds the cover image to the gallery, with this caption. */
  cover?: { kind: FigureKind; caption: string };
  story: {
    problem: string;
    contribution: string;
    /** One design decision and why it was made. */
    decision: { title: string; body: string };
    scope?: string;
    credits: string;
  };
  specs?: [name: string, value: string][];
  sections: {
    engineeringMethodology: { header: string; points: string[] }[];
    resultsImpacts: { header: string; content: string }[];
    challengesTakeaways?: { label: string; items: string[] }[];
  };
}

/**
 * Projects appear in this order. The first one gets the large card.
 * Adding an entry here also creates its page, sitemap entry and link preview.
 */
export const projects: Project[] = [
  {
    id: "kaze-x1-rc-aircraft",
    title: "Kaze X1 RC aircraft",
    shortTitle: "Kaze X1",
    context: "Personal project",
    description: "A fixed-wing RC aircraft I'm designing from scratch and printing in lightweight PLA, from CAD and aerodynamic validation through avionics.",
    skills: ["SolidWorks", "ANSYS Fluent", "FDM 3D Printing", "Bambu Studio", "Soldering", "DFM/DFA", "Avionics Integration", "Mechanical Design"],
    dates: "December 2025 – Present",
    media: { kind: "video", src: kazeVideo, poster: kazePoster, alt: "CAD model of the Kaze X1 aircraft with its ribbed wing structure visible" },
    highlights: [
      { value: "760 mm", label: "wingspan" },
      { value: "< 450 g", label: "target weight" },
      { value: "< $30", label: "in material" },
    ],
    links: [{ label: "CAD on GitHub", url: "https://github.com/jinitpatel7/RC-Airplane-CAD" }],
    figures: [
      { kind: "cad", src: kazeCad, alt: "Full aircraft CAD with transparent wings showing a diagonal rib lattice", caption: "The full airframe. The wing is mostly air: a diagonal rib lattice printed with no slicer infill." },
      { kind: "cad", src: kazeProfile, alt: "Side profile curve traced over an aircraft drawing", caption: "Tracing the fuselage profile over a reference aircraft." },
      { kind: "cad", src: kazeLofts, alt: "Wireframe cross-sections of the fuselage", caption: "Cross-sections that define the fuselage loft." },
      { kind: "cad", src: kazeSurface, alt: "Lofted fuselage surface with guide curves", caption: "Lofting the surface through those sections." },
      { kind: "cad", src: kazeTail, alt: "Aircraft model with the tail fin being sketched", caption: "Sizing the tail against the finished body and wing." },
    ],
    specs: [
      ["Wingspan", "760 mm"], ["Length", "560 mm"], ["Wing area", "777.53 cm²"], ["Target weight", "< 450 g"],
      ["Root chord", "140 mm"], ["Tip chord", "76.21 mm"], ["Winglet chord", "40 mm"], ["Airfoil", "Modified Clark-Y"],
      ["Dihedral", "4°"], ["Wing incidence", "2°"], ["Washout", "3°"], ["Battery", "3S 1400 mAh 50C LiPo"],
      ["Motor", "A2212 1400 KV brushless"], ["Propeller", "7x5E"], ["Speed controller", "30 A"], ["Servos", "4x SG90"],
    ],
    story: {
      problem: "Most commercial RC aircraft kits are expensive and hard to repair after a crash. Existing 3D-printed designs can give up structural integrity or aerodynamic performance to be easier to print. I wanted a fully printable sport and trainer hybrid, for both learning and sport flying.",
      contribution: "All of it. I'm designing the aircraft from scratch in SolidWorks, checking it in ANSYS and XFLR5, printing it, and integrating the avionics.",
      decision: {
        title: "Put the structure in the CAD, not the slicer",
        body: "The spars, ribs and fuselage structure are modeled by hand and printed with 0% slicer infill. LW-PLA has enough strength for its weight that a diagonal rib lattice can carry the wing, so every gram inside it is there on purpose."
      },
      scope: "CAD, aerodynamic validation, avionics integration and flight testing. Composites, VTOL and autopilot are out of scope for this iteration.",
      credits: "Solo project."
    },
    sections: {
      engineeringMethodology: [
        {
          header: "CAD & Structural Design",
          points: [
            "Parametric modeling in SolidWorks allowing rapid iteration on wing geometry and fuselage cross-sections",
            "Fully custom internal spar/rib and fuselage structure designed specifically to be printed with 0% slicer infill due to LW-PLA's high strength-to-weight characteristics",
            "Modular assembly design allowing for field repairs and future upgrades (some include: composite reinforcement, autopilot & telemetry systems, and VTOL conversion)",
            "At low Reynolds numbers like ours (~ Re_c = 102,700 at 15 m/s, density = 1.2 kg/m³, viscosity = 1.789e-5 Pa·s), the effect of winglets on wingtip vortices and induced drag is weakened. However, they look sick, manufacturing and assembly with FDM printing is straightforward, and the weight penalty is small, so I decided to include them in the design anyway :)"
          ]
        },
        {
          header: "Aerodynamic Analysis",
          points: [
            "2D RANS CFD analysis in ANSYS Fluent to validate airfoil selection (modified Clark-Y)",
            "AoA sweep from -5 to +15 degrees to confirm lift, drag, and stall characteristics match values from Airfoil Tools and XFLR5",
            "10, 15 and 20 m/s cases tested to confirm performance across the expected flight envelope",
            "k-ω SST turbulence model selected for accurate boundary layer prediction at low Reynolds numbers",
            "Mesh was refined to make sure the results were independent of mesh density."
          ]
        },
        {
          header: "Manufacturing & Integration",
          points: [
            "FDM 3D printing on the Bambu Lab P1P using the Bambu Studio slicer. LW-PLA filament was used for the wing sections, winglets, and horizontal and vertical stabilizers because of its low weight and relatively high strength. PETG filament was used for the fuselage sections and motor mount for increased vibration resistance and damping.",
            "Print orientation strategy to maximize layer adhesion in high-stress regions",
            "Avionics bay was designed for accessible servo, receiver, ESC, and motor installation"
          ]
        }
      ],
      resultsImpacts: [
        {
          header: "Manufacturing Efficiency",
          content: "Full airframe printable in under 24 hours of machine time, with material costs under $30."
        },
        {
          header: "Flight Testing",
          content: "This one is still on the ground. Results and video will land here once it flies."
        }
      ],
      challengesTakeaways: [
        {
          label: "Challenges",
          items: [
            "LW-PLA foaming consistency varies with ambient temperature and humidity, and was prone to printing defects like stringing, clogging, and under-extrusion. Took a week of testing and tuning to dial in consistent print settings!",
            "Balancing structural weight distribution with CG requirements required multiple design iterations",
            "Surface finish quality from FDM printing affected aerodynamic performance at low Reynolds numbers. LW-PLA's surface imperfections had to be sanded down then painted to allow for a smoother finish and lower skin friction drag.",
            "Complex internal geometries of the wing and fuselage structure required careful design for printability (DFM), and extensive DAYS of troubleshooting SolidWorks geometries and constraints."
          ]
        },
        {
          label: "Takeaways",
          items: [
            "Parametric CAD approach dramatically accelerated design iteration cycles",
            "LW-PLA's unique properties require manufacturing-aware design decisions from the start",
            "CFD validation, even 2D, caught potential stability issues before physical prototyping"
          ]
        },
        {
          label: "Next Steps",
          items: [
            "Complete flight testing campaign and document handling characteristics",
            "Integrate carbon fiber rods in the wing structure for reinforcement and weight reduction",
            "Next iterations should include FPV & VTOL capabilities and autopilot/telemetry systems.",
            "Explore higher fidelity 3D-CFD analysis for full aircraft stability and flight characteristics",
          ]
        }
      ]
    }
  },
  {
    id: "plasma-thrust-vectoring",
    title: "Plasma thrust vectoring on subsonic jets",
    shortTitle: "Plasma thrust vectoring",
    context: "OSU Aerospace Research Center",
    description: "Steering a jet with electricity instead of moving parts, using localized arc-filament plasma actuators. Designed and fabricated SLA nozzles, performed 2D RANS CFD analysis, and supported experimental testing using schlieren imaging, pressure measurements, and PIV.",
    skills: ["SolidWorks", "MATLAB", "SLA 3D Printing", "ANSYS Fluent", "2D RANS Simulations", "Schlieren Imaging", "Particle Image Velocimetry", "Data Acquisition", "Data Analysis"],
    dates: "May 2024 – December 2024",
    cover: { kind: "hardware", caption: "The SLA-printed nozzle on the rig, wired and plumbed." },
    media: { kind: "image", src: plasmaNozzle, alt: "Resin-printed nozzle ringed with electrodes, pressure tubes and red high-voltage leads" },
    highlights: [
      { value: "15°", label: "jet deflection at Mach 0.9" },
      { value: "±5%", label: "CFD against experiment" },
      { value: "$10,000", label: "saved in production" },
    ],
    links: [{ label: "Read the AIAA paper", url: "https://arc.aiaa.org/doi/abs/10.2514/6.2025-3253" }],
    figures: [
      { kind: "testing", src: plasmaCfd, alt: "Velocity contour through a converging nozzle, blue at the inlet and red at the exit", caption: "ANSYS Fluent velocity through the converging nozzle, in m/s." },
      { kind: "testing", src: plasmaPiv, alt: "Red and blue map of vertical velocity in a jet", caption: "Particle image velocimetry of the baseline jet, showing vertical velocity." },
    ],
    story: {
      problem: "Mechanical thrust vectoring adds weight, complexity and maintenance to a propulsion system. Plasma actuation could steer a jet with no moving parts, but the interaction between localized arc-filament plasma actuators (LAFPAs) and subsonic jets is not well understood. This research looks at how they deflect a jet by heating its shear layer.",
      contribution: "I designed and fabricated custom SLA nozzles, ran 2D RANS CFD to guide the experiments, and supported the test campaigns with schlieren imaging, pressure measurements and PIV.",
      decision: {
        title: "Print the nozzle in resin",
        body: "SLA printing gave the fine features and surface finish the flow needed, and let the electrode mounts be part of the nozzle itself. It was also easy to scale, and saved $10,000 in production cost."
      },
      scope: "Subsonic axisymmetric jets. Supersonic applications and closed-loop control are out of scope for this phase.",
      credits: "Research with a team at the OSU Aerospace Research Center. The full author list is on the AIAA paper."
    },
    sections: {
      engineeringMethodology: [
        {
          header: "Nozzle Design & Fabrication",
          points: [
            "Custom nozzle geometries designed in SolidWorks with integrated electrode mounting features",
            "SLA 3D printing selected for fine feature resolution and surface finish quality",
            "Iterative design based on flow quality requirements and electrode positioning constraints"
          ]
        },
        {
          header: "CFD Analysis",
          points: [
            "2D axisymmetric RANS simulations in ANSYS Fluent for parametric studies",
            "k-ω SST turbulence model for accurate jet spreading predictions",
            "Mesh refinement focused on shear layer region with y⁺ < 1 wall treatment",
            "Convergence verified through residual monitoring and solution independence checks"
          ]
        },
        {
          header: "Experimental Support",
          points: [
            "Schlieren imaging setup for flow visualization of jet deflection and instabilities",
            "Pressure measurement instrumentation for quantitative deflection characterization",
            "PIV data processing in MATLAB for velocity field extraction and analysis"
          ]
        }
      ],
      resultsImpacts: [
        {
          header: "Jet Deflection Characterization",
          content: "Achieved 15° of jet deflection at Mach 0.9 with plasma actuation."
        },
        {
          header: "CFD-Experiment Correlation",
          content: "2D RANS results in ANSYS Fluent landed within ±5% of experiment, which made the model useful for design studies."
        },
        {
          header: "Nozzle Cost",
          content: "The SLA-printed nozzle, designed for manufacture and easy to scale, saved $10,000 in production cost."
        },
        {
          header: "Publication",
          content: "Co-author of \"Effect of Geometry on Control Authority of Plasma-Based Active Flow Control for Subsonic Jet Thrust Vectoring\" (AIAA 2025-3253). Also presented at the 33rd Annual Ohio Space Grant Consortium Symposium."
        }
      ],
      challengesTakeaways: [
        {
          label: "Challenges",
          items: [
            "2D axisymmetric assumption limits ability to capture azimuthal instabilities",
            "Plasma-flow interaction physics difficult to model accurately in RANS framework",
            "Electrode durability and consistent arc formation across extended test campaigns"
          ]
        },
        {
          label: "Takeaways",
          items: [
            "CFD is valuable for design guidance but experimental validation remains essential for plasma-flow systems",
            "Schlieren imaging provides rapid qualitative feedback for iterating actuator configurations",
            "Strouhal number matching is critical for resonant amplification of deflection response"
          ]
        },
        {
          label: "Next Steps",
          items: [
            "Extend to 3D LES simulations to capture azimuthal mode interactions",
            "Develop closed-loop control strategies using real-time pressure feedback"
          ]
        }
      ]
    }
  },
  {
    id: "honda-ventilation",
    title: "Jet ventilation network and airflow rig",
    shortTitle: "Ventilation network and rig",
    context: "Honda Aircraft Company",
    description: "Modeled how flammable-fluid zones on a jet breathe, found what was choking the flow, then built the rig that generates data to check the model.",
    dates: "May 2026 – August 2026",
    skills: ["Amesim", "CATIA", "CNC Machining", "TIG Welding", "3D Printing", "Python", "MATLAB", "Excel/VBA", "FFT Analysis"],
    media: { kind: "ventilation", alt: "Illustration of two ducts. Air moves faster through the one with the wider orifice" },
    highlights: [
      { value: "3.5 → 5.2", label: "air exchanges per minute" },
      { value: "17 / 32", label: "chambers and ports modeled" },
      { value: "55 min", label: "saved per simulation batch" },
    ],
    story: {
      problem: "Zones of an aircraft that can hold flammable fluid need a steady supply of fresh air. The questions were how air moves between those chambers, and what was holding it back.",
      contribution: "I worked on both halves of the problem during my propulsion and fuel systems internship: a network model that predicts the airflow, and a physical test rig that produces the data to validate it.",
      decision: {
        title: "Find the restriction before changing the geometry",
        body: "I ran sensitivity analyses on the internal geometry to see which openings actually control the flow. That pointed to one primary restriction, and to an orifice change that opened it up."
      },
      credits: "Internship project at Honda Aircraft Company. The graphic is an illustration, not Honda geometry."
    },
    sections: {
      engineeringMethodology: [
        {
          header: "Network Model",
          points: [
            "Modeled a 17-chamber, 32-port ventilation network in Amesim",
            "Used CFD-derived pressure boundary conditions from across the flight envelope",
            "Ran sensitivity analyses on the internal geometry to find which openings actually control the flow",
          ],
        },
        {
          header: "Test Rig",
          points: [
            "Owned the design, build and test cycle for a modular airflow rig with 10 differential-pressure channels",
            "Designed it in CATIA, then built it with CNC machining, TIG welding and 3D-printed ducting",
            "Used FFT analysis and a 1 Hz, 4th-order low-pass filter to pull a clean signal out of ambient noise",
          ],
        },
        {
          header: "Automation",
          points: [
            "Scripted extraction and post-processing of 416 mass-flow outputs per simulation batch in Python, Excel/VBA and MATLAB",
          ],
        },
      ],
      resultsImpacts: [
        { header: "Critical-Zone Airflow", content: "Identified the primary flow restriction and an orifice change that raised airflow in the critical zone from 3.5 to 5.2 exchanges per minute." },
        { header: "Engineering Time", content: "The automated post-processing saves 55 minutes of manual work on every simulation batch." },
      ],
    },
  },
  {
    id: "ge-step-gap",
    title: "Gas turbine loss model with GE Aerospace",
    shortTitle: "Gas turbine loss model",
    context: "GE Aerospace capstone",
    description: "Built a CFD database of small steps and gaps in a flow path, then used it to train a model that predicts the pressure they cost an engine.",
    dates: "August 2025 – May 2026",
    skills: ["CFD", "SolidWorks", "Machine Learning", "Wind Tunnel Testing", "Pressure Transducers", "Design Optimization"],
    cover: { kind: "cad", caption: "Step and gap test geometry in SolidWorks." },
    media: { kind: "image", src: geModel, alt: "CAD model of a flat surface with a step and gap across it" },
    highlights: [
      { value: "Mach 0.15–0.8", label: "range of the prototype cases" },
      { value: "13", label: "prototype CFD cases" },
    ],
    links: [{ label: "CAD and CFD data on GitHub", url: "https://github.com/jinitpatel7/GE-Aerospace-Step-and-Gap" }],
    figures: [
      { kind: "testing", src: geDomain, alt: "Flow domain with handwritten notes marking inlet, outlet and wall conditions", caption: "Working out the CFD domain and its boundary conditions, notes and all." },
      { kind: "cad", src: geReference, alt: "Dimensioned CAD of a wedge-shaped test model with a step", caption: "Step geometry recreated from published work (Dankov, 2015)." },
    ],
    specs: [["Mach number", "0.15, 0.3, 0.6, 0.8"], ["Step height", "-2, 0, +2 mm"], ["Gap width", "0.5, 1.5, 3 mm"], ["Prototype cases", "13"]],
    story: {
      problem: "Where two parts meet in a gas turbine, the surface is never perfectly flush. Each small step or gap disturbs the flow and costs pressure. We modeled those losses so they can be predicted during design.",
      contribution: "As part of our senior capstone, I worked on the parametric CAD and CFD database, the pressure-loss model trained on it, and validation in the wind tunnel.",
      decision: {
        title: "Build a database, then train a model on it",
        body: "A new CFD run for every step and gap is slow. Covering a planned range of heights, widths and Mach numbers first lets a trained model estimate the loss for a design that is still changing."
      },
      credits: "Ohio State senior capstone team, with GE Aerospace."
    },
    sections: {
      engineeringMethodology: [
        {
          header: "CFD Database",
          points: [
            "Built parametric CAD for combinations of step height and gap width",
            "Planned prototype cases across four Mach numbers, from 0.15 to 0.8",
          ],
        },
        { header: "Machine Learning Model", points: ["Used the CFD database to train an AI/ML model for pressure-loss prediction and engine design optimization"] },
        { header: "Validation", points: ["Wind tunnel testing with pressure transducers to check the predictions against real flow"] },
      ],
      resultsImpacts: [
        { header: "What It Enables", content: "A trained model can estimate the pressure loss of a step or gap without a new CFD run each time, which makes it practical to use while a design is still changing." },
      ],
    },
  },
  {
    id: "switch-handle-lever",
    title: "Patent-pending switch handle lever",
    shortTitle: "Switch handle lever",
    context: "Vertiv",
    description: "Filed a provisional patent application for a switch handle lever mechanism I engineered for a Static Switch unit at Vertiv. Led the full rapid prototyping cycle of design, fabrication, and iteration until internal end users' needs were met.",
    skills: ["Creo", "Large BOM Management", "Ansys Mechanical", "Oracle PLM", "Rapid Prototyping", "FDM 3D Printing", "GD&T", "Testing & Iteration", "Mechanical Design"],
    dates: "May 2025 – September 2025",
    cover: { kind: "testing", caption: "Von Mises stress in the switch lever." },
    media: { kind: "video", src: leverVideo, poster: leverPoster, alt: "Von Mises stress plot of the lever, highest where the handle narrows" },
    highlights: [{ value: "Patent pending", label: "provisional application filed" }],
    story: {
      problem: "The existing switch handle on Vertiv's Static Switch units took too much force to operate and gave little thought to ergonomics, which led to user complaints. Its complexity also added manufacturing cost and assembly time.",
      contribution: "I engineered the new lever mechanism, from design and structural analysis to prototype fabrication and user testing. It resulted in a provisional patent application.",
      decision: {
        title: "Let the people who use it steer the shape",
        body: "I printed functional prototypes and put them in front of internal users early, then refined the lever around what they said. Testing that often prevented costly design changes late in the project."
      },
      scope: "Mechanism design, structural analysis, prototypes and user testing.",
      credits: "Internship project at Vertiv. Other teams handled production tooling and manufacturing scale-up."
    },
    sections: {
      engineeringMethodology: [
        {
          header: "Mechanism Design",
          points: [
            "Kinematic analysis to optimize lever ratio for force reduction while maintaining stroke requirements",
            "Creo parametric modeling enabling rapid geometry iterations",
            "GD&T specifications developed to ensure consistent assembly and function"
          ]
        },
        {
          header: "Structural Analysis",
          points: [
            "ANSYS Mechanical FEA for stress analysis under maximum expected loads",
            "Factor of safety validation for repeated cycling conditions",
            "Material selection balancing strength, cost, and manufacturability"
          ]
        },
        {
          header: "Prototyping & Validation",
          points: [
            "FDM 3D printing for rapid functional prototypes (multiple iterations)",
            "User testing sessions with internal stakeholders to gather feedback",
            "Iterative refinement based on ergonomic and functional observations"
          ]
        }
      ],
      resultsImpacts: [
        {
          header: "Force Reduction",
          content: "The new lever takes less operator force to actuate than the legacy design."
        },
        {
          header: "User Acceptance",
          content: "Positive feedback from internal end users on ergonomics and ease of operation after iterative refinement."
        },
        {
          header: "Intellectual Property",
          content: "Novel mechanism design resulted in provisional patent application filing."
        }
      ],
      challengesTakeaways: [
        {
          label: "Challenges",
          items: [
            "Balancing force reduction against mechanism envelope constraints within existing chassis",
            "Ensuring reliable engagement across tolerance stack-up variations",
            "Translating 3D-printed prototype characteristics to injection-molded production parts"
          ]
        },
        {
          label: "Takeaways",
          items: [
            "Early and frequent user testing prevented costly late-stage design changes",
            "Rapid prototyping dramatically accelerated the iteration cycle compared to traditional machining",
            "GD&T discipline from the start streamlined transition to production design"
          ]
        },
        {
          label: "Next Steps",
          items: [
            "Support production tooling team with design-for-manufacturing refinements",
            "Develop test fixtures for quality validation of production units",
            "Explore mechanism variants for other product lines in the Static Switch family"
          ]
        }
      ]
    }
  },
  {
    id: "calorie-burn-predictor",
    title: "Calorie burn predictor",
    shortTitle: "Calorie burn predictor",
    context: "Machine learning",
    description: "Built a feed-forward neural network in Python to predict calorie expenditure from age, weight, heart rate, exercise duration, intensity and activity type.",
    skills: ["Neural Networks", "Machine Learning", "Python", "TensorFlow", "NumPy", "Scikit-learn", "Matplotlib", "Hyperparameter Tuning"],
    dates: "November 2025 – December 2025",
    media: { kind: "video", src: calorieVideo, poster: caloriePoster, alt: "Python code that prepares the training data and features" },
    highlights: [{ value: "> 0.97", label: "R² on held-out data" }],
    story: {
      problem: "Many calorie-burn calculators rely on MET-based formulas that can overlook individual physiological differences.",
      contribution: "I built a neural-network predictor that uses age, weight, heart rate, exercise duration and intensity, trained on a dataset of exercise sessions with measured calorie expenditure.",
      decision: {
        title: "Design the features by hand",
        body: "I built features around physiology, such as how heart rate interacts with duration. They outperformed purely automated feature selection."
      },
      scope: "Data preprocessing, model architecture, hyperparameter tuning and validation. Real-time sensors and mobile deployment were out of scope.",
      credits: "Solo project."
    },
    sections: {
      engineeringMethodology: [
        {
          header: "Data Pipeline",
          points: [
            "Feature engineering to capture physiological relationships (e.g., heart rate × duration interactions)",
            "Normalization strategy selected based on feature distribution analysis",
            "Train/validation/test split with stratification to ensure representative samples"
          ]
        },
        {
          header: "Model Architecture",
          points: [
            "Feed-forward neural network with dropout regularization to prevent overfitting",
            "Architecture depth and width determined through systematic hyperparameter search",
            "Activation function selection (ReLU) based on training stability and convergence speed"
          ]
        },
        {
          header: "Training & Validation",
          points: [
            "Adam optimizer with learning rate scheduling for stable convergence",
            "Early stopping implemented to prevent overfitting on training data",
            "Cross-validation used to assess model generalization"
          ]
        }
      ],
      resultsImpacts: [
        {
          header: "Prediction Accuracy",
          content: "The project model achieved an R² score above 0.97 on its held-out test set; this result is reported for the project dataset and is not a clinical-performance claim."
        },
        {
          header: "Error Analysis",
          content: "Mean absolute error was evaluated alongside R² to identify where the model performed less consistently across the held-out profiles."
        },
        {
          header: "Feature Importance",
          content: "Analysis revealed heart rate and duration as dominant predictors."
        }
      ],
      challengesTakeaways: [
        {
          label: "Challenges",
          items: [
            "Dataset bias toward certain activity types required careful validation across underrepresented categories",
            "Preventing model from learning dataset-specific artifacts rather than physiological relationships",
            "Balancing model complexity against interpretability for potential clinical applications"
          ]
        },
        {
          label: "Takeaways",
          items: [
            "Feature engineering based on domain knowledge outperformed purely automated feature selection",
            "Regularization techniques were essential given the relatively small dataset size",
            "Visualization of prediction errors revealed systematic biases guiding model improvements"
          ]
        },
        {
          label: "Next Steps",
          items: [
            "Expand training data to include more diverse activity types and user demographics",
            "Explore recurrent architectures to capture temporal patterns in continuous monitoring scenarios",
            "Investigate model compression techniques for edge deployment on wearable devices"
          ]
        }
      ]
    }
  },
  {
    id: "speaker-stand",
    title: "3D-printed speaker stand",
    shortTitle: "Speaker stand",
    context: "Personal project",
    description: "Designed and optimized a satellite speaker stand for my apartment surround sound system. Modeled the structure, ran FEA for strength verification, and 3D printed an ergonomic and aesthetically clean final design.",
    skills: ["Onshape", "Ansys Mechanical", "FEA", "FDM 3D Printing", "Tolerancing", "Calipers"],
    dates: "October 2025",
    cover: { kind: "hardware", caption: "The finished stand holding its speaker." },
    media: { kind: "image", src: speakerMounted, alt: "Black satellite speaker sitting on the finished wall-mounted stand" },
    highlights: [{ value: "First print", label: "fit with no modifications" }],
    figures: [
      { kind: "testing", src: speakerFea, alt: "Meshed stand with a color contour, red at the front edge", caption: "ANSYS result on the meshed stand, with the peak at the unsupported front edge." },
      { kind: "hardware", src: speakerPrint, alt: "Black printed stand upside down on a wooden table", caption: "Fresh off the printer, underside up." },
    ],
    story: {
      problem: "Commercial speaker stands are often expensive, generic and sized for standard speakers, not my satellite speakers. The mounting options I found also didn't sit cleanly with the furniture in my apartment.",
      contribution: "I measured the speaker, modeled the stand in Onshape, checked its strength with FEA, and printed it.",
      decision: {
        title: "Run FEA on a simple part anyway",
        body: "It would have been easy to skip. The analysis caught a stress riser that would have caused cracking, and I designed it out before printing."
      },
      scope: "Measurement, CAD, structural analysis and FDM printing. Multi-material and metal versions were out of scope.",
      credits: "Solo project."
    },
    sections: {
      engineeringMethodology: [
        {
          header: "Design Requirements",
          points: [
            "Precise dimensional measurements of speaker base using digital calipers",
            "Height and angle requirements determined by acoustic positioning guidelines",
            "Aesthetic constraints: minimal visual footprint, cable routing provisions"
          ]
        },
        {
          header: "CAD Modeling",
          points: [
            "Onshape parametric modeling for rapid iteration on geometry",
            "Wall thickness and infill considerations for FDM printability",
            "Fillet and chamfer optimization for print orientation and surface finish"
          ]
        },
        {
          header: "Structural Validation",
          points: [
            "ANSYS Mechanical static analysis with speaker weight plus safety factor",
            "Stress concentration identification at mounting point transitions",
            "Design iteration to eliminate high-stress regions while maintaining aesthetics"
          ]
        }
      ],
      resultsImpacts: [
        {
          header: "Fit & Function",
          content: "Speaker mounts securely with excellent dimensional accuracy on first print, no modifications required."
        },
        {
          header: "Structural Performance",
          content: "FEA-validated design shows no concerning stress concentrations under expected loading conditions."
        },
        {
          header: "Aesthetics",
          content: "Clean integration with room décor; cable routing hidden from view as intended."
        }
      ],
      challengesTakeaways: [
        {
          label: "Challenges",
          items: [
            "Balancing wall thickness for strength against material usage and print time",
            "Achieving adequate surface finish with FDM process constraints",
            "Ensuring print orientation compatible with structural load paths"
          ]
        },
        {
          label: "Takeaways",
          items: [
            "Careful dimensional surveying eliminated fit issues that often plague custom mounts",
            "FEA investment was worthwhile even for a simple part: it caught a stress riser that would have caused cracking",
            "Print orientation is a design decision that must be considered from the start, not an afterthought"
          ]
        },
        {
          label: "Next Steps",
          items: [
            "Design matching stands for rear surround speakers with cable management integration",
            "Explore resin printing for improved surface finish on visible surfaces",
            "Consider TPU vibration isolation interface between speaker and stand"
          ]
        }
      ]
    }
  },
];
