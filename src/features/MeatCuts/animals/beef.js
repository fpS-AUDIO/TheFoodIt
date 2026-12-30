// The map of the beef: original drawing, simplified. The shapes are wider than
// the animal and are cut by its outline ("body"), so two neighbours always touch.
//
// category: 1, 2 or 3, the traditional commercial classes of beef.
// cooking: "quick" (pan, grill), "roast" (oven), "slow" (stews, boiled, braised).
// tenderness and fat go from 1 (low) to 3 (high) and are only an indication.
// The names and texts are in src/i18n/meatCuts/beef.it.json, with the same ids.

const outline = {
  body: "M176 116C216 120 250 136 300 132C400 138 560 156 700 138C762 128 832 134 868 168C892 200 898 260 884 312C874 345 856 368 854 402L848 470L844 562L802 562L806 482C802 450 782 428 764 404C746 380 736 372 714 374C640 412 500 436 400 428C386 428 374 432 370 446L364 500L360 562L320 562L320 500C316 470 300 442 284 428C254 418 222 392 204 352C190 312 180 282 164 252Z",
  head: "M180 116C160 98 132 102 114 126C100 148 74 192 58 214C46 232 54 254 76 254C102 256 122 248 140 240C152 246 162 252 170 256L206 190Z",
  // horn, ear, far legs and tail: only to recognise the animal
  details: [
    "M150 106C140 84 146 66 162 54C160 74 166 90 178 104Z",
    "M176 122C196 106 218 106 232 116C222 136 200 144 180 138Z",
    "M404 424L452 424C446 460 442 500 440 552L404 552L406 480Z",
    "M716 380L770 396C764 440 762 500 760 552L724 552L728 480C728 440 722 410 716 380Z",
    "M866 166C902 176 914 214 912 262C912 306 916 340 924 372C910 380 898 374 894 360C898 310 898 240 882 206Z",
  ],
  eye: [126, 158],
};

const cuts = [
  { id: "bov-collo", category: 3, cooking: ["slow"], tenderness: 1, fat: 2, alternatives: [],
    path: "M100 40H272L262 205L240 330H100Z", label: [218, 212] },
  { id: "bov-sottospalla", category: 2, cooking: ["slow"], tenderness: 2, fat: 2, alternatives: ["bov-collo"],
    path: "M272 40H422V205H262Z", label: [346, 172] },
  { id: "bov-braciole", category: 2, cooking: ["quick", "roast"], tenderness: 3, fat: 2, alternatives: ["bov-sottospalla"],
    path: "M422 40H562V238H426L422 205Z", label: [492, 194] },
  { id: "bov-lombata", category: 1, cooking: ["quick", "roast"], tenderness: 3, fat: 2, alternatives: ["bov-fesone"],
    path: "M562 40H702L696 218L562 238Z", label: [630, 190] },
  { id: "bov-filetto", view: "inside", category: 1, cooking: ["quick"], tenderness: 3, fat: 1, alternatives: ["bov-girello-spalla"],
    path: "M560 196C610 184 690 176 742 178C772 182 772 214 744 222C690 230 610 220 560 208Z", label: [716, 201] },
  { id: "bov-scamone", category: 1, cooking: ["quick", "roast", "slow"], tenderness: 3, fat: 1, alternatives: ["bov-fesone", "bov-copertina"],
    path: "M702 40H806L792 192L766 238L696 218Z", label: [745, 178] },
  { id: "bov-sottofesa", category: 1, cooking: ["roast", "slow", "quick"], tenderness: 2, fat: 1, alternatives: ["bov-copertina"],
    path: "M806 40H850L838 200L842 332L796 348L784 206L792 192Z", label: [814, 262] },
  { id: "bov-fesa", view: "inside", category: 1, cooking: ["quick", "roast"], tenderness: 3, fat: 1, alternatives: ["bov-fesone"],
    path: "M800 196C840 176 900 200 920 240V340L796 348C776 300 776 232 800 196Z", label: [834, 270] },
  { id: "bov-girello", category: 2, cooking: ["roast", "slow"], tenderness: 2, fat: 1, alternatives: ["bov-girello-spalla"],
    path: "M850 40H960V332H842L838 200Z", label: [864, 236] },
  { id: "bov-noce", category: 1, cooking: ["quick", "roast"], tenderness: 2, fat: 1, alternatives: ["bov-fesone"],
    path: "M696 218L766 238L784 206L796 348L764 404L700 420L720 300Z", label: [752, 306] },
  { id: "bov-pesce", category: 2, cooking: ["slow"], tenderness: 1, fat: 1, alternatives: ["bov-geretto-anteriore"],
    path: "M796 348L842 332H960V404H764Z", label: [826, 376] },
  { id: "bov-geretto-posteriore", category: 3, cooking: ["slow"], tenderness: 1, fat: 1, alternatives: ["bov-geretto-anteriore"],
    path: "M740 404H960V500H740Z", label: [826, 446] },
  { id: "bov-pancia", category: 3, cooking: ["slow"], tenderness: 1, fat: 3, alternatives: [],
    path: "M562 238L696 218L720 300L700 420L700 480H536L552 346Z", label: [632, 316] },
  { id: "bov-taglio-reale", category: 2, cooking: ["slow"], tenderness: 1, fat: 3, alternatives: ["bov-pancia"],
    path: "M426 238H562L552 346H426Z", label: [492, 296] },
  { id: "bov-petto", category: 2, cooking: ["slow", "roast"], tenderness: 1, fat: 3, alternatives: ["bov-pancia"],
    path: "M100 330H240L252 364L272 404H388L358 364L426 346H552L536 480H100Z", label: [470, 392] },
  { id: "bov-girello-spalla", category: 2, cooking: ["slow", "quick"], tenderness: 2, fat: 1, alternatives: ["bov-muscolo-spalla"],
    path: "M262 205H312L278 336L240 330Z", label: [274, 262] },
  { id: "bov-copertina", category: 2, cooking: ["slow"], tenderness: 2, fat: 2, alternatives: ["bov-collo"],
    path: "M312 205H366L322 346L278 336Z", label: [321, 270] },
  { id: "bov-fesone", category: 2, cooking: ["quick", "roast"], tenderness: 2, fat: 1, alternatives: [],
    path: "M366 205H422L426 238V346L358 364L322 346Z", label: [384, 290] },
  { id: "bov-muscolo-spalla", category: 2, cooking: ["slow"], tenderness: 1, fat: 1, alternatives: ["bov-geretto-anteriore"],
    path: "M240 330L278 336L322 346L358 364L388 404H272L252 364Z", label: [308, 374] },
  { id: "bov-geretto-anteriore", category: 3, cooking: ["slow"], tenderness: 1, fat: 1, alternatives: [],
    path: "M260 404H396V500H260Z", label: [342, 456] },
].map((cut) => ({ view: "outside", ...cut }));

export default { id: "beef", viewBox: "30 36 910 540", outline, cuts };
