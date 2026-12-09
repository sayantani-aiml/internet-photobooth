export type Pose = {
  id: string;
  label: string;
  tip: string;
  image: string;
};

export type PosePackId =
  | "classic-cute"
  | "bestie-energy"
  | "main-character"
  | "y2k-retro";

export type PosePack = {
  id: PosePackId;
  name: string;
  badge: string;
  poses: Pose[];
};

export const POSE_PACKS: PosePack[] = [
  {
    id: "classic-cute",
    name: "Classic Cute",
    badge: "♡",
    poses: [
      {
        id: "hand-on-cheek",
        label: "Hand on Cheek",
        tip: "rest chin lightly & smile soft",
        image: "/poses/hand-on-cheek.png",
      },
      {
        id: "wink-and-smile",
        label: "Wink & Smile",
        tip: "scrunch one eye & tilt head",
        image: "/poses/wink-and-smile.png",
      },
      {
        id: "lean-and-pose",
        label: "Lean & Pose",
        tip: "lean forward toward the lens",
        image: "/poses/lean-and-pose.png",
      },
      {
        id: "peace-sign",
        label: "Peace Sign",
        tip: "classic V right near your cheek",
        image: "/poses/peace-sign.png",
      },
      {
        id: "double-cheek-poke",
        label: "Double Cheek Poke",
        tip: "poke both cheeks & smile cute",
        image: "/poses/double-cheek-poke.png",
      },
      {
        id: "shy-cover",
        label: "Shy Cover",
        tip: "cover half your smile, peek up",
        image: "/poses/shy-cover.png",
      },
    ],
  },
  {
    id: "bestie-energy",
    name: "Bestie Energy",
    badge: "✦",
    poses: [
      {
        id: "candid-laugh",
        label: "Candid Laugh",
        tip: "head back, genuine giggle",
        image: "/poses/candid-laugh.png",
      },
      {
        id: "peace-sign",
        label: "Peace Sign",
        tip: "throw up a playful V sign",
        image: "/poses/peace-sign.png",
      },
      {
        id: "lean-and-pose",
        label: "Lean & Pose",
        tip: "lean in close for the frame",
        image: "/poses/lean-and-pose.png",
      },
      {
        id: "double-cheek-poke",
        label: "Double Cheek Poke",
        tip: "sync up cheek pokes together",
        image: "/poses/double-cheek-poke.png",
      },
      {
        id: "wink-and-smile",
        label: "Wink & Smile",
        tip: "sweet wink toward the lens",
        image: "/poses/wink-and-smile.png",
      },
      {
        id: "hand-on-cheek",
        label: "Hand on Cheek",
        tip: "soft chin rest & warm smile",
        image: "/poses/hand-on-cheek.png",
      },
    ],
  },
  {
    id: "main-character",
    name: "Main Character",
    badge: "✧",
    poses: [
      {
        id: "side-look",
        label: "Side Look",
        tip: "glance away effortlessly",
        image: "/poses/side-look.png",
      },
      {
        id: "hair-flip",
        label: "Hair Flip",
        tip: "tousle hair mid-motion",
        image: "/poses/hair-flip.png",
      },
      {
        id: "candid-laugh",
        label: "Candid Laugh",
        tip: "caught-in-the-moment laugh",
        image: "/poses/candid-laugh.png",
      },
      {
        id: "lean-and-pose",
        label: "Lean & Pose",
        tip: "confident lean into the lens",
        image: "/poses/lean-and-pose.png",
      },
      {
        id: "shy-cover",
        label: "Shy Cover",
        tip: "soft peek behind your hand",
        image: "/poses/shy-cover.png",
      },
      {
        id: "hand-on-cheek",
        label: "Hand on Cheek",
        tip: "editorial chin rest pose",
        image: "/poses/hand-on-cheek.png",
      },
    ],
  },
  {
    id: "y2k-retro",
    name: "Y2K Retro",
    badge: "✿",
    poses: [
      {
        id: "double-cheek-poke",
        label: "Double Cheek Poke",
        tip: "classic purikura cheek poke",
        image: "/poses/double-cheek-poke.png",
      },
      {
        id: "peace-sign",
        label: "Peace Sign",
        tip: "iconic angled peace sign",
        image: "/poses/peace-sign.png",
      },
      {
        id: "hair-flip",
        label: "Hair Flip",
        tip: "playful Y2K hair flip",
        image: "/poses/hair-flip.png",
      },
      {
        id: "wink-and-smile",
        label: "Wink & Smile",
        tip: "bright pop-star wink",
        image: "/poses/wink-and-smile.png",
      },
      {
        id: "side-look",
        label: "Side Look",
        tip: "cool off-camera glance",
        image: "/poses/side-look.png",
      },
      {
        id: "shy-cover",
        label: "Shy Cover",
        tip: "sweet hand-over-smile peek",
        image: "/poses/shy-cover.png",
      },
    ],
  },
];
