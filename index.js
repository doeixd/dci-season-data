// dci-season-data — DCI seasons as ready-made SeasonData for dci-score-predictor.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Seasons bundled in this package (ascending). */
export const SEASONS = [
  2013, 2014, 2015, 2016, 2017, 2018, 2019, 2022, 2023, 2024, 2025, 2026,
];

/** List the seasons this package ships. @returns {number[]} */
export function seasons() {
  return [...SEASONS];
}

/**
 * Load one DCI season as `{ seasonInfo, shows }` — resolved shows with captions,
 * subcaptions (where available), judge panels (where available), and performance
 * order. No `target` is included; add your own before predicting. Shaped for
 * `dci-score-predictor`'s `PredictInput.history` / `SeasonData.shows`. Reads the
 * JSON fresh from disk on every call.
 *
 * @param {number} year A season in {@link SEASONS} (2013–2019, 2022–2026).
 * @returns {{ seasonInfo: { year: number, startDate: string, endDate: string }, shows: unknown[] }}
 */
export function season(year) {
  const url = new URL(`./data/season-${year}.json`, import.meta.url);
  if (!existsSync(fileURLToPath(url))) {
    throw new Error(
      `dci-season-data: no data for season ${year}. Available: ${SEASONS.join(', ')}`
    );
  }
  return JSON.parse(readFileSync(url, 'utf-8'));
}

/**
 * Back-compat alias for the previous `dci-score-predictor-data-2026` package.
 * Equivalent to `season(2026)`.
 * @returns {{ seasonInfo: { year: number, startDate: string, endDate: string }, shows: unknown[] }}
 */
export function season2026() {
  return season(2026);
}
