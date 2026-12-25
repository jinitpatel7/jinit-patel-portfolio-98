import type { ImageMetadata } from "astro";
import plasmaCfd from "@/assets/projects/plasma-cfd.jpg";
import plasmaNozzle from "@/assets/projects/plasma-nozzle.jpg";
import plasmaPiv from "@/assets/projects/plasma-piv.jpg";

export interface ReplayStep {
  /** One word for the timeline. */
  label: string;
  /** Leave the image out to draw the deflection angle instead. */
  image?: { src: ImageMetadata; alt: string; fit: "cover" | "contain"; zoom?: { scale: number; origin: string } };
  value: string;
  unit: string;
  caption: string;
}

/**
 * Test Replay for the plasma thrust vectoring project.
 * There is no synced test footage, so it steps through the real images in test order.
 */
export const replay: { projectId: string; angle: number; steps: ReplayStep[] } = {
  projectId: "plasma-thrust-vectoring",
  angle: 15,
  steps: [
    {
      label: "Model",
      image: { src: plasmaCfd, alt: "Velocity contour through a converging nozzle, blue at the inlet and red at the exit", fit: "contain" },
      value: "±5%",
      unit: "CFD against experiment",
      caption: "ANSYS Fluent predicts the velocity through the nozzle, in m/s, before anything goes on the rig.",
    },
    {
      label: "Print",
      image: { src: plasmaNozzle, alt: "Resin-printed nozzle ringed with electrodes, pressure tubes and red high-voltage leads", fit: "cover" },
      value: "$10,000",
      unit: "saved in production cost",
      caption: "The nozzle is SLA-printed resin, with the electrode mounts built into the part.",
    },
    {
      label: "Wire",
      image: { src: plasmaNozzle, alt: "Close view of the electrodes, tubes and numbered red leads around the nozzle", fit: "cover", zoom: { scale: 1.9, origin: "82% 26%" } },
      value: "0",
      unit: "moving parts to steer the jet",
      caption: "Arc-filament electrodes sit around the exit, each fed by a numbered high-voltage lead.",
    },
    {
      label: "Test",
      image: { src: plasmaPiv, alt: "Red and blue map of vertical velocity in the baseline jet", fit: "contain" },
      value: "PIV",
      unit: "particle image velocimetry",
      caption: "Vertical velocity in the baseline jet. This is the reference the steered jet is compared with.",
    },
    {
      label: "Result",
      value: "15°",
      unit: "jet deflection at Mach 0.9",
      caption: "With the plasma on, the jet turns 15°. The angle is drawn to scale here. It is a diagram, not test imagery.",
    },
  ],
};
