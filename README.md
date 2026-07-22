# dci-season-data

Complete DCI seasons — **2013–2019 and 2022–2026** — as ready-made `SeasonData`
(`{ seasonInfo, shows }`, with captions, subcaptions, judge panels, and
performance order where available) for
[`dci-score-predictor`](https://www.npmjs.com/package/dci-score-predictor). So
you never have to type a score sheet. No `target` is bundled: you supply the
event you want to predict.

This repo is also the `data/` **git submodule** of `dci-score-predictor`.

## Install

```sh
npm install dci-season-data dci-score-predictor
```

## Quickstart (3 lines)

```js
import { season } from 'dci-season-data';
import { predict } from 'dci-score-predictor';

const { seasonInfo, shows } = season(2026);
const result = await predict({
  seasonInfo,
  history: shows,
  target: { slug: 'dci-prelims', date: '2026-08-06',
            lineup: [{ corpsKey: 'blue-devils', division: 'World Class' }] },
});
```

`season(year)` returns `{ seasonInfo, shows }`, read fresh from disk each call.
Set any `target.date` after the history you want to include (the SDK's leakage
guard keeps only shows strictly before it).

## API

- `season(year)` — load one season (throws if not bundled).
- `seasons()` / `SEASONS` — the list of bundled seasons.
- `season2026()` — back-compat alias for `season(2026)`.

## Per-season coverage

Every performance carries a total and the eight caption scores. Subcaptions,
judge panels, and performance order are included where the source databases have
them, and omitted gracefully where they do not.

| Season | Shows | Performances | Shows w/ judges | Shows w/ subcaptions | Perfs w/ order |
| ------ | ----: | -----------: | --------------: | -------------------: | -------------: |
| 2013   |    71 |          638 |              71 |                   71 |            630 |
| 2014   |    68 |          645 |              68 |                   68 |            645 |
| 2015   |    71 |          669 |              71 |                   71 |            669 |
| 2016   |    80 |          730 |              80 |                   80 |            720 |
| 2017   |    82 |          736 |              82 |                   82 |            722 |
| 2018   |    87 |          780 |              87 |                   87 |            780 |
| 2019   |    97 |          816 |              97 |                   97 |            816 |
| 2022   |    83 |          594 |              83 |                   83 |            594 |
| 2023   |    80 |          635 |              80 |                   80 |            629 |
| 2024   |    77 |          551 |              77 |                   77 |            551 |
| 2025   |    68 |          523 |              68 |                   68 |            492 |
| 2026   |    33 |          225 |               0 |                   33 |            225 |

Notes: **2020–2021** had no full DCI season (pandemic) and are not included.
**2026** is the current season *to date* (through the build cutoff); its judge
panels are not yet normalized in the source data, so `shows w/ judges` is 0 —
the caption scores, subcaptions, and order are all present.

## Provenance

Scores originate from publicly posted DCI recaps, then cleaned and reconciled
(name normalization, division filtering, sum reconciliation). Caption values and
performance rows come from the same serving-contract dataset the model trains
on; judges, subcaptions, and performance order are joined from the relational
score database. Same cleaned data as the
[`doeixd/dci-scores` Kaggle dataset](https://www.kaggle.com/datasets/doeixd/dci-scores).
Not affiliated with Drum Corps International.

## License

Two licenses, one for the code and one for the data:

- **Package code** (`index.js`, `index.d.ts`): **MIT** (see `LICENSE`).
- **Bundled season data** (`data/season-*.json`): **CC-BY-SA-4.0** (see
  `LICENSE-DATA`), the same license as the `doeixd/dci-scores` Kaggle dataset.
  The underlying scores are factual results DCI posts publicly; the curation and
  reconciliation is the added value, so the compiled data is share-alike — keep
  derivatives of the cleaned data equally open.
