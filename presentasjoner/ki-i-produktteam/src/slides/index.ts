import "./slides.css";
import type { Slide } from "@navikt/lysark";
import { demo } from "./Demo";
import { dokumentert } from "./Dokumentert";
import { eie } from "./Eie";
import { folk } from "./Folk";
import { forside } from "./Forside";
import { grillMe } from "./GrillMe";
import { grillmester } from "./Grillmester";
import { hvaOgHvordan } from "./HvaOgHvordan";
import { issueForEtter } from "./IssueForEtter";
import { januar } from "./Januar";
import { monster } from "./Monster";
import { preferanser } from "./Preferanser";
import { prHaug } from "./PrHaug";
import { sammen } from "./Sammen";
import { skills } from "./Skills";
import { slutt } from "./Slutt";
import { vetHva } from "./VetHva";

/** The deck, in order. The chapter of each slide is set on the slide. */
export const slides: readonly Slide[] = [
  forside,
  folk,
  preferanser,
  eie,
  januar,
  prHaug,
  grillMe,
  hvaOgHvordan,
  grillmester,
  sammen,
  issueForEtter,
  vetHva,
  monster,
  skills,
  dokumentert,
  demo,
  slutt,
];
