# Data

No data file is kept in this repository.

`harmonics/rules.mjs` needs birth moments only as test inputs. By default it makes 300
synthetic ones (random minute between 1900 and 2000, random place) from a fixed seed, so
no real person's birth data is used and the run is the same everywhere.

## Reproducing the paper's 262-chart figure

The paper's event-rule check used every 40th row of the Open Gauquelin Database, a public
collection of birth data: https://opengauquelin.org/downloads

1. Download the "persons with birth time" CSV from that page (semicolon-separated, with the
   columns `DATE-UT`, `LAT`, `LG`) and save it as `data/ogdb-time.csv`.
   The database is updated over time; a newer file can give a different number of charts.
2. Run:

```sh
node harmonics/rules.mjs --ogdb data/ogdb-time.csv
```

With the file we used on 7 December 2026 this prints 262 charts, 40 rules, 880,320 answers,
0 differences. `data/*.csv` is in `.gitignore`; please keep the file out of commits and
follow the database's own terms of use.

Other options: `node harmonics/rules.mjs --charts 1000` changes the number of synthetic charts.
