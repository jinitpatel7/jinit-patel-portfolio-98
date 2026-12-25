import type { ImageMetadata } from "astro";

import { projects } from "./projects";

/** Gallery filters, in button order. */
export const filters = {
  hardware: "Hardware",
  testing: "Testing & analysis",
  cad: "CAD",
  sky: "Skies",
  city: "Cities",
  outdoors: "Outdoors",
  life: "Off the clock",
} as const;

export type Filter = keyof typeof filters;

export interface Photo {
  id: string;
  filter: Filter;
  caption: string;
  alt: string;
  src: ImageMetadata;
  project?: { id: string; title: string };
}

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/gallery/*.jpg", { eager: true });

const photo = (id: string, filter: Filter, caption: string, alt: string): Photo => {
  const file = files[`../assets/gallery/IMG_${id}.jpg`];
  if (!file) throw new Error(`Gallery image IMG_${id}.jpg is missing`);
  return { id, filter, caption, alt, src: file.default };
};

/** Personal photos, shown in this order after the engineering images. */
export const personal = [
  photo("4450", "sky", "Rare Columbus, OH aurora borealis", "Purple and green aurora over a suburban street at night"),
  photo("5991-2", "life", "Clouded sky behind my backyard basketball hoop", "Looking up at a basketball hoop against deep blue clouds"),
  photo("3464", "city", "CN Tower", "CN Tower at dusk, seen between downtown Toronto buildings"),
  photo("3730", "sky", "Typical Columbus sunset", "Orange sunset clouds over a line of trees, seen from a car"),
  photo("3653", "sky", "The Starry Night", "Stars above a tree lit yellow from below"),
  photo("4152-2", "sky", "Lunar Corona", "Moon glowing through a gap in broken clouds"),
  photo("4751", "city", "Chicago's beautiful river-side view", "Chicago River curving between blue glass towers"),
  photo("3991", "life", "Columbus Water Lantern Festival", "Glowing orange lanterns floating across a dark pond"),
  photo("3526-2", "outdoors", "Niagara Falls rainbow", "Rainbow in the mist in front of Niagara Falls"),
  photo("5183", "sky", "Clearwater Beach, FL sunset", "People at the waterline as the sun sets over the Gulf"),
  photo("5586", "city", "Nighttime Times Square, NYC", "Lit billboards and traffic between Manhattan towers at night"),
  photo("0579-2", "sky", "Small town sunset in Gujarat, India", "Clock tower above rooftops with an orange sunset behind"),
  photo("3609", "outdoors", "Golden light streaming through Hocking Hills canopy", "Sunbeams through trees above a rocky creek"),
  photo("3844", "life", "GOOO BUCKS!!!", "Ohio Stadium packed with fans in red under a blue sky"),
  photo("2510-2", "life", "Travis Scott concert stage", "Arena crowd lit blue around a concert stage"),
  photo("5653", "life", "$4.5 million on wheels (Pagani Huayra Roadster BC)", "Red and carbon-fiber Pagani Huayra Roadster at a car show"),
  photo("3643", "outdoors", "Sandy, rocky Hocking Hills", "Sunlit boulders at the edge of a shaded forest"),
  photo("8425-2", "sky", "Lewis Center, OH parking lot sunset", "Layered pink and orange clouds over a parking lot"),
  photo("3343", "city", "Toronto skyscraper view", "Downtown skyline at night, viewed from high above"),
  photo("7387", "sky", "The beauty of Res on 10th", "Pink sunset clouds behind a campus residence hall"),
  photo("3612", "outdoors", "Smokies, Blue Ridge Parkway, NC", "Blue mountain ridges under streaked white clouds"),
  photo("8245-2", "outdoors", "Apple farm in Pataskala, OH", "Person in plaid reaching up between rows of apple trees"),
  photo("3314", "city", "Concrete Jungle, NYC", "Wet crosswalk reflecting city lights at night"),
  photo("0768", "city", "BAPS Temple in Robbinsville, NJ", "White stone temple behind a pond and red flowers"),
  photo("4529-2", "life", "Palm trees in Disney Springs", "Palm trees lit red and gold above a crowd at night"),
  photo("9885", "sky", "Lake Michigan's endless blue sky", "Pale blue and pink sky over a calm Lake Michigan"),
  photo("1987", "life", "Universal's Volcano Bay", "Sun low over a palm-lined path"),
  photo("3507-2", "city", "Toronto skyline", "Toronto skyline reflected in the lake at night"),
  photo("5195", "outdoors", "Snowy OSU Oval", "Snow-covered trees and path on the Ohio State Oval"),
  photo("9746", "outdoors", "Put-in-Bay shore", "Driftwood roots on a pebbled lake shore"),
  photo("2611", "sky", "Early morning fog rising over Alum Creek Dam", "Sunrise over still water beside a grassy dam"),
  photo("6372", "outdoors", "Riverwalk in Downtown Naperville, IL", "Brick river path under trees with a lamp glowing at dusk"),
  photo("4963", "life", "Kyoto, Japan (jk just Disney Epcot lol)", "Japanese-style castle and gardens at Epcot"),
  photo("4308", "city", "A snowy night in Toronto", "People walking past lit towers as snow falls"),
  photo("8281-2", "sky", "Lynd's Farm sunset", "Corn stalks silhouetted against a deep orange horizon"),
  photo("5994", "sky", "Dramatic Gatlinburg, TN fenced sunset", "Wooden fence and mountains with the sun low behind clouds"),
  photo("1364", "sky", "Late spring sunset at OSU", "Low sun flaring through trees on a campus lawn"),
  photo("4715", "life", "Evening longboard ride on south campus OSU", "Longboard on a sidewalk beside an ivy-covered bank"),
  photo("4101", "outdoors", "Smokies, Blue Ridge Parkway, NC", "Dark evergreens in front of misty mountains"),
  photo("1911", "life", "Lib park", "Empty outdoor basketball court at dusk"),
  photo("1632", "life", "Budd Dairy Food Hall", "Sun across the wooden floor of a food hall"),
  photo("3642", "life", "Cabin outdoor grill in Logan, OH", "Grill on a cabin deck overlooking wooded hills"),
  photo("6375", "outdoors", "Riverwalk in Downtown Naperville, IL", "Lights reflected on a dark river at dusk"),
  photo("1826", "outdoors", "My backyard", "Green lawn and trees under bright scattered clouds"),
  photo("8895", "life", "Cafe shop in Georgia Tech", "Sunlit window seats in a small cafe"),
];

/** Project covers and figures join the gallery automatically and link back to their case study. */
export const engineering: Photo[] = projects.flatMap(({ id, shortTitle, media, cover, figures = [] }) => {
  const project = { id, title: shortTitle };
  const still = media.kind === "video" ? media.poster : media.kind === "image" ? media.src : undefined;
  const all = cover && still ? [{ ...cover, src: still, alt: media.alt }, ...figures] : figures;
  return all.map(({ kind, src, alt, caption }, index) => ({ id: `${id}-${index + 1}`, filter: kind, src, alt, caption, project }));
});

const order = Object.keys(filters);

/** Hardware first, then test images and CAD, then the personal photos. */
export const photos = [...engineering.sort((a, b) => order.indexOf(a.filter) - order.indexOf(b.filter)), ...personal];
