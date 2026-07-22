export interface SeasonInfo {
  year: number;
  startDate: string;
  endDate: string;
}

/**
 * One DCI season, shaped for `dci-score-predictor` — `shows` matches
 * `SeasonData['shows']` / `PredictInput['history']`. No `target` is included;
 * add your own target event before predicting. `shows` is typed loosely here so
 * this package carries no dependency on the SDK's types; assign it to
 * `PredictInput['history']` at the call site.
 */
export interface SeasonData {
  seasonInfo: SeasonInfo;
  shows: unknown[];
}

/** Seasons bundled in this package (ascending). */
export declare const SEASONS: number[];

/** List the seasons this package ships. */
export declare function seasons(): number[];

/**
 * Load one DCI season (2013–2019, 2022–2026). Throws if the season is not
 * bundled. Reads the JSON fresh from disk on every call.
 */
export declare function season(year: number): SeasonData;

/** Back-compat alias for the former `data-2026` package; same as `season(2026)`. */
export declare function season2026(): SeasonData;
