// Official websites linked from the information pages.
export const SOURCE_URLS = {
  cooperation: "https://www.cooperation.gov.in",
  pmfby: "https://pmfby.gov.in",
  ncdc: "https://www.ncdc.in",
  nabard: "https://www.nabard.org",
  dicgc: "https://www.dicgc.org.in",
  crcs: "https://crcs.gov.in",
  rbi: "https://www.rbi.org.in",
} as const;

export type SourceId = keyof typeof SOURCE_URLS;
