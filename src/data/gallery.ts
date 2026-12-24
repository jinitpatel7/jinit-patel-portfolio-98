import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/gallery/*.jpg", { eager: true });

const photo = (id: string, caption: string, alt: string) => {
  const file = files[`../assets/gallery/IMG_${id}.jpg`];
  if (!file) throw new Error(`Gallery image IMG_${id}.jpg is missing`);
  return { id, caption, alt, src: file.default };
};

/** Shown in this order. The page's Shuffle button reorders them in the browser. */
export const photos = [
  photo("4450", "Rare Columbus, OH aurora borealis", "Purple and green aurora over a suburban street at night"),
  photo("5991-2", "Clouded sky behind my backyard basketball hoop", "Looking up at a basketball hoop against deep blue clouds"),
  photo("3464", "CN Tower", "CN Tower at dusk, seen between downtown Toronto buildings"),
  photo("3730", "Typical Columbus sunset", "Orange sunset clouds over a line of trees, seen from a car"),
  photo("3653", "The Starry Night", "Stars above a tree lit yellow from below"),
  photo("4152-2", "Lunar Corona", "Moon glowing through a gap in broken clouds"),
  photo("4751", "Chicago's beautiful river-side view", "Chicago River curving between blue glass towers"),
  photo("3991", "Columbus Water Lantern Festival", "Glowing orange lanterns floating across a dark pond"),
  photo("3526-2", "Niagara Falls rainbow", "Rainbow in the mist in front of Niagara Falls"),
  photo("5183", "Clearwater Beach, FL sunset", "People at the waterline as the sun sets over the Gulf"),
  photo("5586", "Nighttime Times Square, NYC", "Lit billboards and traffic between Manhattan towers at night"),
  photo("0579-2", "Small town sunset in Gujarat, India", "Clock tower above rooftops with an orange sunset behind"),
  photo("3609", "Golden light streaming through Hocking Hills canopy", "Sunbeams through trees above a rocky creek"),
  photo("3844", "GOOO BUCKS!!!", "Ohio Stadium packed with fans in red under a blue sky"),
  photo("2510-2", "Travis Scott concert stage", "Arena crowd lit blue around a concert stage"),
  photo("5653", "$4.5 million on wheels (Pagani Huayra Roadster BC)", "Red and carbon-fiber Pagani Huayra Roadster at a car show"),
  photo("3643", "Sandy, rocky Hocking Hills", "Sunlit boulders at the edge of a shaded forest"),
  photo("8425-2", "Lewis Center, OH parking lot sunset", "Layered pink and orange clouds over a parking lot"),
  photo("3343", "Toronto skyscraper view", "Downtown skyline at night, viewed from high above"),
  photo("7387", "The beauty of Res on 10th", "Pink sunset clouds behind a campus residence hall"),
  photo("3612", "Smokies, Blue Ridge Parkway, NC", "Blue mountain ridges under streaked white clouds"),
  photo("8245-2", "Apple farm in Pataskala, OH", "Person in plaid reaching up between rows of apple trees"),
  photo("3314", "Concrete Jungle, NYC", "Wet crosswalk reflecting city lights at night"),
  photo("0768", "BAPS Temple in Robbinsville, NJ", "White stone temple behind a pond and red flowers"),
  photo("4529-2", "Palm trees in Disney Springs", "Palm trees lit red and gold above a crowd at night"),
  photo("9885", "Lake Michigan's endless blue sky", "Pale blue and pink sky over a calm Lake Michigan"),
  photo("1987", "Universal's Volcano Bay", "Sun low over a palm-lined path"),
  photo("3507-2", "Toronto skyline", "Toronto skyline reflected in the lake at night"),
  photo("5195", "Snowy OSU Oval", "Snow-covered trees and path on the Ohio State Oval"),
  photo("9746", "Put-in-Bay shore", "Driftwood roots on a pebbled lake shore"),
  photo("2611", "Early morning fog rising over Alum Creek Dam", "Sunrise over still water beside a grassy dam"),
  photo("6372", "Riverwalk in Downtown Naperville, IL", "Brick river path under trees with a lamp glowing at dusk"),
  photo("4963", "Kyoto, Japan (jk just Disney Epcot lol)", "Japanese-style castle and gardens at Epcot"),
  photo("4308", "A snowy night in Toronto", "People walking past lit towers as snow falls"),
  photo("8281-2", "Lynd's Farm sunset", "Corn stalks silhouetted against a deep orange horizon"),
  photo("5994", "Dramatic Gatlinburg, TN fenced sunset", "Wooden fence and mountains with the sun low behind clouds"),
  photo("1364", "Late spring sunset at OSU", "Low sun flaring through trees on a campus lawn"),
  photo("4715", "Evening longboard ride on south campus OSU", "Longboard on a sidewalk beside an ivy-covered bank"),
  photo("4101", "Smokies, Blue Ridge Parkway, NC", "Dark evergreens in front of misty mountains"),
  photo("1911", "Lib park", "Empty outdoor basketball court at dusk"),
  photo("1632", "Budd Dairy Food Hall", "Sun across the wooden floor of a food hall"),
  photo("3642", "Cabin outdoor grill in Logan, OH", "Grill on a cabin deck overlooking wooded hills"),
  photo("6375", "Riverwalk in Downtown Naperville, IL", "Lights reflected on a dark river at dusk"),
  photo("1826", "My backyard", "Green lawn and trees under bright scattered clouds"),
  photo("8895", "Cafe shop in Georgia Tech", "Sunlit window seats in a small cafe"),
];
