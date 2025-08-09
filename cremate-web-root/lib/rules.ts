// AUTO-GENERATED 50-state placeholders — NOT legal advice.
// Verify each state's requirements with counsel before production.
export type StateRule = {
  code: string;
  requiresWitnesses: number;
  requiresIDUploads: boolean;
  requiresDeathCertificate: boolean;
  agreementTemplate: string;
  extraQuestions?: Array<{ name: string; label: string; type: "text" | "select" | "date" | "boolean"; options?: string[]; required?: boolean; }>;
};

export const STATE_RULES: Record<string, StateRule> = {

"AL": {
  code: "AL",
  // PLACEHOLDER defaults — verify for Alabama
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_al.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"AK": {
  code: "AK",
  // PLACEHOLDER defaults — verify for Alaska
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ak.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"AZ": {
  code: "AZ",
  // PLACEHOLDER defaults — verify for Arizona
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_az.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"AR": {
  code: "AR",
  // PLACEHOLDER defaults — verify for Arkansas
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ar.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"CA": {
  code: "CA",
  // PLACEHOLDER defaults — verify for California
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ca.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"CO": {
  code: "CO",
  // PLACEHOLDER defaults — verify for Colorado
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_co.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"CT": {
  code: "CT",
  // PLACEHOLDER defaults — verify for Connecticut
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ct.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"DE": {
  code: "DE",
  // PLACEHOLDER defaults — verify for Delaware
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_de.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"FL": {
  code: "FL",
  // PLACEHOLDER defaults — verify for Florida
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_fl.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"GA": {
  code: "GA",
  // PLACEHOLDER defaults — verify for Georgia
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ga.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"HI": {
  code: "HI",
  // PLACEHOLDER defaults — verify for Hawaii
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_hi.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"ID": {
  code: "ID",
  // PLACEHOLDER defaults — verify for Idaho
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_id.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"IL": {
  code: "IL",
  // PLACEHOLDER defaults — verify for Illinois
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_il.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"IN": {
  code: "IN",
  // PLACEHOLDER defaults — verify for Indiana
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_in.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"IA": {
  code: "IA",
  // PLACEHOLDER defaults — verify for Iowa
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ia.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"KS": {
  code: "KS",
  // PLACEHOLDER defaults — verify for Kansas
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ks.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"KY": {
  code: "KY",
  // PLACEHOLDER defaults — verify for Kentucky
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ky.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"LA": {
  code: "LA",
  // PLACEHOLDER defaults — verify for Louisiana
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_la.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"ME": {
  code: "ME",
  // PLACEHOLDER defaults — verify for Maine
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_me.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"MD": {
  code: "MD",
  // PLACEHOLDER defaults — verify for Maryland
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_md.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"MA": {
  code: "MA",
  // PLACEHOLDER defaults — verify for Massachusetts
  requiresWitnesses: 2,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ma.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"MI": {
  code: "MI",
  // PLACEHOLDER defaults — verify for Michigan
  requiresWitnesses: 2,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_mi.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"MN": {
  code: "MN",
  // PLACEHOLDER defaults — verify for Minnesota
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_mn.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"MS": {
  code: "MS",
  // PLACEHOLDER defaults — verify for Mississippi
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ms.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"MO": {
  code: "MO",
  // PLACEHOLDER defaults — verify for Missouri
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_mo.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"MT": {
  code: "MT",
  // PLACEHOLDER defaults — verify for Montana
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_mt.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"NE": {
  code: "NE",
  // PLACEHOLDER defaults — verify for Nebraska
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ne.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"NV": {
  code: "NV",
  // PLACEHOLDER defaults — verify for Nevada
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_nv.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"NH": {
  code: "NH",
  // PLACEHOLDER defaults — verify for New Hampshire
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_nh.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"NJ": {
  code: "NJ",
  // PLACEHOLDER defaults — verify for New Jersey
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_nj.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"NM": {
  code: "NM",
  // PLACEHOLDER defaults — verify for New Mexico
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_nm.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"NY": {
  code: "NY",
  // PLACEHOLDER defaults — verify for New York
  requiresWitnesses: 2,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ny.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"NC": {
  code: "NC",
  // PLACEHOLDER defaults — verify for North Carolina
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_nc.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"ND": {
  code: "ND",
  // PLACEHOLDER defaults — verify for North Dakota
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_nd.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"OH": {
  code: "OH",
  // PLACEHOLDER defaults — verify for Ohio
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_oh.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"OK": {
  code: "OK",
  // PLACEHOLDER defaults — verify for Oklahoma
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ok.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"OR": {
  code: "OR",
  // PLACEHOLDER defaults — verify for Oregon
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_or.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"PA": {
  code: "PA",
  // PLACEHOLDER defaults — verify for Pennsylvania
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_pa.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"RI": {
  code: "RI",
  // PLACEHOLDER defaults — verify for Rhode Island
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ri.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"SC": {
  code: "SC",
  // PLACEHOLDER defaults — verify for South Carolina
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_sc.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"SD": {
  code: "SD",
  // PLACEHOLDER defaults — verify for South Dakota
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_sd.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"TN": {
  code: "TN",
  // PLACEHOLDER defaults — verify for Tennessee
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_tn.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"TX": {
  code: "TX",
  // PLACEHOLDER defaults — verify for Texas
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_tx.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"UT": {
  code: "UT",
  // PLACEHOLDER defaults — verify for Utah
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_ut.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"VT": {
  code: "VT",
  // PLACEHOLDER defaults — verify for Vermont
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_vt.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"VA": {
  code: "VA",
  // PLACEHOLDER defaults — verify for Virginia
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_va.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"WA": {
  code: "WA",
  // PLACEHOLDER defaults — verify for Washington
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_wa.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"WV": {
  code: "WV",
  // PLACEHOLDER defaults — verify for West Virginia
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_wv.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"WI": {
  code: "WI",
  // PLACEHOLDER defaults — verify for Wisconsin
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_wi.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

"WY": {
  code: "WY",
  // PLACEHOLDER defaults — verify for Wyoming
  requiresWitnesses: 1,
  requiresIDUploads: true,
  requiresDeathCertificate: True,
  agreementTemplate: "cremation_authorization_us_wy.md",
  extraQuestions: [
    { name: "relationship", label: "Relationship to decedent", type: "select", options: ["Spouse","Child","Parent","Other"], required: True },
  ],
},

};

export function getStateRule(code?: string): StateRule | null {
  if (!code) return null;
  return STATE_RULES[code] ?? null;
}
