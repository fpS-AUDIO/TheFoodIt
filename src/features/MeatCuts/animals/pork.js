// The map of the pig: original drawing, simplified. See beef.js for how it works.
// The three categories are used for beef, so here there are none.
// "lardo" is the last one because it is drawn over the loin and the collar.

const outline = {
  body: "M232 150C300 118 420 104 540 108C660 110 780 122 844 168C886 200 896 260 886 320C880 356 864 380 858 408L852 452L848 524L800 524L800 456C792 430 770 414 744 408C640 436 480 440 390 428C376 428 368 436 366 450L360 524L312 524L312 452C306 428 290 412 272 398C244 380 226 350 216 318Z",
  head: "M240 148C206 138 178 150 160 176C146 198 124 214 92 226C74 234 66 250 70 268C74 286 94 290 116 288C132 300 150 314 172 320C190 326 206 324 222 318L262 240Z",
  // the cheek is on the head: here the shapes are cut by the head too
  clip: ["head", "body"],
  details: [
    "M408 424L458 430L450 512L410 512Z",
    "M704 414L762 406L752 512L712 512Z",
    "M878 214C910 196 936 218 926 246C918 264 896 258 898 240C904 250 914 246 914 234C914 218 896 216 884 232Z",
  ],
  front: ["M202 164C200 130 224 106 262 104C266 138 250 168 222 184Z"],
  eye: [158, 208],
};

const cuts = [
  { id: "sui-guanciale", cooking: ["quick", "slow"], tenderness: 2, fat: 3, alternatives: [],
    path: "M148 252L206 226L252 236L262 340H148Z", label: [212, 278] },
  { id: "sui-coppa", cooking: ["roast", "quick", "slow"], tenderness: 2, fat: 2, alternatives: ["sui-spalla"],
    path: "M206 226L236 60H404V244L262 262L252 236Z", label: [330, 206] },
  { id: "sui-lombo", cooking: ["roast", "quick"], tenderness: 2, fat: 1, alternatives: ["sui-coppa"],
    path: "M404 60H720L716 250C620 240 500 240 404 244Z", label: [560, 198] },
  { id: "sui-filetto", view: "inside", cooking: ["quick", "roast"], tenderness: 3, fat: 1, alternatives: ["sui-lombo"],
    path: "M600 186C650 174 720 172 752 180C772 186 772 212 752 218C710 226 650 220 600 204Z", label: [724, 199] },
  { id: "sui-spalla", cooking: ["roast", "slow"], tenderness: 2, fat: 2, alternatives: [],
    path: "M252 236L262 262L404 244L398 404H200V340H262Z", label: [330, 330] },
  { id: "sui-costine", view: "inside", cooking: ["slow", "roast"], tenderness: 2, fat: 2, alternatives: ["sui-pancetta"],
    path: "M400 206C460 194 540 200 580 220L586 344C520 370 440 370 402 346Z", label: [492, 284] },
  { id: "sui-pancetta", cooking: ["roast", "quick"], tenderness: 2, fat: 3, alternatives: [],
    path: "M404 244C500 240 620 240 716 250L730 330L764 480H398V404Z", label: [566, 338] },
  { id: "sui-coscia", cooking: ["roast", "quick"], tenderness: 2, fat: 1, alternatives: ["sui-spalla"],
    path: "M720 60H960V400H744L730 330L716 250Z", label: [804, 274] },
  { id: "sui-stinco-anteriore", cooking: ["slow", "roast"], tenderness: 1, fat: 1, alternatives: [],
    path: "M260 404H398V482H260Z", label: [338, 444] },
  { id: "sui-stinco-posteriore", cooking: ["slow", "roast"], tenderness: 1, fat: 1, alternatives: [],
    path: "M744 400H960V482H744Z", label: [826, 440] },
  { id: "sui-piedino", cooking: ["slow"], tenderness: 1, fat: 2, alternatives: [],
    path: "M290 482H398V560H290ZM780 482H880V560H780Z", label: [336, 504] },
  { id: "sui-lardo", cooking: ["quick"], tenderness: 3, fat: 3, alternatives: [],
    path: "M262 40H800L776 178C700 148 420 138 280 190Z", label: [560, 130] },
].map((cut) => ({ view: "outside", ...cut }));

export default { id: "pork", viewBox: "30 36 910 540", outline, cuts };
