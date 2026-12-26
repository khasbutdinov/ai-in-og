// Generated from content/labs/.
const scenarioData = [
  {
    "title": "Original data",
    "description": "VM-17 produced 900 m³ of liquid on day one and 100 m³ on day two.",
    "records": [
      {
        "day": 1,
        "revision": 1,
        "oil_m3": 810,
        "water": 90,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 60,
        "water": 40,
        "water_unit": "m3"
      }
    ],
    "note": "Compare the arithmetic mean of the daily percentages with the volume-weighted water cut."
  },
  {
    "title": "Duplicate",
    "description": "The same revision for day two arrived twice.",
    "records": [
      {
        "day": 1,
        "revision": 1,
        "oil_m3": 810,
        "water": 90,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 60,
        "water": 40,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 60,
        "water": 40,
        "water_unit": "m3"
      }
    ],
    "note": "Count the duplicate only once."
  },
  {
    "title": "Correction",
    "description": "Day two was revised from 40 to 90 m³ of water.",
    "records": [
      {
        "day": 1,
        "revision": 1,
        "oil_m3": 810,
        "water": 90,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 60,
        "water": 40,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 2,
        "oil_m3": 60,
        "water": 90,
        "water_unit": "m3"
      }
    ],
    "note": "D2 v2 replaces D2 v1 in the calculation. Both revisions remain in the audit log."
  },
  {
    "title": "Missing reading",
    "description": "Day two has an oil volume but no water reading.",
    "records": [
      {
        "day": 1,
        "revision": 1,
        "oil_m3": 810,
        "water": 90,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 60,
        "water": null,
        "water_unit": "m3"
      }
    ],
    "note": "Recover the missing value before calculating the two-day result."
  },
  {
    "title": "Zero water",
    "description": "Day two records 60 m³ of oil and zero water.",
    "records": [
      {
        "day": 1,
        "revision": 1,
        "oil_m3": 810,
        "water": 90,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 60,
        "water": 0,
        "water_unit": "m3"
      }
    ],
    "note": "The recorded zero gives a day-two water cut of 0%."
  },
  {
    "title": "Liters instead of m³",
    "description": "Day two reports water in liters and oil in cubic meters.",
    "records": [
      {
        "day": 1,
        "revision": 1,
        "oil_m3": 810,
        "water": 90,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 60,
        "water": 40000,
        "water_unit": "L"
      }
    ],
    "note": "Divide 40,000 liters by 1,000 to obtain 40 m³ before adding volumes."
  },
  {
    "title": "Zero liquid volume",
    "description": "Both days record zero oil and zero water.",
    "records": [
      {
        "day": 1,
        "revision": 1,
        "oil_m3": 0,
        "water": 0,
        "water_unit": "m3"
      },
      {
        "day": 2,
        "revision": 1,
        "oil_m3": 0,
        "water": 0,
        "water_unit": "m3"
      }
    ],
    "note": "Water cut is undefined when total liquid volume is zero."
  }
];
