import type { StaticImageData } from "next/image";
import NWDC from "@public/assets/images/icons/NWDC.png";
import NCSC from "@public/assets/images/icons/NCSC.png";
import NADC from "@public/assets/images/icons/NADC.png";
import NDSC from "@public/assets/images/icons/NDSC.png";
import NHCI from "@public/assets/images/icons/NHCI.png";
import NGDC from "@public/assets/images/icons/NGDC.png";

export interface CommunityItem {
  id: string;
  name: string;
  label: string;
  logo: StaticImageData;
}

export const HERO_COMMUNITIES: CommunityItem[] = [
  {
    id: "nwdc",
    name: "Night Login Web Development Community",
    label: "NWDC",
    logo: NWDC,
  },
  {
    id: "ncsc",
    name: "Night Login Cyber Security Community",
    label: "NCSC",
    logo: NCSC,
  },
  {
    id: "nadc",
    name: "Night Login Application Development Community",
    label: "NADC",
    logo: NADC,
  },
  {
    id: "ndsc",
    name: "Night Login Data Science Community",
    label: "NDSC",
    logo: NDSC,
  },
  {
    id: "nhci",
    name: "Night Login Human Computer Interaction",
    label: "NHCI",
    logo: NHCI,
  },
  {
    id: "ngdc",
    name: "Night Login Game Development Community",
    label: "NGDC",
    logo: NGDC,
  },
];
