// Generated from content/labs/.
const scenarioData = {
  "presets": [
    [
      "Identify asset",
      "AB",
      "auto",
      "local",
      "good"
    ],
    [
      "Shift A",
      "A",
      "auto",
      "local",
      "good"
    ],
    [
      "Shift B",
      "B",
      "auto",
      "local",
      "good"
    ],
    [
      "Wrong site",
      "B",
      "A",
      "local",
      "good"
    ],
    [
      "Time zone UTC",
      "A",
      "auto",
      "utc",
      "good"
    ],
    [
      "Bad reading",
      "A",
      "auto",
      "local",
      "bad"
    ],
    [
      "Model estimate",
      "A",
      "auto",
      "local",
      "model"
    ],
    [
      "Correction",
      "A",
      "auto",
      "local",
      "amended"
    ]
  ],
  "fields": [
    "access",
    "site",
    "basis",
    "quality"
  ],
  "series": {
    "A": {
      "tag": "PT-A-17",
      "offset": 3,
      "unit": "kPa",
      "scale": 100,
      "values": [
        2080,
        2110,
        2160,
        2150,
        2300,
        1970,
        2240,
        2500,
        2060,
        2120,
        2210,
        2250
      ],
      "peak": 7,
      "fix": 2200,
      "estimate": 2480
    },
    "B": {
      "tag": "PT-B-42",
      "offset": 6,
      "unit": "bar",
      "scale": 1,
      "values": [
        25.3,
        26.1,
        26.4,
        27.9,
        26.7,
        27,
        29,
        30.1,
        31.8,
        28.9,
        29.4,
        30
      ],
      "peak": 8,
      "fix": 29.6,
      "estimate": 31.4
    }
  }
};
