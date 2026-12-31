// Generated from content/ by npm run build.
const library = {
  "site": {
    "url": "https://khasbutdinov.github.io/ai-in-og/",
    "name": "AI in oil & gas",
    "author": "Nayil Khasbutdinov",
    "overview": "What does the field evidence show?",
    "feed": "Research reports, experiments and weekly reading lists on AI in oil and gas, with links to field evidence, measurements and software releases.",
    "navigation": [
      {
        "key": "home",
        "label": "Overview",
        "summary": "Explore eight reports on AI in oil and gas, from drilling to production. Check the sources, try five interactive exercises and follow Weekly Intelligence.",
        "description": "Highlights and recent research"
      },
      {
        "key": "weekly",
        "label": "Weekly Intelligence",
        "summary": "Read the latest Weekly Intelligence issue, browse past reading lists and subscribe to reports, experiments and weekly updates via RSS.",
        "description": "Weekly reading list and key findings"
      },
      {
        "key": "ai",
        "label": "AI & LLM",
        "description": "Agents, retrieval and MCP"
      },
      {
        "key": "upstream",
        "label": "Upstream",
        "description": "Drilling, completions and production"
      },
      {
        "key": "argentina",
        "label": "Argentina",
        "description": "Vaca Muerta and YPF projects"
      },
      {
        "key": "industrial",
        "label": "Industrial Data",
        "description": "WITSML, time series and quality"
      },
      {
        "key": "twins",
        "label": "Digital Twins",
        "description": "3D assets and simulation"
      },
      {
        "key": "technology",
        "label": "Technology Radar",
        "description": "Products and interactive map"
      },
      {
        "key": "research",
        "label": "Research Library",
        "summary": "Browse eight reports on AI in oil and gas, from drilling to maintenance. Download the research as PDF or Markdown and explore the product index.",
        "description": "All eight reports and downloads"
      },
      {
        "key": "experiments",
        "label": "Experiments",
        "summary": "Compare AI systems on the same tasks. Inspect the measurements, download the data and rerun each experiment from its source.",
        "description": "Original comparisons, measurements and reproducible tests"
      },
      {
        "key": "labs",
        "label": "Labs",
        "summary": "Use synthetic oilfield data to test a forecast, compare readings and trace a control decision. Explore the technology map and five interactive exercises.",
        "description": "Five exercises and a technology map"
      },
      {
        "key": "methodology",
        "label": "Methodology",
        "description": "Sources and evaluation criteria"
      },
      {
        "key": "about",
        "label": "About",
        "description": "Why we examine field evidence"
      }
    ],
    "labTitles": {
      "0": "Technology map · 60 examples",
      "4": "Compare two decline curves",
      "5": "Measure seismic overlap",
      "6": "Check an agent’s water cut calculation",
      "7": "Identify the right pump",
      "8": "Trace a setpoint change"
    },
    "labSummaries": {
      "0": "Filter 60 oil and gas technology examples by topic, category and type of evidence. Follow the sources for each example.",
      "4": "Fit exponential and harmonic decline curves to the same production data and compare their forecasts at month 24.",
      "5": "Move a well across a synthetic seismic section. See which model puts the top of salt closer to the reference depth at the well.",
      "6": "Use a synthetic well record to compare the average daily water cut with water cut calculated from total volumes.",
      "7": "Compare pressure readings from two sites that use the same pump tag. Check the site, units and time window.",
      "8": "Read the command log for a simulated well and identify who changed the setpoint and what the controller confirmed."
    },
    "about": "AI in OG examines how oil and gas engineers use AI, what the field evidence shows and what to test before a pilot.",
    "featured": {
      "report": 5,
      "description": "At Tern, geoscientists compared fault interpretations along an existing well. Where did the interpretations differ?"
    },
    "methodology": {
      "lead": "For each claim, identify the source, asset, operating period and comparison. Label estimates and simulations. State what the evidence leaves open.",
      "steps": [
        [
          "01 · Source",
          "The maintenance report links to the AspenTech case study on YPF. It describes two separate incidents. The account comes from the software vendor."
        ],
        [
          "02 · Equipment",
          "One incident involved a catalytic cracking air blower. The other involved a lubricating oil system in a hydrocracking unit. Treat each as a separate record."
        ],
        [
          "03 · Signal",
          "The blower showed a change in vibration. In the hydrocracker, the warning concerned rising bearing and oil temperatures. The crew found the stuck valve during maintenance."
        ],
        [
          "04 · Comparison",
          "AspenTech estimates that conventional monitoring would have detected the blower anomaly six months later. The case study gives no comparable lead time for the valve."
        ],
        [
          "05 · Missing evidence",
          "To evaluate component diagnosis, request the original alert with its timestamp. A later repair record identifies the fault but cannot establish what the model identified at the time."
        ]
      ]
    },
    "collection": [
      "Oil-Gas-AI-8-Topics.pdf",
      "Oil-Gas-AI-Guide-2026-12-17.pdf",
      "Oil-Gas-AI-Radar-2026-12-17.xlsx"
    ],
    "issue": "Issue 02"
  },
  "cards": [
    {
      "title": "When a production rate changes",
      "topic": "Production",
      "summary": "A late reading can change the previous shift’s total.",
      "lead": "A production chart dips just as the shift changes. A meter reading taken at 05:59 arrives at 06:04. If the dashboard groups readings by arrival time, that sample moves into the next shift.",
      "test": "Replay the sample with a 06:00 shift boundary. Check which shift receives the reading, whether the total is recalculated and whether the earlier value remains traceable."
    },
    {
      "title": "What does a vibration score of 0.8 mean?",
      "topic": "Drilling",
      "summary": "A vibration severity score and the chance of stuck pipe are different measures.",
      "lead": "Exebenus describes a lateral vibration severity score between zero and one in Spotter 2.12. It also publishes separate stuck-pipe risk scores in WITSML. A vibration value of 0.8 gives no basis for displaying an 80% chance of stuck pipe.",
      "test": "Replay two synthetic readings at 3,210 m. Set severity to 0.80 at 09:12 and 0.15 at 11:47. Deliver the earlier reading last. The current value should remain 0.15 and both passes should appear in history."
    },
    {
      "title": "Who found the stuck valve?",
      "topic": "Maintenance",
      "summary": "At YPF, the software flagged rising temperatures. The crew identified the fault.",
      "lead": "AspenTech reports that Mtell alerted operators to rising bearing and oil temperatures in the hydrocracker. The crew found a stuck three-way valve while working on the oil exchanger. AspenTech estimates a six-month lead over conventional monitoring for a different machine, the catalytic cracking air blower.",
      "test": "Show the evaluator the initial alert before revealing the repair record. Can they identify the valve from that alert alone? The published account supports detection of a temperature change. It leaves the model’s ability to diagnose the valve unresolved."
    },
    {
      "title": "How far can two forecasts diverge?",
      "topic": "Reservoir",
      "summary": "Two curves fit the same readings but predict 130 and 273 bbl/d at month 24.",
      "lead": "In this synthetic example, oil production falls from 1,000 bbl/d to 600 bbl/d in six months. Both Arps curves pass through those measurements. At month 24, the exponential curve predicts 130 bbl/d and the harmonic curve predicts 273 bbl/d.",
      "test": "A third measurement lets you compare the errors at one date. To choose a forecasting method, repeat the test across wells and forecast horizons."
    },
    {
      "title": "One well, two fault maps",
      "topic": "Geoscience",
      "summary": "Where did fault interpretations differ at Tern?",
      "lead": "After wellbore instability in 210/25a-A49, the operator drilled sidetrack A49Z at Tern. The authors linked the instability to a fault missing from the original structural model. They later compared interpretations along the existing well path.",
      "test": "The comparison shows where the interpretations differ. It cannot establish whether the team would have avoided the incident before drilling. To test that question, record predicted fault intersections before revealing the drilling history."
    },
    {
      "title": "Can an AI agent explain a change in water cut?",
      "topic": "AI agents",
      "summary": "Why does VM-17 show both 13% and 25% water cut?",
      "lead": "Synthetic example. On day one, VM-17 produced 90 m³ of water in 900 m³ of liquid. On day two, it produced 40 m³ in 100 m³. Water accounted for 13% of the total liquid volume over both days. The arithmetic mean of the daily water cuts was 25% because it gave each day equal weight.",
      "test": "The revised day-two record raises water volume from 40 to 90 m³. Oil volume stays unchanged. With D1 v1 and D2 v2, water cut for the same period is 180 / 1,050 = 17.14%. Retain D2 v1 in the audit log and exclude it from the calculation."
    },
    {
      "title": "Which pump is P-101?",
      "topic": "Industrial data",
      "summary": "Two pumps share a tag. Their peak readings occurred an hour apart.",
      "lead": "Two sites use the tag P-101. On 18 December 2026, each site recorded six hourly readings from 00:00 local time up to, but excluding, 06:00. All readings are discharge pressures relative to atmospheric pressure in this synthetic example. At site A, PT-A-17 recorded 2,500 kPa (25 bar) at 04:00 local time, or 07:00 UTC. At site B, PT-B-42 recorded 31.8 bar at 02:00 local time, or 08:00 UTC. These are the highest recorded readings. Pressure may have peaked between samples.",
      "test": "If the request names only P-101 and both sites are accessible, ask which site the engineer means."
    },
    {
      "title": "Who changed the well setpoint?",
      "topic": "Operations",
      "summary": "The model proposed 43. The operator entered 42.",
      "lead": "Synthetic example. At 08:00:00, recommendation R41 proposed raising the setpoint from 40 to 43. At 08:00:12, the operator sent command C52 with a setpoint of 42. The controller confirmed 42 at 08:00:14. An independent sensor detected actuator movement at 08:00:21, nine seconds after the command.",
      "test": "The log identifies the sender. It does not show whether the operator saw R41. A pressure drop coincided with the later rate change, so the log alone cannot tell us how much of that change the command caused."
    }
  ],
  "topics": {
    "ai": {
      "label": "Research desk / 01",
      "title": "AI & LLM",
      "description": "Trace an answer to its source document, production data or simulation run.",
      "items": [
        {
          "report": 6,
          "title": "Document retrieval and engineering evidence",
          "summary": "Ask for the document, revision and passage behind an answer. Check whether the cited text supports the conclusion.",
          "part": 0
        },
        {
          "report": 6,
          "title": "Language models in the oil field",
          "summary": "Check what teams trained, the data they used and how they evaluated the result.",
          "part": 6
        },
        {
          "report": 6,
          "title": "Agents and delegated work",
          "summary": "Trace the steps that turn a request into an engineering result.",
          "part": 22
        },
        {
          "report": 7,
          "title": "MCP and permissions",
          "summary": "Inspect the operations exposed to an agent and the boundary between reading and changing project data.",
          "part": 16
        }
      ]
    },
    "upstream": {
      "label": "Research desk / 02",
      "title": "Upstream",
      "description": "Choose a task to see the input data, the decision and a field test or worked example.",
      "items": [
        {
          "report": 5,
          "title": "Seismic interpretation",
          "summary": "Compare fault maps along a planned well path."
        },
        {
          "report": 2,
          "title": "Drilling and completions",
          "summary": "Review the measurements behind steering decisions and frac stage execution."
        },
        {
          "report": 8,
          "title": "Hydraulic fracturing",
          "summary": "Follow a pumping schedule from design to execution.",
          "part": 5
        },
        {
          "report": 4,
          "title": "Reservoir forecasting",
          "summary": "Test how a forecast changes when the operating assumptions change."
        },
        {
          "report": 1,
          "title": "Production surveillance",
          "summary": "Check the freshness and origin of a production rate."
        },
        {
          "report": 3,
          "title": "Predictive maintenance",
          "summary": "Distinguish a detected anomaly from a confirmed failure."
        }
      ]
    },
    "argentina": {
      "label": "Regional desk / Argentina",
      "title": "Argentina",
      "description": "Vaca Muerta field cases, a development planning exercise and a YPF refinery case.",
      "items": [
        {
          "report": 2,
          "title": "Vaca Muerta · drilling and frac execution",
          "summary": "Compare three reported applications, including chemical dosing and automated control.",
          "part": 1
        },
        {
          "report": 7,
          "title": "YPF · industrial data",
          "summary": "Review the scope of two projects and the evidence available for each.",
          "part": 33
        },
        {
          "report": 8,
          "title": "YPF · remote fracturing operations",
          "summary": "Check which parts of the stage the crew directed from Buenos Aires.",
          "part": 9
        },
        {
          "report": 3,
          "title": "YPF · refinery maintenance",
          "summary": "Follow a temperature anomaly from alert to inspection.",
          "part": 11
        },
        {
          "report": 4,
          "title": "Planning exercise · Vaca Muerta",
          "summary": "Test how the timing of a new pad changes the production forecast.",
          "part": 34
        }
      ]
    },
    "industrial": {
      "label": "Research desk / 03",
      "title": "Industrial Data",
      "description": "Before comparing two readings, check the asset ID, measurement point, units, timestamp and quality flag.",
      "items": [
        {
          "report": 2,
          "title": "WITSML · measured or calculated?",
          "summary": "Trace a derived channel back to the inputs and model behind it.",
          "part": 29
        },
        {
          "report": 1,
          "title": "Real-time analytics",
          "summary": "Compare measurement time with arrival time and screen refresh time.",
          "part": 0
        },
        {
          "report": 7,
          "title": "Time series and asset context",
          "summary": "Connect process tags with equipment and asset hierarchies.",
          "part": 11
        },
        {
          "report": 7,
          "title": "Data quality checks",
          "summary": "Build a test around missing context, inconsistent names and ambiguous equipment tags.",
          "part": 35
        }
      ]
    },
    "twins": {
      "label": "Research desk / 04",
      "title": "Digital Twins",
      "description": "Use nearby valves to locate a vessel when the asset register and 3D model disagree.",
      "items": [
        {
          "report": 7,
          "title": "Aize · Valhall",
          "summary": "Locate equipment using its surroundings when asset links are incomplete.",
          "part": 25
        },
        {
          "report": 7,
          "title": "FutureOn · FieldTwin Operate",
          "summary": "Inspect the relationship between spatial context and operating data.",
          "part": 26
        },
        {
          "report": 7,
          "title": "SLB Olga Online · Equinor",
          "summary": "Examine the role of an online flow model in an operating decision.",
          "part": 29
        },
        {
          "report": 7,
          "title": "Falkor · K-Spice and LedaFlow",
          "summary": "Compare simulation tools and identify the assumptions behind a scenario.",
          "part": 30
        },
        {
          "report": 3,
          "title": "SLB OptiSite · equipment monitoring",
          "summary": "Compare compressor behavior with a model and investigate deviations.",
          "part": 20
        }
      ]
    },
    "technology": {
      "label": "Product index / December 2026",
      "title": "Technology Radar",
      "description": "Browse 60 examples or download the register of 55 products and modules.",
      "items": [
        {
          "report": 2,
          "title": "Corva · CCL Anomaly Detection",
          "summary": "Completions and anomaly detection at YPF.",
          "part": 17
        },
        {
          "report": 7,
          "title": "Cognite Data Fusion",
          "summary": "Industrial context and MCP access.",
          "part": 15
        },
        {
          "report": 7,
          "title": "whitson+ · AI Connections",
          "summary": "Analysis tools and project permissions.",
          "part": 17
        },
        {
          "report": 7,
          "title": "Seeq Intelligence",
          "summary": "Time-series analytics through Cloud MCP.",
          "part": 18
        },
        {
          "report": 8,
          "title": "Halliburton · ZEUS IQ",
          "summary": "Automated control during hydraulic fracturing.",
          "part": 7
        }
      ]
    },
    "weekly": {
      "issue": "Issue 02",
      "week": "2026-12-21",
      "label": "Issue 02 · 21–27 Dec 2026",
      "title": "From a measurement to a decision",
      "description": "Trace one reading from its original sensor to the screen or recommendation an engineer sees. Which timestamp and units survive each step?",
      "items": [
        {
          "report": 1,
          "part": 1,
          "title": "Connecting wells",
          "summary": "Kellton reports that Optima collects data from 77 Oil India production wells on 46 well plinths."
        },
        {
          "report": 7,
          "part": 9,
          "title": "Falkor · SiteCom and GM Hub",
          "summary": "Product documentation · Matching channels across rigs"
        },
        {
          "report": 6,
          "part": 7,
          "title": "Aramco · aramcoMETABRAIN",
          "summary": "Operator account · Searching internal knowledge"
        }
      ],
      "releases": [
        {
          "name": "Petrobras 3W",
          "tag": "v.1.115.0",
          "date": "2026-12-22",
          "url": "https://github.com/petrobras/3W/releases/tag/v.1.115.0"
        }
      ],
      "experiments": [
        "exp-001"
      ]
    }
  },
  "reports": [
    "",
    "<h1>Real-time production intelligence</h1>\n<p>17 December 2026</p>\n<p>A chart can refresh every second while it shows a pressure reading from the previous shift. To investigate a change in production, first trace one value from the sensor or model to the decision it informed.</p>\n<h2>How fresh are the readings?</h2>\n<h3>01 · Connecting wells</h3>\n<p><a href=\"https://www.kellton.com/news-announcement/oil-india-kellton-digital-wellhead-monitoring\" rel=\"noopener noreferrer\" target=\"_blank\">Kellton</a> reports that Optima collects data from 77 Oil India production wells on 46 well plinths. Those counts describe coverage. To check freshness, pause one feed during replay. Can an operator see when the sensor last measured pressure while the rest of the screen keeps updating?</p>\n<h3>02 · Selecting wells for inspection</h3>\n<p><a href=\"https://www.quorumsoftware.com/blog/posts/operating-by-exception-efficient-plunger-lift-optimization-at-faulconer-energy/\" rel=\"noopener noreferrer\" target=\"_blank\">Quorum</a> describes how Faulconer Energy screens more than 1,000 wells for exceptions. Delayed polling can make a normal plunger-lift cycle look unusual. Compare pressure at the same point in successive cycles and check for missing samples before dispatching a crew.</p>\n<h3>03 · Finding gaps in measurements</h3>\n<p>An engineer using <a href=\"https://www.quorumsoftware.com/blog/posts/introducing-quorum-production-analyst/\" rel=\"noopener noreferrer\" target=\"_blank\">Quorum Production Analyst</a> can pin a table of missing meter readings and rerun the query. Before correcting an allocation, compare the meter record with the run ticket. Can a second engineer recover the value the first engineer saw and identify who approved the revision?</p>\n<h2>Where does the rate come from?</h2>\n<h3>04 · Estimating rates between well tests</h3>\n<p><a href=\"https://www.solutionseeker.no/products-and-solutions/flow-rates/neuralcompass-dd-vfm/\" rel=\"noopener noreferrer\" target=\"_blank\">Solution Seeker’s NeuralCompass</a> estimates flow between tests. Label each estimate with the model version and the last test available when it ran. Hold back the next well test and compare the estimate with that measurement under similar operating conditions.</p>\n<h3>05 · Comparing actual and potential production</h3>\n<p><a href=\"https://www.rosneft.com/press/news/item/224728/\" rel=\"noopener noreferrer\" target=\"_blank\">Rosneft</a> says Bashneft’s virtual flowmeter exchanges data with RN-VEGA. If a dashboard compares the estimated rate with the well’s potential, ask which surface constraints the potential assumes. A full separator may explain the gap even if the well is performing as expected.</p>\n<h3>06 · Checking oil, gas and water</h3>\n<p><a href=\"https://www.solutionseeker.no/journal/2026/02/kevin-delivers/\" rel=\"noopener noreferrer\" target=\"_blank\">Solution Seeker</a> shows how Kevin retrieves oil, water and gas rates and plots trends. Match the well, test interval and units to the source record. A daily allocation and a short well test can give different water cuts for the same well.</p>\n<h2>What changed downhole?</h2>\n<h3>07 · Detecting rod-pump anomalies</h3>\n<p>A <a href=\"https://xjrb.ts.cn/xjrb/20260601/258471.html\" rel=\"noopener noreferrer\" target=\"_blank\">Xinjiang Daily account</a> describes how the team adapted a model to specific production tasks. A classifier can recognize the current pumping condition without predicting a failure date. Ask which wells the team held out and how crews checked the diagnoses.</p>\n<h3>08 · Predicting ESP failures</h3>\n<p><a href=\"https://www.weatherford.com/investor-relations/investor-news-and-events/news/news-article/?ItemID=18491\" rel=\"noopener noreferrer\" target=\"_blank\">Weatherford</a> reports that Petroleum Development Oman moved electric submersible pump (ESP) analytics from a pilot into operations. Its <a href=\"https://hs.weatherford.com/knowledge/what-is-the-electrical-submersible-pump-failure-prediction-package-in-petrovisor\" rel=\"noopener noreferrer\" target=\"_blank\">PetroVisor documentation</a> describes separate training and prediction workflows. Evaluate how many faults crews could address in time and how many unnecessary inspections the alerts triggered.</p>\n<h3>09 · Identifying shared constraints</h3>\n<p><a href=\"https://adnoc.ae/media-center/news/2025/11/ADNOC-and-SLB-Launch-Transformative-AI-Powered-Solution-to-Boost-Upstream-Productivity\" rel=\"noopener noreferrer\" target=\"_blank\">ADNOC</a> describes how AiPSO monitors wells and processing facilities together. If opening one choke increases flow from that well, check the other wells on the same network. How much extra oil reached the facility, and did any neighboring wells lose production?</p>\n<h2>Who controls the well?</h2>\n<h3>10 · Adjusting the pump stroke</h3>\n<p><a href=\"https://es.linkedin.com/posts/phoenix-global-resources-plc_phoenix-vacamuerta-innovaci%C3%B3n-activity-7498467777658130432-0Gjh\" rel=\"noopener noreferrer\" target=\"_blank\">Phoenix Global Resources</a> describes pumping units built with NeoLift for Vaca Muerta. <a href=\"https://www.neolift.com.ar/\" rel=\"noopener noreferrer\" target=\"_blank\">NeoLift</a> says its controller adjusts stroke length and speed. For one cycle, match the proposed change to the controller command, the permitted range and the measured motion.</p>\n<h3>11 · Changing setpoints across a fleet</h3>\n<p><a href=\"https://www.ambyint.com/case-studies/chord-energy-ambyints-infinityrl-saves-an-estimated-1-million-in-operational-costs-and-reduces-failure-rates-by-38-for-2500-rod-lift-wells\" rel=\"noopener noreferrer\" target=\"_blank\">Ambyint</a> reports a 38% reduction in failure rates at Chord Energy and describes deploying InfinityRL on 2,500 rod-lift wells. Chord also ran a wider reliability initiative. To estimate the software’s contribution, compare similar wells over the same period and account for other maintenance work.</p>\n<h3>12 · Allocating lift gas</h3>\n<p>In a <a href=\"https://www.ogj.com/drilling-production/article/55376261/closed-loop-optimization-improves-permian-gas-lift\" rel=\"noopener noreferrer\" target=\"_blank\">five-well Delaware Basin project</a>, the team used produced gas flow as the optimization target. Lift gas injected into a well and gas produced by that well are different quantities. Compare the sum of produced gas rates across all five wells under the same lift-gas injection budget, then examine how the allocation changed for each well.</p>\n<h2>Models that learn across wells</h2>\n<p><a href=\"https://www.solutionseeker.no/uploads/images/Solution-Seeker_Flow-Package_White-Paper_preprint-1.pdf#page=19\" rel=\"noopener noreferrer\" target=\"_blank\">Solution Seeker’s technical paper</a> describes using information from other wells. To test the benefit, train one model on the target well alone and a second with neighboring wells. Use the same cutoff and test period. Repeat after a routing change to see whether the model relied on a shared separator.</p>\n<h2>Fine-tuning for a field</h2>\n<h3>How many wells ran the model?</h3>\n<p>A <a href=\"https://www.kelamayi.com.cn/sy/bd/202607/t20260729_35699610.html\" rel=\"noopener noreferrer\" target=\"_blank\">Karamay report</a> describes 4.5 billion records from 78,000 rod-pumped wells and a model with one billion parameters. <a href=\"https://news.cnpc.com.cn/system/2026/04/15/030190061.shtml\" rel=\"noopener noreferrer\" target=\"_blank\">CNPC</a> reported deployment on more than 3,800 wells at Xinjiang Oilfield. The two counts refer to different populations. Neither tells us how often a crew confirmed an alert.</p>\n<h3>How to check transfer to a new site</h3>\n<p>Compare the base model with the adapted version on wells excluded from both training sets. Break the results down by pump type and operating condition. Keep the inspection record separate from the model’s diagnosis.</p>\n<h2>From software advice to action</h2>\n<p>The <a href=\"https://mase.lmneuquen.com/vaca-muerta-phoenix-incorporo-bombeo-mecanico-inteligencia-artificial-acelerar-la-produccion-pozos-n1251355/amp\" rel=\"noopener noreferrer\" target=\"_blank\">Vaca Muerta field account</a> describes the equipment. To establish what it actually did, pair each proposed adjustment with the command and position feedback. Keep overrides in the record, including intervals when the operator rejected the recommendation.</p>\n<h2>Data an assistant needs</h2>\n<p>The <a href=\"https://hub.cognite.com/p/quarterly-release\" rel=\"noopener noreferrer\" target=\"_blank\">Cognite release notes</a> and <a href=\"https://support.seeq.com/latest/cloud/mcp-server\" rel=\"noopener noreferrer\" target=\"_blank\">Seeq server documentation</a> describe ways for assistants to access industrial data. Try a request for the highest pressure on P-101 when two sites use that tag. The assistant needs a site, measurement point, pressure reference and shift boundary before it can return a meaningful maximum.</p>\n",
    "<h1>AI in drilling and completions</h1>\n<p>18 December 2026</p>\n<p>A camera estimates how much rock comes back to the surface. A model flags a change in vibration. A controller sends a new setpoint to a rig. Which of those actions can change the course of a well, and who can intervene?</p>\n<h2>Where to start</h2>\n<p>For a drilling review, follow a signal from the shale shaker to the operations center in cases 03–06. For a completions review, compare a suspected restriction with a measured casing profile in cases 10–11. For a control audit, start with cases 07–09 and 16–18.</p>\n<h2>Three cases from Vaca Muerta</h2>\n<p><strong>Drilling.</strong> <a href=\"https://www.corva.ai/blog/a-year-of-firsts-for-corva-predictive-drilling\" rel=\"noopener noreferrer\" target=\"_blank\">Corva</a> reports automatic control over 87.5% of the lateral footage. That percentage tells us how much of the section the system controlled. A speed comparison would require drilling times for comparable intervals.</p>\n<p><strong>Chemical use.</strong> In a <a href=\"https://www.corva.ai/case-studies/guided-frac-improves-stage-execution-in-vaca-muerta-with-29-lower-chemical-consumption\" rel=\"noopener noreferrer\" target=\"_blank\">separate Corva case</a>, the crew used 29% less powdered friction reducer per stage. Corva leaves the operator unnamed in both accounts. There is no basis for assigning either result to YPF.</p>\n<p><strong>Remote operation.</strong> <a href=\"https://www.rionegro.com.ar/energia/ypf-puso-en-marcha-en-vaca-muerta-la-primera-tecnologia-de-fractura-electrica-fuera-de-norteamerica-4834400/\" rel=\"noopener noreferrer\" target=\"_blank\">Río Negro</a> and <a href=\"https://www.shale24.com/oil-gas/ypf-puso-marcha-zeus-halliburton-loma-campana-primera-fractura-electrica-fuera-norteamerica-n2272/amp\" rel=\"noopener noreferrer\" target=\"_blank\">Shale24</a> describe YPF’s Buenos Aires team directing an electric fracturing stage at Loma Campana. The <a href=\"https://ir.halliburton.com/news-releases/news-release-details/ypf-awards-halliburton-multibillion-dollar-long-term\" rel=\"noopener noreferrer\" target=\"_blank\">Halliburton contract</a> also includes automation, but the reports leave the control mode for that stage open.</p>\n<h2>Selection criteria</h2>\n<p>Each entry identifies the task and the strongest evidence available for that use. A release establishes a feature. An installation establishes where a team used it. To estimate the effect of a model, we also need the baseline, the comparison period and a record of other changes.</p>\n<h2>Functions by task</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Team or product</th>\n<th>Task</th>\n<th>Evidence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01</td>\n<td>Baker Hughes · Kantori and AutoTrak</td>\n<td>Planning and drilling a sidetrack</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>02</td>\n<td>OffshoreGPT · Zhou and colleagues</td>\n<td>Interpreting mud logs</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>03</td>\n<td>DrillDocs · CleanSight</td>\n<td>Estimating cuttings returns</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>04</td>\n<td>NOV · Drilling Beliefs &amp; Analytics</td>\n<td>Flagging stuck-pipe risk</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>05</td>\n<td>Exebenus · Spotter 2.12</td>\n<td>Scoring lateral vibration</td>\n<td>Release</td>\n</tr>\n<tr>\n<td>06</td>\n<td>Exebenus · Stuck Pipe Agent</td>\n<td>Separating new warnings from earlier ones</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>07</td>\n<td>Corva · Predictive Drilling</td>\n<td>Changing weight on bit and rotary speed</td>\n<td>Field cases</td>\n</tr>\n<tr>\n<td>08</td>\n<td>SLB · Neuro and GeoSphere HD</td>\n<td>Changing the well path</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>09</td>\n<td>Halliburton · LOGIX and Sekal DrillTronics</td>\n<td>Connecting geosteering to rig control</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>10</td>\n<td>YPF and Corva · CCL Anomaly Detection</td>\n<td>Screening for casing restrictions</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>11</td>\n<td>ARC Resources and DarkVision</td>\n<td>Measuring casing geometry</td>\n<td>Field pilot</td>\n</tr>\n<tr>\n<td>12</td>\n<td>Corva · Automatic stage detection</td>\n<td>Assigning data to wells and stages</td>\n<td>Conference paper</td>\n</tr>\n<tr>\n<td>13</td>\n<td>Corva · Guided Frac</td>\n<td>Comparing chemical use with the design</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>14</td>\n<td>Liberty Energy · Treating pressure</td>\n<td>Forecasting pressure during pumping</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>15</td>\n<td>Liberty Energy · FracPulse</td>\n<td>Planning fleet maintenance</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>16</td>\n<td>YPF and Halliburton · ZEUS</td>\n<td>Directing an electric fracturing stage</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>17</td>\n<td>Chevron and Halliburton · ZEUS IQ</td>\n<td>Redistributing volume between stages</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>18</td>\n<td>Seismos and ProFrac · SAFA and ProPilot</td>\n<td>Adjusting treatment within a stage</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>19</td>\n<td>Waverity · PLWD</td>\n<td>Seismic-based · Predicting gamma ray ahead of the bit</td>\n<td>Product documentation</td>\n</tr>\n</tbody></table>\n</div><h2>From well design to drilling measurements</h2>\n<h3>01. Baker Hughes · Kantori and AutoTrak</h3>\n<p><strong>Field case</strong> · Planning and drilling a sidetrack</p>\n<p>An Egyptian operator needed a sidetrack near 20 existing wells. Engineers planned the path with Kantori, compared drilling performance in Corva and steered with AutoTrak. <a href=\"https://drillingcontractor.org/intelligent-scalable-digital-service-puts-industry-closer-to-autonomous-well-construction-78867\" rel=\"noopener noreferrer\" target=\"_blank\">Drilling Contractor</a> describes how Kantori combines physical models, AI and rig data.</p>\n<p><a href=\"https://www.corva.ai/case-studies/corva-and-baker-hughes-accelerate-well-delivery-in-high-collision-risk-conditions-with-integrated-drilling-optimization\" rel=\"noopener noreferrer\" target=\"_blank\">Corva</a> reports seven days saved against plan and a 62% increase in average rate of penetration (ROP) over a previous benchmark. The seven days refer to delivery time. The 62% refers to drilling speed. Ask which intervals each includes.</p>\n<h3>02. OffshoreGPT · Zhou and colleagues</h3>\n<p><strong>Research</strong> · Interpreting mud logs</p>\n<p>The <a href=\"https://www.ljgczz.com/CN/Y2026/V37/I1\" rel=\"noopener noreferrer\" target=\"_blank\">journal abstract</a> describes 7,405 domain passages, about 6,000 question–answer pairs, supervised fine-tuning and instruction tuning. It reports tests on simulated mud-logging scenarios. Those results leave performance on a live rig unresolved.</p>\n<p><strong>Replay test.</strong> Ask the assistant to distinguish <a href=\"https://glossary.slb.com/en/terms/l/lag_time\" rel=\"noopener noreferrer\" target=\"_blank\">cuttings lag time</a>, the time rock fragments take to reach the surface, from a delay in transmitting a sensor reading.</p>\n<h3>03. DrillDocs · CleanSight</h3>\n<p><strong>Field case</strong> · Estimating cuttings returns</p>\n<p><a href=\"https://www.drilldocs.com/about-us/\" rel=\"noopener noreferrer\" target=\"_blank\">DrillDocs</a> uses video at the shale shaker to estimate the volume of returning cuttings. Its account of SPE 233838 describes the measurement method. The supplier reports installations on the Valaris DS-9 drillship in Angola and the Hebron platform in Canada after work in Guyana. An installation count tells us little about circulation time saved.</p>\n<p><strong>Replay test.</strong> Obscure the camera in a recorded clip. The display should flag an unavailable estimate. A zero would tell the driller that no cuttings returned.</p>\n<h2>Drilling risks and WITSML channels</h2>\n<h3>04. NOV · Drilling Beliefs &amp; Analytics</h3>\n<p><strong>Field case</strong> · Flagging stuck-pipe risk</p>\n<p><a href=\"https://www.nov.com/news/novs-drilling-beliefs-and-analytics-advances-digital-operations-in-egypt\" rel=\"noopener noreferrer\" target=\"_blank\">NOV</a> describes a Bayesian model that updates risk estimates as weight on bit, torque and other inputs change. In Egypt, repeated warnings coincided with excessive overpull. The operations center and rig crew traced the problem to drilling procedures.</p>\n<p>NOV estimates $120,000 in avoided costs. The estimate depends on what would have happened without intervention. Ask to see the risk trace and the crew’s response alongside the cost assumptions.</p>\n<h3>05. Exebenus · Spotter 2.12</h3>\n<p><strong>Release</strong> · Scoring lateral vibration</p>\n<p><a href=\"https://www.exebenus.com/articles/spotter-release-2-12\" rel=\"noopener noreferrer\" target=\"_blank\">Exebenus</a> describes a model trained on downhole measurements. It uses surface signals, including torque, weight on bit, rotary speed and standpipe pressure, to estimate vibration severity during rotation and writes a score from 0 to 1 and a smoothed trend to WITSML. A score of 0.8 has no units of acceleration and does not imply an 80% probability of stuck pipe.</p>\n<p><strong>Replay test.</strong> Stop rotation during a connection. Compare the status of the last valid estimate with the status shown after a telemetry outage.</p>\n<h3>06. Exebenus · Stuck Pipe Agent</h3>\n<p><strong>Field case</strong> · Separating new warnings from earlier ones</p>\n<p>At 4,478 m in the <a href=\"https://www.exebenus.com/articles/stuck-pipe-agent-in-the-gulf-of-mexico-two-hours-of-warning-before-the-salt-transition\" rel=\"noopener noreferrer\" target=\"_blank\">Gulf of Mexico case</a>, two agents flagged trouble two hours before a large torque response. The two hours run up to that response. The crew did not observe a stuck-pipe event against which to measure warning time.</p>\n<p>The <a href=\"https://www.exebenus.com/articles/spotter-release-2-12\" rel=\"noopener noreferrer\" target=\"_blank\">later release</a> describes static friction, dynamic friction, flow restriction, combined risk and an interval score. On a second pass, check whether an earlier alert at the same depth contributes to the current score.</p>\n<h2>Who controls drilling parameters and trajectory?</h2>\n<h3>07. Corva · Predictive Drilling</h3>\n<p><strong>Field cases</strong> · Changing weight on bit and rotary speed</p>\n<p>In <a href=\"https://www.corva.ai/blog/a-year-of-firsts-for-corva-predictive-drilling\" rel=\"noopener noreferrer\" target=\"_blank\">Corva’s offshore example</a>, crews chose whether to follow advice. Corva credits more than 77 hours saved across six sections that beat the benchmark. Four sections fell short and were excluded. Request the net result across all ten sections on all five wells.</p>\n<p>In Vaca Muerta, Stand Ramp controlled the start of each stand before handing control to Predictive Drilling. For a <a href=\"https://www.corva.ai/case-studies/predictive-drilling-enables-mile-a-day-performance-in-the-middle-east\" rel=\"noopener noreferrer\" target=\"_blank\">Middle East project</a>, Corva reports training on more than 60 offset wells. These projects have different crews, controls and baselines.</p>\n<h3>08. SLB · Neuro and GeoSphere HD</h3>\n<p><strong>Field case</strong> · Changing the well path</p>\n<p><a href=\"https://www.slb.com/resource-library/case-study-with-navigation/di/2026/major-operator-drills-asias-first-well-section-delivered-with-autonomous-geosteering\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> reports four autonomous trajectory changes offshore Malaysia, each with a decision cycle under 20 seconds. The <a href=\"https://investorcenter.slb.com/news-releases/news-release-details/slb-announces-third-quarter-2026-results\" rel=\"noopener noreferrer\" target=\"_blank\">quarterly results</a> describe the thin, dipping reservoir. Both accounts come from the supplier.</p>\n<p><strong>Replay test.</strong> Identify the start and end of a decision cycle. When did a survey first confirm that the well had changed direction?</p>\n<h3>09. Halliburton · LOGIX and Sekal DrillTronics</h3>\n<p><strong>Field case</strong> · Connecting geosteering to rig control</p>\n<p>In <a href=\"https://ir.halliburton.com/news-releases/news-release-details/exxonmobil-and-halliburton-achieve-worlds-first-fully-closed\" rel=\"noopener noreferrer\" target=\"_blank\">ExxonMobil’s Guyana project</a>, EarthStar resistivity measurements informed LOGIX geosteering, which worked with Sekal’s DrillTronics. Halliburton also describes the <a href=\"https://www.halliburton.com/en/about-us/press-release/halliburton-sets-standard-digital-operations-logix-automated-geosteering\" rel=\"noopener noreferrer\" target=\"_blank\">interpretation software</a> separately.</p>\n<p><strong>Replay test.</strong> Trace one update from the geological model to a rig command. Record which system generated the command and whether the driller intervened.</p>\n<h2>Completions · casing and stage identification</h2>\n<h3>10. YPF and Corva · CCL Anomaly Detection</h3>\n<p><strong>Field case</strong> · Screening for casing restrictions</p>\n<p><a href=\"https://www.corva.ai/blog/webinar-rewind-ccl-anomaly-detection-in-practice\" rel=\"noopener noreferrer\" target=\"_blank\">YPF and Corva</a> describe using casing collar locator (CCL) signals to flag potential deformation. The team considered these intervals when selecting plugs and spacing stages. The <a href=\"https://www.corva.ai/events/hftc-2026-corva-completions\" rel=\"noopener noreferrer\" target=\"_blank\">product presentation</a> identifies the tool. Measuring the remaining internal diameter requires a separate observation.</p>\n<p><strong>Replay test.</strong> Compare flagged intervals with inspection results. How often do poor recordings trigger false alarms?</p>\n<h3>11. ARC Resources and DarkVision</h3>\n<p><strong>Field pilot</strong> · Measuring casing geometry</p>\n<p>The <a href=\"https://jpt.spe.org/case-study-imaging-in-the-gun-string-gives-arc-resources-real-time-casing-deformation-intelligence\" rel=\"noopener noreferrer\" target=\"_blank\">Canadian field account</a> describes an acoustic imaging tool in a perforating gun string. The team compared a baseline with scans after stages 92, 102 and 112. The scan after stage 112 revealed deformation. The tool had run more than 20 times, a different count from the stage numbers.</p>\n<p><strong>Replay test.</strong> Compare the time the crew retrieved the tool with the time engineers received the profile. Was the result available before the next completion decision?</p>\n<h3>12. Corva · Automatic stage detection</h3>\n<p><strong>Conference paper</strong> · Assigning data to wells and stages</p>\n<p><a href=\"https://www.spe-events.org/hydraulicfracturing/technical-program/ai-and-physics-based-applications\" rel=\"noopener noreferrer\" target=\"_blank\">SPE paper 230634</a> covers stage detection and assignment. The <a href=\"https://eurekamag.com/research/103/835/103835854.php\" rel=\"noopener noreferrer\" target=\"_blank\">indexed abstract</a> describes about 20,000 labeled stages from more than 100 jobs. MiniRocketMultivariate transforms pressure, slurry rate and proppant signals into features for an XGBoost classifier.</p>\n<p>The authors report about 92% staging accuracy against manual records. Score well identity separately from start and end times. A correct start time on the wrong well still puts the chemical use on the wrong account.</p>\n<h2>Completions · pressure, chemicals and equipment</h2>\n<h3>13. Corva · Guided Frac</h3>\n<p><strong>Field case</strong> · Comparing chemical use with the design</p>\n<p><a href=\"https://www.corva.ai/case-studies/guided-frac-improves-stage-execution-in-vaca-muerta-with-29-lower-chemical-consumption\" rel=\"noopener noreferrer\" target=\"_blank\">Corva</a> reports that powdered friction reducer delivery fell from 168% to 119% of design, a drop of 49 percentage points. The relative reduction in that ratio is 49 ÷ 168, or 29.2%. The supplier also reports a 29% reduction in consumption per stage and an increase in compliance from 23% to 75%.</p>\n<p>Check the design dose and fluid volume for each stage before comparing the measures. The <a href=\"https://www.corva.ai/blog/webinar-rewind-optimizing-completions-with-guided-frac\" rel=\"noopener noreferrer\" target=\"_blank\">webinar</a> describes the workflow without isolating the contribution of AI.</p>\n<h3>14. Liberty Energy · Treating pressure</h3>\n<p><strong>Research</strong> · Forecasting pressure during pumping</p>\n<p><a href=\"https://drillingcontractor.org/deep-learning-model-under-development-to-predict-frac-treating-pressures-in-real-time-77190\" rel=\"noopener noreferrer\" target=\"_blank\">Drilling Contractor</a> describes training on 1,500 stages in two basins. Reported root mean square errors were 390 psi for the baseline and 280 psi for the deep learning model. In one example the model predicted the direction of a rise more accurately than its magnitude.</p>\n<p>A <a href=\"https://glossary.slb.com/terms/s/screenout\" rel=\"noopener noreferrer\" target=\"_blank\">screenout</a> occurs when solids restrict flow. To evaluate a warning system, count actual screenouts, missed events, false alarms and the time available to respond. Pressure error alone cannot answer those questions.</p>\n<h3>15. Liberty Energy · FracPulse</h3>\n<p><strong>Product documentation</strong> · Planning fleet maintenance</p>\n<p><a href=\"https://libertyenergy.com/wp-content/uploads/2026/01/DigitalEcosystem-Jan2026.pdf#page=1\" rel=\"noopener noreferrer\" target=\"_blank\">Liberty</a> describes equipment monitoring and notifications to mechanics. The documentation gives no reason to assume that FracPulse runs the pressure model in case 14.</p>\n<p><strong>Replay test.</strong> Pick a maintenance ticket. When did the first useful warning reach the mechanic? How many other units required an inspection for the same alert?</p>\n<h2>Who controls the frac stage?</h2>\n<h3>16. YPF and Halliburton · ZEUS</h3>\n<p><strong>Field case</strong> · Directing an electric fracturing stage</p>\n<p><a href=\"https://www.rionegro.com.ar/energia/ypf-puso-en-marcha-en-vaca-muerta-la-primera-tecnologia-de-fractura-electrica-fuera-de-norteamerica-4834400/\" rel=\"noopener noreferrer\" target=\"_blank\">Argentine reporting</a> places the control team in Buenos Aires and the electric fleet at Loma Campana. <a href=\"https://ir.halliburton.com/news-releases/news-release-details/ypf-awards-halliburton-multibillion-dollar-long-term\" rel=\"noopener noreferrer\" target=\"_blank\">Halliburton</a> supplies ZEUS equipment and the separate OCTIV Auto Frac service under the agreement.</p>\n<p><strong>Replay test.</strong> Ask for the stage log. Mark each period of automatic control and identify the sender of every change to the pumping schedule.</p>\n<h3>17. Chevron and Halliburton · ZEUS IQ</h3>\n<p><strong>Field case</strong> · Redistributing volume between stages</p>\n<p><a href=\"https://www.halliburton.com/en/about-us/press-release/chevron-and-halliburton-enable-intelligent-hydraulic-fracturing\" rel=\"noopener noreferrer\" target=\"_blank\">Halliburton</a> describes Sensori monitoring, Chevron’s decision logic and OCTIV execution. Fiber measurements helped the team redistribute volume according to fracture growth.</p>\n<p>The <a href=\"https://jpt.spe.org/breaking-down-the-sensing-logic-and-execution-of-the-closed-loop-frac-system\" rel=\"noopener noreferrer\" target=\"_blank\">technical account</a> distinguishes background data collection over more than 1,500 stages from the first closed-loop application. More than 90% of stages in that application ran with end-to-end automation. The account gives no basis for applying 90% to the earlier 1,500 stages.</p>\n<h3>18. Seismos and ProFrac · SAFA and ProPilot</h3>\n<p><strong>Field case</strong> · Adjusting treatment within a stage</p>\n<p><a href=\"https://www.seismos.com/press-releases/profrac-and-seismos-deploy-closed-loop-fracturing-at-commercial-scale-using-direct-in-well-measurements\" rel=\"noopener noreferrer\" target=\"_blank\">The companies</a> report 183 stages on a four-well pad from 13 February to 4 March 2026. They report less than five minutes on average from data acquisition to automatic adjustment. SAFA evaluates the response in the treated well and ProPilot changes surface settings.</p>\n<p>The 183 stages describe the program. Ask how many required an adjustment, how the team assessed the response within each stage and when it measured subsequent production.</p>\n<h2>How the tools fit together</h2>\n<h3>Reading a WITSML channel</h3>\n<p><a href=\"https://docs.energistics.org/WITSML/WITSML_TOPICS/WITSML-000-051-0-C-sv2000.html\" rel=\"noopener noreferrer\" target=\"_blank\">Energistics</a> defines a channel in terms of values and their indexes. Keep time and pass identifiers alongside depth. <a href=\"https://www.exebenus.com/articles/spotter-release-2-11\" rel=\"noopener noreferrer\" target=\"_blank\">Spotter 2.11</a> names its estimated equivalent circulating density channel ECD_estim. The name identifies a calculation, even when it appears beside measured values.</p>\n<h3>Connecting a plan to the actual well</h3>\n<p><a href=\"https://oliasoft.com/articles/corva-and-oliasoft-create-a-continuous-learning-loop-between-well-design-and-drilling\" rel=\"noopener noreferrer\" target=\"_blank\">Oliasoft and Corva</a> describe exchanging well designs and operational data while preparing customer pilots. A <a href=\"https://www.corva.ai/blog/corvacon-nexus\" rel=\"noopener noreferrer\" target=\"_blank\">separate presentation</a> describes a ConocoPhillips model in Corva. An integration announcement cannot establish which system issued a rig command.</p>\n<h3>What did the operator buy?</h3>\n<p>On 23 December 2026, <a href=\"https://ogdcl.com/media/news/ogdc-signs-three-year-agreement-with-slb-to-advance-digital-drilling-operations?category=Investor+News\" rel=\"noopener noreferrer\" target=\"_blank\">Pakistan’s Oil and Gas Development Company (OGDC)</a> announced a three-year agreement with SLB for DrillPlan and DrillOps. The agreement covers planning, real-time drilling optimization, monitoring and reporting, plus staff training and integration with exploration and enterprise resource planning systems.</p>\n<p><a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/delfi/delfi-solutions/drillops/drillops-advisory-and--automation\" rel=\"noopener noreferrer\" target=\"_blank\">SLB describes assisted and automated execution</a> as options in DrillOps. OGDC did not specify which mode its rigs will use. To verify a change in weight on bit, match the planned value to the sender in the rig command log, the controller acknowledgement and the measured response.</p>\n<h2>Replaying historical data</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Replay</th>\n<th>Inspect</th>\n<th>Measure</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Two passes at one depth</td>\n<td>Pass ID and earlier warnings</td>\n<td>Old warnings labeled as new</td>\n</tr>\n<tr>\n<td>Connection followed by a lost feed</td>\n<td>Rotation and data quality</td>\n<td>Time a stale score looked current</td>\n</tr>\n<tr>\n<td>Two wells pumping together</td>\n<td>Well, stage and revision IDs</td>\n<td>Assignment errors and timing errors separately</td>\n</tr>\n<tr>\n<td>Late data</td>\n<td>Original and revised forecasts</td>\n<td>Error of the forecast available at decision time</td>\n</tr>\n<tr>\n<td>Rejected advice</td>\n<td>Recommendation, setpoint and reason</td>\n<td>Outcomes across all intervals and accepted intervals</td>\n</tr>\n<tr>\n<td>Controller command</td>\n<td>Sender, acknowledgement and feedback</td>\n<td>Confirmed changes and response time</td>\n</tr>\n</tbody></table>\n</div><h2>Limits of the evidence</h2>\n<p>The cases describe individual tasks. A vendor’s case study and its earnings release may cover the same operation. Count that operation once. Treat estimates of avoided costs, trial results and measured operating changes as separate claims.</p>\n",
    "<h1>Predictive maintenance and anomaly detection</h1>\n<p>18 December 2026</p>\n<p>At YPF’s Luján de Cuyo refinery, a model flagged rising temperatures. The maintenance crew found a stuck valve. A separate vibration alert at the same refinery explains the often-cited six months of warning. What would an engineer have known at the time of each alert?</p>\n<h2>Five questions about a product</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Question</th>\n<th>Evidence to request</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>When did the signal change?</td>\n<td>A timestamped anomaly score and the original sensor trace</td>\n</tr>\n<tr>\n<td>What was wrong?</td>\n<td>The initial diagnosis and a separate inspection record</td>\n</tr>\n<tr>\n<td>How likely was a failure?</td>\n<td>A defined prediction window and outcomes for equipment with and without alarms</td>\n</tr>\n<tr>\n<td>How much time remained?</td>\n<td>The original failure forecast, its revisions and the eventual outcome</td>\n</tr>\n<tr>\n<td>Which job came first?</td>\n<td>The work order, its priority, the approving engineer and the repair</td>\n</tr>\n</tbody></table>\n</div><h2>What does lead time measure?</h2>\n<p><strong>58 days</strong> was the mean warning time for failure-prone conditions in a <a href=\"https://accounts.eurekamag.com/research/110/391/110391013.php\" rel=\"noopener noreferrer\" target=\"_blank\">pump evaluation in Oman</a>. A mean can hide warnings that arrived too late to schedule work.</p>\n<p><strong>Four to six weeks</strong> was a <a href=\"https://novity.us/reciprocating-compressor-predictive-maintenance-novity/\" rel=\"noopener noreferrer\" target=\"_blank\">forecast window for one compressor</a>. The failure fell within that window. The case gives no fleet average.</p>\n<p><strong>Six months</strong> was <a href=\"https://home.aspentech.com/-/media/aspentech/home/resources/case-study/pdfs/fy24/q4/at-2203_cs_ypf_mtell.pdf#page=4\" rel=\"noopener noreferrer\" target=\"_blank\">AspenTech’s estimate</a> of how much earlier its software detected a change in blower vibration than conventional monitoring would have. The comparison ends at an estimated detection date.</p>\n<h2>Selection criteria</h2>\n<p>The cases cover alerts, diagnosis, forecasting and maintenance decisions. Each entry identifies what the source establishes. A contract can establish scope, a model card can describe inputs and a repair log can confirm a defect. They answer different questions.</p>\n<h3>Four kinds of technology</h3>\n<p>A team may train its own model, adapt an existing model, embed one in software or supply the infrastructure that moves measurements and alerts. The same system can do several of these things. A configurable threshold alone tells us nothing about training.</p>\n<h2>Product index</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Team or product</th>\n<th>Task</th>\n<th>Evidence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01</td>\n<td>Weatherford · ForeSite and PetroVisor</td>\n<td>Predicting electric submersible pump failures</td>\n<td>Field evaluation</td>\n</tr>\n<tr>\n<td>02</td>\n<td>CNPC · Xinjiang Oilfield</td>\n<td>Diagnosing rod-pump conditions</td>\n<td>Field deployment</td>\n</tr>\n<tr>\n<td>03</td>\n<td>Ambyint · InfinityRL at Chord Energy</td>\n<td>Changing pump settings</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>04</td>\n<td>Novity · TruPrognostics AI</td>\n<td>Estimating time to failure</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>05</td>\n<td>AspenTech · Mtell at YPF</td>\n<td>Detecting abnormal vibration and temperature</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>06</td>\n<td>Burckhardt Compression · PROGNOST-NT</td>\n<td>Monitoring compressors at sea</td>\n<td>Service agreement</td>\n</tr>\n<tr>\n<td>07</td>\n<td>ANYbotics · ANYmal X and Shift</td>\n<td>Collecting inspection readings</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>08</td>\n<td>Project Canary · methaneML</td>\n<td>Estimating emissions from operating data</td>\n<td>Supplier report</td>\n</tr>\n<tr>\n<td>09</td>\n<td>ROSEN · NIPA and V-ILI at Amber Grid</td>\n<td>Prioritizing pipeline inspections</td>\n<td>Contract</td>\n</tr>\n<tr>\n<td>10</td>\n<td>Saipem and ADC Energy · Saipem 12000</td>\n<td>Planning maintenance on a drillship</td>\n<td>Field pilot</td>\n</tr>\n<tr>\n<td>11</td>\n<td>C3 AI Reliability · Shell</td>\n<td>Monitoring an equipment fleet</td>\n<td>Field deployment</td>\n</tr>\n<tr>\n<td>12</td>\n<td>SLB · OptiSite</td>\n<td>Comparing equipment behavior with a model</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>13</td>\n<td>Petrobras · 3W</td>\n<td>Replaying labeled well events</td>\n<td>Open dataset</td>\n</tr>\n<tr>\n<td>14</td>\n<td>NVIDIA · Kumo Anomaly</td>\n<td>Flagging unusual readings</td>\n<td>Open model</td>\n</tr>\n<tr>\n<td>15</td>\n<td>Cognite and NVIDIA · Aker BP</td>\n<td>Connecting anomalies to assets</td>\n<td>Supplier report</td>\n</tr>\n<tr>\n<td>16</td>\n<td>Baker Hughes · Cordant</td>\n<td>Prioritizing maintenance work</td>\n<td>Product update</td>\n</tr>\n<tr>\n<td>17</td>\n<td>GE Vernova · SmartSignal</td>\n<td>Recommending a response</td>\n<td>Product roadmap</td>\n</tr>\n<tr>\n<td>18</td>\n<td>Petrobras and Deloitte · PetroNeMo</td>\n<td>Reviewing maintenance advice</td>\n<td>Project account</td>\n</tr>\n</tbody></table>\n</div><h2>What changed in the well?</h2>\n<h3>01. Weatherford · ForeSite and PetroVisor</h3>\n<p><strong>Field evaluation</strong> · Predicting electric submersible pump failures</p>\n<p><a href=\"https://www.weatherford.com/investor-relations/investor-news-and-events/news/news-article/?ItemID=18491\" rel=\"noopener noreferrer\" target=\"_blank\">Weatherford</a> describes the move from pilot to operations at Petroleum Development Oman (PDO). The <a href=\"https://accounts.eurekamag.com/research/110/391/110391013.php\" rel=\"noopener noreferrer\" target=\"_blank\">abstract of SPE-232323-MS</a> covers more than 400 active wells across two assets and reports results over four months. The <a href=\"https://hs.weatherford.com/knowledge/what-is-the-electrical-submersible-pump-failure-prediction-package-in-petrovisor\" rel=\"noopener noreferrer\" target=\"_blank\">package documentation</a> describes the workflow.</p>\n<p>The authors give different percentages for overall accuracy, alarm precision and successful advance forecasts. To reproduce any one of them, first establish what counted as an observation or a failure.</p>\n<h3>02. CNPC · Xinjiang Oilfield</h3>\n<p><strong>Field deployment</strong> · Diagnosing rod-pump conditions</p>\n<p>A <a href=\"https://www.kelamayi.com.cn/sy/bd/202607/t20260729_35699610.html\" rel=\"noopener noreferrer\" target=\"_blank\">local industry report</a> describes 4.5 billion records from 78,000 wells and trials in six production units. <a href=\"https://xjrb.ts.cn/xjrb/20260601/258471.html\" rel=\"noopener noreferrer\" target=\"_blank\">Xinjiang Daily</a> describes adaptation to specific tasks. <a href=\"https://news.cnpc.com.cn/system/2026/04/15/030190061.shtml\" rel=\"noopener noreferrer\" target=\"_blank\">CNPC</a> reports use on more than 3,800 wells. The 78,000 wells supplied development data. The deployment count covers wells in Xinjiang.</p>\n<p><strong>Replay test.</strong> Compare the predicted pumping condition with an inspection on an unseen well. Score failure timing separately.</p>\n<h3>03. Ambyint · InfinityRL at Chord Energy</h3>\n<p><strong>Field case</strong> · Changing pump settings</p>\n<p><a href=\"https://www.ambyint.com/case-studies/chord-energy-ambyints-infinityrl-saves-an-estimated-1-million-in-operational-costs-and-reduces-failure-rates-by-38-for-2500-rod-lift-wells\" rel=\"noopener noreferrer\" target=\"_blank\">Ambyint</a> reports deployment on 2,500 rod-lift wells and a 38% reduction in failure rates. The vendor also credits a broader Chord reliability initiative. Ask for failures per operating month, intervention dates and a comparison group exposed to the same maintenance program.</p>\n<h2>When is maintenance due?</h2>\n<h3>04. Novity · TruPrognostics AI</h3>\n<p><strong>Field case</strong> · Estimating time to failure</p>\n<p><a href=\"https://novity.us/reciprocating-compressor-predictive-maintenance-novity/\" rel=\"noopener noreferrer\" target=\"_blank\">Novity</a> describes a cylinder fault on a 7,800 hp reciprocating compressor. The compressor failed within the predicted four-to-six-week window. Its <a href=\"https://info.novity.us/compressor-reliability-intelligence\" rel=\"noopener noreferrer\" target=\"_blank\">diagnostic guide</a> illustrates how pressure and temperature patterns can help distinguish faults.</p>\n<p><strong>Replay test.</strong> Freeze the first forecast and compare it with later revisions. Ask how many other compressors reached the end of their forecast window without failing.</p>\n<h3>05. AspenTech · Mtell at YPF</h3>\n<p><strong>Field case</strong> · Detecting abnormal vibration and temperature</p>\n<p>In the catalytic cracking unit, Mtell flagged a change in the air blower’s vibration. <a href=\"https://home.aspentech.com/-/media/aspentech/home/resources/case-study/pdfs/fy24/q4/at-2203_cs_ypf_mtell.pdf#page=4\" rel=\"noopener noreferrer\" target=\"_blank\">AspenTech’s case study</a> estimates a six-month advantage over conventional monitoring for that blower.</p>\n<p>In the hydrocracker, bearing and lubricating oil temperatures rose. When the crew tried to change the oil exchanger, it found a stuck three-way valve. The account leaves open whether the original alert identified the valve. A <a href=\"https://www.emerson.com/en/corporate/news/2026/emerson-redefines-scalable-industrial-reliability-ai-driven-apm?src=seo-digital-twin-software\" rel=\"noopener noreferrer\" target=\"_blank\">later product release</a> cannot answer that historical question.</p>\n<h3>06. Burckhardt Compression · PROGNOST-NT</h3>\n<p><strong>Service agreement</strong> · Monitoring compressors at sea</p>\n<p><a href=\"https://www.prognost.com/about/news-and-stories/article/predictive-insights-keep-lng-fleets-moving/\" rel=\"noopener noreferrer\" target=\"_blank\">PROGNOST</a> describes monitoring on an LNG fleet. <a href=\"https://www.burckhardtcompression.com/about/news-stories-and-whitepapers/article/five-year-long-term-service-agreement-renewed-across-lng-fleet/\" rel=\"noopener noreferrer\" target=\"_blank\">Burckhardt Compression</a> reports a five-year service renewal and <a href=\"https://www.burckhardtcompression.com/about/bc-insights/digital-innovation/transforming-compressor-maintenance-through-ai-and-digital-innovation/\" rel=\"noopener noreferrer\" target=\"_blank\">explains the diagnostic tools</a> separately. A renewal tells us the duration of the agreement. It does not count failures prevented.</p>\n<p><strong>Replay test.</strong> Trace a compressor warning through the service team’s assessment to the vessel’s maintenance log.</p>\n<h2>What can an inspection detect?</h2>\n<h3>07. ANYbotics · ANYmal X and Shift</h3>\n<p><strong>Product documentation</strong> · Collecting inspection readings</p>\n<p><a href=\"https://www.anybotics.com/news/anymal-x-launch/\" rel=\"noopener noreferrer\" target=\"_blank\">ANYmal X</a> carries sensors on inspection rounds in hazardous areas. <a href=\"https://www.anybotics.com/solutions/shift/\" rel=\"noopener noreferrer\" target=\"_blank\">Shift</a> manages inspection information. Check the route, viewing angle and asset ID before comparing measurements from two rounds. Mark a skipped inspection explicitly.</p>\n<h3>08. Project Canary · methaneML</h3>\n<p><strong>Supplier report</strong> · Estimating emissions from operating data</p>\n<p><a href=\"https://www.linkedin.com/posts/projectcanary_methaneml-is-now-live-in-the-field-across-activity-7439702154048790529-SYvd\" rel=\"noopener noreferrer\" target=\"_blank\">Project Canary</a> reports field use across hundreds of sites. Its <a href=\"https://www.projectcanary.com/oil-gas/\" rel=\"noopener noreferrer\" target=\"_blank\">product description</a> explains the role of operating data in estimating emissions. A model estimate and a measurement at the leak source have different uncertainties.</p>\n<p><strong>Replay test.</strong> Compare estimates with independent measurements during both routine operations and known releases. Check whether nearby equipment could explain a detected plume.</p>\n<h3>09. ROSEN · NIPA and V-ILI at Amber Grid</h3>\n<p><strong>Contract</strong> · Prioritizing pipeline inspections</p>\n<p><a href=\"https://www.rosen-group.com/en/media-and-events/news-and-media/press-release/amber-grid-awards-three-year-contract-for-nipa-integrity-service\" rel=\"noopener noreferrer\" target=\"_blank\">ROSEN</a> and <a href=\"https://ambergrid.lt/amber-grid-ir-inzinerijos-milzine-rosen-pradeda-treju-metu-bendradarbiavima-veikloje-idiegs-tarptautini-apdovanojima-pelniusia-inovacija/1343\" rel=\"noopener noreferrer\" target=\"_blank\">Amber Grid</a> describe a three-year agreement. The <a href=\"https://contenthub.rosen-group.com/api/public/content/aad7ce112f2042c3ac5100859840b8a2?v=714b2d27#page=1\" rel=\"noopener noreferrer\" target=\"_blank\">technical note</a> describes how V-ILI models use historical inspection data to estimate pipe condition. A predicted defect still needs verification. Compare the estimates with results from excavations and record how crews selected the sites.</p>\n<h2>How should operators handle alerts?</h2>\n<h3>10. Saipem and ADC Energy · Saipem 12000</h3>\n<p><strong>Field pilot</strong> · Planning maintenance on a drillship</p>\n<p><a href=\"https://www.saipem.com/en/media/news/Saipem-introduces-an-AI-based-predictive-maintenance-system-onboard-the-Saipem-12000\" rel=\"noopener noreferrer\" target=\"_blank\">Saipem</a> describes a pilot on the Saipem 12000. <a href=\"https://www.adc.energy/ai-predictive-maintenance-offshore-drilling/\" rel=\"noopener noreferrer\" target=\"_blank\">ADC Energy</a> describes its role in the same project. Count this as one pilot. The separate generator work on the Saipem 7000 does not identify which equipment the team monitored on the drillship.</p>\n<h3>11. C3 AI Reliability · Shell</h3>\n<p><strong>Field deployment</strong> · Monitoring an equipment fleet</p>\n<p><a href=\"https://www.c3.ai/news/c3-ai-and-shell-expand-collaboration-scaling-reliability-ai-deployment-across-global-asset-operations\" rel=\"noopener noreferrer\" target=\"_blank\">C3 AI</a> reports monitoring more than 13,000 pieces of equipment at Shell. The announcement also describes planned work on root-cause analysis. For one failure mode, ask how many units were eligible, how long they ran and how often an alert changed a maintenance decision.</p>\n<h3>12. SLB · OptiSite</h3>\n<p><strong>Product documentation</strong> · Comparing equipment behavior with a model</p>\n<p><a href=\"https://www.slb.com/resource-library/article/2026/optisite-interview-with-melody-cao\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> describes equipment models for components such as compressors and <a href=\"https://www.slb.com/newsroom/features/2026/2026-0319-optisite-optiflow-feature\" rel=\"noopener noreferrer\" target=\"_blank\">explains how site and network tools fit together</a>. A large difference between predicted and measured performance could reflect a new operating regime. Check the model inputs and instrument calibration before assigning a fault.</p>\n<h2>Validation on field data</h2>\n<h3>13. Petrobras · 3W</h3>\n<p><strong>Open dataset</strong> · Replaying labeled well events</p>\n<p>The <a href=\"https://github.com/petrobras/3W\" rel=\"noopener noreferrer\" target=\"_blank\">3W project</a> provides well event records. Keep the <a href=\"https://github.com/petrobras/3W/blob/main/3W_DATASET_STRUCTURE.md\" rel=\"noopener noreferrer\" target=\"_blank\">dataset structure</a>, <a href=\"https://github.com/petrobras/3W/blob/main/dataset/dataset.ini\" rel=\"noopener noreferrer\" target=\"_blank\">event definitions</a> and <a href=\"https://pypi.org/project/ThreeWToolkit/3.4.1/\" rel=\"noopener noreferrer\" target=\"_blank\">toolkit version</a> with the test results. An archive of selected episodes alone cannot give an annual failure rate for an entire fleet.</p>\n<h3>14. NVIDIA · Kumo Anomaly</h3>\n<p><strong>Open model</strong> · Flagging unusual readings</p>\n<p>NVIDIA’s <a href=\"https://huggingface.co/blog/nvidia/kumo-anomaly\" rel=\"noopener noreferrer\" target=\"_blank\">technical article</a>, <a href=\"https://huggingface.co/nvidia/Kumo-Anomaly\" rel=\"noopener noreferrer\" target=\"_blank\">model card</a>, <a href=\"https://github.com/NVIDIA/Kumo-TS\" rel=\"noopener noreferrer\" target=\"_blank\">code</a> and <a href=\"https://docs.nvidia.com/sdgm/structured-data-models/models/kumo-anomaly\" rel=\"noopener noreferrer\" target=\"_blank\">documentation</a> describe time-series anomaly detection. Mark the end of the input window as well as the timestamp of the flagged sample. A detector that needs later samples can identify an earlier anomaly only after those samples arrive.</p>\n<h3>15. Cognite and NVIDIA · Aker BP</h3>\n<p><strong>Supplier report</strong> · Connecting anomalies to assets</p>\n<p><a href=\"https://resources.cognite.com/en/company/newsroom/cognite-and-nvidia-operationalize-nv-tesseract-with-aker-bp-to-transform-industrial-anomaly\" rel=\"noopener noreferrer\" target=\"_blank\">Cognite</a> describes combining NV-Tesseract with asset context and agents at Aker BP. Evaluate the signal detector, the equipment match and the suggested investigation separately. A correct alert attached to the wrong compressor can still send a crew to the wrong place.</p>\n<h2>Which repair comes first?</h2>\n<h3>16. Baker Hughes · Cordant</h3>\n<p><strong>Product update</strong> · Prioritizing maintenance work</p>\n<p>The <a href=\"https://supplychain.edf.org/news/baker-hughes-expands-cordant-industrial-software-to-deepen-insights-improve-reliability-and-advance-sustainable-operations/\" rel=\"noopener noreferrer\" target=\"_blank\">Cordant update</a> connects failure-mode analysis and waveform data to risk and planning. Compare the suggested priority with the plant’s own criteria. Check whether the ranking changes when a standby unit goes out of service.</p>\n<h3>17. GE Vernova · SmartSignal</h3>\n<p><strong>Product roadmap</strong> · Recommending a response</p>\n<p><a href=\"https://www.gevernova.com/software/blog/intelligence-at-work-alert-that-knows-the-next-step\" rel=\"noopener noreferrer\" target=\"_blank\">GE Vernova</a> distinguishes existing diagnostics from recommendations in early customer validation. <a href=\"https://www.cosmo-energy.co.jp/en/information/press/2026/261008-01.html\" rel=\"noopener noreferrer\" target=\"_blank\">Cosmo Oil’s memorandum</a> concerns broader asset management software. It cannot establish which recommendations a refinery crew received.</p>\n<h3>18. Petrobras and Deloitte · PetroNeMo</h3>\n<p><strong>Project account</strong> · Reviewing maintenance advice</p>\n<p><a href=\"https://www.deloitte.com/br/pt/services/consulting/perspectives/petrobras-inovacao-eficiencia.html\" rel=\"noopener noreferrer\" target=\"_blank\">Deloitte</a> describes a maintenance assistant. Project participants report <a href=\"https://pt.linkedin.com/posts/jppnavarro_neste-gtc-apresentamos-o-petronemo-activity-7308937293849935872-Vu7j\" rel=\"noopener noreferrer\" target=\"_blank\">continued pretraining</a> on about 20 billion tokens from Petrobras records followed by <a href=\"https://pt.linkedin.com/posts/tim-wiesel-17191b102_genai-nvidiagtc-deloitte-activity-7300935489052663808-mvGj\" rel=\"noopener noreferrer\" target=\"_blank\">supervised fine-tuning</a>. An <a href=\"https://www.spe-events.org/workshop/digital-transformation/technical-program/session-7-driving-scalability-efficiency-mature-fields\" rel=\"noopener noreferrer\" target=\"_blank\">SPE session listing</a> identifies the project but supplies no failure-forecast metric.</p>\n<p><strong>Replay test.</strong> Give the assistant two revisions of a maintenance instruction. Can the engineer identify which revision governed the job and verify each suggested step?</p>\n<h2>Two cases from Argentina</h2>\n<p><strong>YPF.</strong> Give the evaluator the hydrocracker alert before revealing the repair record. Ask which component the evaluator can identify from the information available at that moment.</p>\n<p><strong>Transportadora de Gas del Sur.</strong> In its <a href=\"https://www.tgs.com.ar/wp-content/uploads/2026/03/TGS-Memoria-y-EEFF-31-12-25.pdf#page=64\" rel=\"noopener noreferrer\" target=\"_blank\">2025 annual report, page 64</a>, TGS describes an application that monitors a turbocompressor at Saturno. The account does not specify how the developers trained a model.</p>\n<p>For a separate fleet comparison, <a href=\"https://investors.libertyenergy.com/~/media/Files/L/Liberty-Oilfield-IR-V3/financial-information/annual-report-and-10k-2025.pdf#page=14\" rel=\"noopener noreferrer\" target=\"_blank\">Liberty Energy</a> reports a 23% drop in transmission failures over two years. It credits FracPulse in part. Compare the number of transmissions and operating hours before attributing the change to the alerts.</p>\n<h2>What does 97% accuracy tell us?</h2>\n<p>The <a href=\"https://accounts.eurekamag.com/research/110/391/110391013.php\" rel=\"noopener noreferrer\" target=\"_blank\">PDO abstract</a> reports four measures. Each needs a different check.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Measure</th>\n<th>Reported value</th>\n<th>Question for the authors</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Overall accuracy</td>\n<td>97%</td>\n<td>How many observations involved healthy equipment?</td>\n</tr>\n<tr>\n<td>Alarm precision</td>\n<td>87%</td>\n<td>How did the team group repeated alarms?</td>\n</tr>\n<tr>\n<td>Successful advance forecasts</td>\n<td>67%</td>\n<td>Which failures qualified and how much notice counted?</td>\n</tr>\n<tr>\n<td>Mean warning time</td>\n<td>58 days</td>\n<td>Which events contributed to the mean?</td>\n</tr>\n</tbody></table>\n</div><h3>How to score repeated alarms</h3>\n<p>In this synthetic example, crews need 1–14 days of notice. Group alarms until the work order closes. Score the first alarm and keep unresolved cases separate.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Unit</th>\n<th>First warning</th>\n<th>Outcome</th>\n<th>Score</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>A</td>\n<td>8 days, repeated at 6 and 4 days</td>\n<td>Failed</td>\n<td>One timely episode</td>\n</tr>\n<tr>\n<td>B</td>\n<td>3 days</td>\n<td>Failed</td>\n<td>Timely</td>\n</tr>\n<tr>\n<td>C</td>\n<td>5 hours</td>\n<td>Failed</td>\n<td>Late</td>\n</tr>\n<tr>\n<td>D</td>\n<td>None</td>\n<td>Failed</td>\n<td>Missed</td>\n</tr>\n<tr>\n<td>E</td>\n<td>One alarm</td>\n<td>No defect after inspection and follow-up</td>\n<td>False alarm</td>\n</tr>\n<tr>\n<td>F</td>\n<td>One alarm</td>\n<td>Defect confirmed, unit replaced</td>\n<td>Diagnosis confirmed, failure time unknown</td>\n</tr>\n<tr>\n<td>G</td>\n<td>One alarm</td>\n<td>Inspection pending</td>\n<td>Unresolved</td>\n</tr>\n</tbody></table>\n</div><p>The system flagged three of four observed failures. Two warnings arrived in time, so timely coverage was 2/4, or 50%. Among five resolved alarm episodes, four had confirmed defects (A, B, C and F). That gives 4/5, or 80%, for this diagnostic test. G stays out of the denominator.</p>\n<h2>Exercise with the Petrobras 3W dataset</h2>\n<p>Use the <a href=\"https://github.com/petrobras/3W/blob/main/dataset/dataset.ini\" rel=\"noopener noreferrer\" target=\"_blank\">3W configuration</a> to identify class 2, unintended closure of a downhole safety valve. Define the start of the transition, the closure time and the minimum useful warning. Detecting a transition and forecasting a closure are separate tasks.</p>\n<p>Keep entire episodes together. Reserve whole wells where IDs permit, then repeat on a later period. Separate real, simulated and hand-drawn events. Fit preprocessing on training records and choose thresholds on a validation set.</p>\n<p>Remove labels, filenames and directory names from model inputs. Repeat without ESTADO-DHSV so the valve’s reported state cannot give away the answer. At each step, use only samples that have arrived. Never fill a gap with a later reading during replay.</p>\n<p>Compare the model with a simple threshold at the same false-alarm rate. Report timely coverage, missed events, median warning time and false episodes per 100 observed hours of normal operation.</p>\n<h2>What the evidence supports</h2>\n<p>For each alert, retain the asset, operating state, model version, measurement time, delivery time, work order and inspection result. A preventive replacement can confirm a defect while leaving the failure date unknowable.</p>\n",
    "<h1>Reservoir engineering and production forecasting</h1>\n<p>18 December 2026</p>\n<p>A well has produced for one month. Can its neighbors help you forecast the next six? Even a good well forecast can overstate sales if several pads need the same processing capacity at startup.</p>\n<h2>Where to start</h2>\n<p>For early production, examine cases 01–03. For history matching and faster simulations, see 04–09. To test how a network constraint changes a development plan, compare 10–15. Cases 16–18 show what engineers can delegate to software.</p>\n<h2>Three findings</h2>\n<p><strong>Change the holdout.</strong> Withhold a well on a familiar pad, then withhold an entire pad. The difference tells you how much local information helped.</p>\n<p><strong>Keep several history matches.</strong> Two reservoir models can fit past rates yet predict different water breakthrough dates after an injection change. The <a href=\"https://ert.readthedocs.io/en/latest/theory/gentle_introduction_to_history_matching.html\" rel=\"noopener noreferrer\" target=\"_blank\">ERT guide</a> explains how ensembles capture this uncertainty.</p>\n<p><strong>Check the ranking.</strong> A <a href=\"https://jpt.spe.org/twa/proxy-models-turn-reservoir-forecasts-into-operating-decisions\" rel=\"noopener noreferrer\" target=\"_blank\">proxy model</a> can screen many scenarios quickly. Rerun the leading candidates in the full simulator and check whether the same plan wins.</p>\n<h2>What the sources establish</h2>\n<p>A software release documents a capability. A reservoir study may report a simulated gain over a future period. To assess the realized gain, request actual production and the assumptions behind the comparison.</p>\n<h3>Four kinds of technology</h3>\n<p>Separate the model a team trained, the model it adapted to a new field, the software an engineer operates and the simulator that generates reference results. One workflow may include all four.</p>\n<h2>Product index</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Team or product</th>\n<th>Task</th>\n<th>Evidence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01</td>\n<td>Novi Labs · Novi Insights</td>\n<td>Forecasting early production</td>\n<td>Vendor study</td>\n</tr>\n<tr>\n<td>02</td>\n<td>AIQ · AR360 at ADNOC</td>\n<td>Reviewing reservoir performance</td>\n<td>Operator account</td>\n</tr>\n<tr>\n<td>03</td>\n<td>PetroChina and Southwest Petroleum University · Mahu</td>\n<td>Transferring a forecast between blocks</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>04</td>\n<td>SLB · Petrel</td>\n<td>Estimating reservoir properties</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>05</td>\n<td>CMG · CMOST and CoFlow</td>\n<td>Comparing injection plans</td>\n<td>Simulation study</td>\n</tr>\n<tr>\n<td>06</td>\n<td>Equinor · ERT</td>\n<td>Running ensembles</td>\n<td>Open software</td>\n</tr>\n<tr>\n<td>07</td>\n<td>Rock Flow Dynamics · tNavigator</td>\n<td>Exploring uncertainty</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>08</td>\n<td>Brugge benchmark · Surrogate modeling</td>\n<td>Reducing the need for labeled runs</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>09</td>\n<td>OPM Flow · Norne</td>\n<td>Generating reference simulations</td>\n<td>Open benchmark</td>\n</tr>\n<tr>\n<td>10</td>\n<td>Tachyus · Aqueon</td>\n<td>Optimizing water injection</td>\n<td>Field account</td>\n</tr>\n<tr>\n<td>11</td>\n<td>Kuwait Oil Company · Greater Burgan</td>\n<td>Managing a waterflood</td>\n<td>Technical paper</td>\n</tr>\n<tr>\n<td>12</td>\n<td>SLB · OptiFlow</td>\n<td>Checking network limits</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>13</td>\n<td>Impronta IT · UFO and Claude</td>\n<td>Laying out a Vaca Muerta development</td>\n<td>Demonstration</td>\n</tr>\n<tr>\n<td>14</td>\n<td>Halliburton · Agile Asset Management</td>\n<td>Comparing capital projects</td>\n<td>Product launch</td>\n</tr>\n<tr>\n<td>15</td>\n<td>AIQ · DRIVE</td>\n<td>Comparing simulation results</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>16</td>\n<td>Gazprom Neft · Well planning</td>\n<td>Generating candidate locations</td>\n<td>Press report</td>\n</tr>\n<tr>\n<td>17</td>\n<td>NVIDIA · Brugge demonstration</td>\n<td>Optimizing well placement</td>\n<td>Benchmark</td>\n</tr>\n<tr>\n<td>18</td>\n<td>Rock Flow Dynamics and AIQ · Genesis</td>\n<td>Connecting an assistant to a simulator</td>\n<td>Integration announcement</td>\n</tr>\n</tbody></table>\n</div><h2>Estimating well production</h2>\n<h3>01. Novi Labs · Novi Insights</h3>\n<p><strong>Vendor study</strong> · Forecasting early production</p>\n<p><a href=\"https://novilabs.com/resources/urtec-2024-enhancing-production-forecasting-accuracy-a-machine-learning-approach-in-the-permian-basin/\" rel=\"noopener noreferrer\" target=\"_blank\">Novi Labs</a> compared an autoregressive tree model with Arps decline curves for young Permian wells. Its <a href=\"https://novilabs.com/news/novi-labs-releases-automated-pdp-forecasts/\" rel=\"noopener noreferrer\" target=\"_blank\">release note</a> and <a href=\"https://novilabs.com/energy-analytics/forecast-engine/\" rel=\"noopener noreferrer\" target=\"_blank\">Forecast Engine description</a> explain product capabilities. The aggregate six-month errors below do not establish accuracy for wells with only one month of history.</p>\n<h3>02. AIQ · AR360 at ADNOC</h3>\n<p><strong>Operator account</strong> · Reviewing reservoir performance</p>\n<p><a href=\"https://aiq.ae/our-models/subsurface/ar360/\" rel=\"noopener noreferrer\" target=\"_blank\">AIQ</a> describes combining reservoir data and production analysis in AR360. <a href=\"https://reports.adnoc.ae/e/2025-a-year-in-review\" rel=\"noopener noreferrer\" target=\"_blank\">ADNOC</a> lists the tool in its annual review. To evaluate a recommendation, request the forecast version available before the intervention and the production recorded afterward.</p>\n<h3>03. PetroChina and Southwest Petroleum University · Mahu</h3>\n<p><strong>Research</strong> · Transferring a forecast between blocks</p>\n<p>The <a href=\"https://www.mdpi.com/1996-1073/19/13/2992\" rel=\"noopener noreferrer\" target=\"_blank\">Mahu study</a> examines how to adapt a production model when a target block has little operating history. The methods section lists 163 wells in Block X, with 100 for training and 63 for testing. Block M had 50 wells. The authors show rolling daily oil-rate forecasts for wells M1 and M2 over 100 production days. A forecast updated with each new observation answers a different question from a forecast fixed for a quarterly budget.</p>\n<p><strong>Replay test.</strong> Repeat the test with all future measurements hidden. Compare the adapted model with a model trained only on the target block.</p>\n<h2>History matching</h2>\n<h3>04. SLB · Petrel</h3>\n<p><strong>Product documentation</strong> · Estimating reservoir properties</p>\n<p><a href=\"https://www.slb.com/videos/machine-learning-ml-property-modeling\" rel=\"noopener noreferrer\" target=\"_blank\">Property modeling</a> estimates the spatial distribution of rock properties. <a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/artificial-intelligence-solutions/innovation-factori/tailored-solutions/machine-learning-history-matching\" rel=\"noopener noreferrer\" target=\"_blank\">History matching</a> compares simulated behavior with observations. Ask which properties the team adjusted, what ranges it allowed and which wells remained outside the calibration.</p>\n<h3>05. CMG · CMOST and CoFlow</h3>\n<p><strong>Simulation study</strong> · Comparing injection plans</p>\n<p>In the <a href=\"https://www.cmgl.ca/resources/optimizing-deepwater-production-systems-a-petronas-case-study-using-coflow-and-cmost-full/\" rel=\"noopener noreferrer\" target=\"_blank\">PETRONAS case</a>, CMG reports an estimated 5% increase in cumulative oil production over a ten-year simulation horizon from optimizing gas injection. Treat that figure as a model comparison. Ask which schedule served as the baseline. The <a href=\"https://www.cmgl.ca/solutions/software/cmost/\" rel=\"noopener noreferrer\" target=\"_blank\">CMOST description</a> and a <a href=\"https://www.cmgl.ca/resources/how-cmg-reduced-co%E2%82%82-storage-simulation-times-by-up-to-80-while-preserving-area-of-review-accuracy-full/\" rel=\"noopener noreferrer\" target=\"_blank\">separate CO₂ storage study</a> address different questions.</p>\n<h3>06. Equinor · ERT</h3>\n<p><strong>Open software</strong> · Running ensembles</p>\n<p><a href=\"https://github.com/equinor/ert\" rel=\"noopener noreferrer\" target=\"_blank\">ERT</a> manages sets of model runs. Keep the initial ensemble, observation errors and update settings with the <a href=\"https://pypi.org/project/ert/28.0.5/\" rel=\"noopener noreferrer\" target=\"_blank\">software version</a>. Compare the spread of forecasts before and after matching. A narrower range is useful only if it still covers enough withheld observations.</p>\n<h2>Accelerating simulations</h2>\n<h3>07. Rock Flow Dynamics · tNavigator</h3>\n<p><strong>Product documentation</strong> · Exploring uncertainty</p>\n<p>The <a href=\"https://rfdyn.com/module/ahm-uncertainty/\" rel=\"noopener noreferrer\" target=\"_blank\">uncertainty module</a> supports comparisons across model variants. The <a href=\"https://www.rfdyn.com/tnavigator-26-3-key-feautures/\" rel=\"noopener noreferrer\" target=\"_blank\">release notes</a> describe software changes. For a timing comparison, count the simulations needed to build a proxy and the runs needed to verify its predictions.</p>\n<h3>08. Brugge benchmark · Surrogate modeling</h3>\n<p><strong>Research</strong> · Reducing the need for labeled runs</p>\n<p>The <a href=\"https://www.mdpi.com/2227-9717/14/10/1635\" rel=\"noopener noreferrer\" target=\"_blank\">Brugge study</a> investigates pretraining with unlabeled parameter realizations. Compare the surrogate with the baseline at the same number of labeled simulations. Then change the operating controls and test whether the model still ranks the plans correctly.</p>\n<h3>09. OPM Flow · Norne</h3>\n<p><strong>Open benchmark</strong> · Generating reference simulations</p>\n<p><a href=\"https://opm-project.org/?p=2185\" rel=\"noopener noreferrer\" target=\"_blank\">OPM released Flow 2026.10</a> on 1 December. The <a href=\"https://opm-project.org/?page_id=19\" rel=\"noopener noreferrer\" target=\"_blank\">simulator</a> and <a href=\"https://opm-project.org/?page_id=559\" rel=\"noopener noreferrer\" target=\"_blank\">Norne case</a> are distinct from the independent <a href=\"https://huggingface.co/datasets/DDSirota/reservoir-neural-bench\" rel=\"noopener noreferrer\" target=\"_blank\">ReservoirNeuralBench dataset</a>. That dataset contains 200 training and validation scenarios, plus 30 held-out scenarios with different rate schedules. Each standard scenario has 60 steps of 30 days.</p>\n<h2>Production constraints</h2>\n<h3>10. Tachyus · Aqueon</h3>\n<p><strong>Field account</strong> · Optimizing water injection</p>\n<p><a href=\"https://www.tachyus.com/projects/optimizing-a-waterflood-using-a-combination-of-machine-learning-and-reservoir-physics.-a-field-application-for-reducing-fresh-water-injection-with-no-impact-on-oil-production-and-improved-carbon-intensity\" rel=\"noopener noreferrer\" target=\"_blank\">Tachyus</a> describes reducing fresh water injection while maintaining oil output. Compare total water injected, the fraction supplied by fresh water and the oil response over the same period. SLB’s <a href=\"https://www.slb.com/newsroom/updates/2026/2026-0528-slb-tachyus-update\" rel=\"noopener noreferrer\" target=\"_blank\">acquisition announcement</a> and <a href=\"https://investorcenter.slb.com/static-files/446a7319-9ca3-495a-83fb-c8afed1f7ebc#page=7\" rel=\"noopener noreferrer\" target=\"_blank\">subsequent filing</a> establish the transaction timeline, separate from the field result.</p>\n<h3>11. Kuwait Oil Company · Greater Burgan</h3>\n<p><strong>Technical paper</strong> · Managing a waterflood</p>\n<p><a href=\"https://www.slb.com/resource-library/technical-paper/di/spe-229785-ms\" rel=\"noopener noreferrer\" target=\"_blank\">SPE paper 229785</a> concerns the Wara reservoir in Greater Burgan. A <a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/artificial-intelligence-solutions/innovation-factori/tailored-solutions/ai-waterflood-insights\" rel=\"noopener noreferrer\" target=\"_blank\">related SLB description</a> explains how engineers can investigate injection allocation. To evaluate an allocation change, trace the affected injectors, the responding producers and the expected time lag.</p>\n<h3>12. SLB · OptiFlow</h3>\n<p><strong>Product documentation</strong> · Checking network limits</p>\n<p><a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/optiflow\" rel=\"noopener noreferrer\" target=\"_blank\">OptiFlow</a> models production across a network. <a href=\"https://www.slb.com/newsroom/features/2026/2026-0319-optisite-optiflow-feature\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> describes the relationship between network and facility tools. Increase one well’s rate in a test case and inspect manifold pressure, downstream limits and total delivery. Another well may lose capacity.</p>\n<h2>Comparing development plans</h2>\n<h3>13. Impronta IT · UFO and Claude</h3>\n<p><strong>Demonstration</strong> · Laying out a Vaca Muerta development</p>\n<p><a href=\"https://es.linkedin.com/posts/impronta-it-s-a-_conexplo26-vacamuerta-ufo-activity-7506683497395163138-AZHK\" rel=\"noopener noreferrer\" target=\"_blank\">Impronta IT</a> describes a scenario for 402 km² at Bajo del Choique–La Invernada. It includes 159 pads, 954 horizontal wells and six plants. The <a href=\"https://infoenergia.ar/vaca-muerta-incorpora-inteligencia-artificial-conversacional-para-optimizar-el-diseno-de-proyectos-no-convencionales/\" rel=\"noopener noreferrer\" target=\"_blank\">regional account</a> describes the same exercise. The layout is a design option. The sources leave the operator’s investment decision open.</p>\n<h3>14. Halliburton · Agile Asset Management</h3>\n<p><strong>Product launch</strong> · Comparing capital projects</p>\n<p>In the <a href=\"https://halliburton.com/en/about-us/press-release/halliburton-introduces-agile-asset-management-accelerate-capital-investment-decisions\" rel=\"noopener noreferrer\" target=\"_blank\">launch announcement</a>, Aker BP describes a goal of cutting time to first oil by 50%. To measure progress, define the start date, project scope and comparison group. The target alone gives no measured reduction attributable to the software.</p>\n<h3>15. AIQ · DRIVE</h3>\n<p><strong>Product documentation</strong> · Comparing simulation results</p>\n<p><a href=\"https://aiq.ae/our-models/subsurface/drive/\" rel=\"noopener noreferrer\" target=\"_blank\">AIQ</a> describes automated comparisons of field development scenarios. Ask for the underlying run IDs, economic assumptions and binding constraints. A change in oil price can reorder projects even if the production forecasts stay the same.</p>\n<h2>Tasks for an AI agent</h2>\n<h3>16. Gazprom Neft · Well planning</h3>\n<p><strong>Press report</strong> · Generating candidate locations</p>\n<p><a href=\"https://www.comnews.ru/digital-economy/content/244770/2026-04-14/2026-w16/1012/gazprom-neft-nauchila-ii-proektirovat-tysyachu-neftyanykh-skvazhin-chas\" rel=\"noopener noreferrer\" target=\"_blank\">ComNews</a> reports a rate of 1,000 wells per hour for a planning agent. Count candidate designs separately from trajectories that pass engineering review. How many satisfy spacing, collision and surface access constraints?</p>\n<h3>17. NVIDIA · Brugge demonstration</h3>\n<p><strong>Benchmark</strong> · Optimizing well placement</p>\n<p>In <a href=\"https://developer.nvidia.com/blog/24-7-simulation-loops-how-agentic-ai-keeps-subsurface-engineering-moving\" rel=\"noopener noreferrer\" target=\"_blank\">NVIDIA’s demonstration</a>, agents proposed and reviewed ways to locate 30 wells to maximize net present value. The test used the Brugge benchmark. To reproduce the result, retain the starting layout, evaluation budget, constraints and simulator outputs.</p>\n<h3>18. Rock Flow Dynamics and AIQ · Genesis</h3>\n<p><strong>Integration announcement</strong> · Connecting an assistant to a simulator</p>\n<p>Rock Flow Dynamics describes the <a href=\"https://www.rfdyn.com/module/ai-assistant/?type=energy\" rel=\"noopener noreferrer\" target=\"_blank\">tNavigator assistant</a>. Its <a href=\"https://www.rfdyn.com/tnavigator-joins-aiqs-genesis-cooperation-officially-announced-at-adipec-2026/\" rel=\"noopener noreferrer\" target=\"_blank\">partnership statement</a> and <a href=\"https://aiq.ae/newsroom/aiq-to-integrate-rock-flow-dynamics-tnavigator-into-genesis-ai-native-energy-operating-system/\" rel=\"noopener noreferrer\" target=\"_blank\">AIQ’s announcement</a> describe plans for Genesis. Verify the installed version and permissions before assuming the assistant can edit a project or start a run.</p>\n<h2>Testing forecast accuracy</h2>\n<h3>1. Compare algorithms on the same task</h3>\n<p><a href=\"https://novilabs.com/resources/urtec-2024-enhancing-production-forecasting-accuracy-a-machine-learning-approach-in-the-permian-basin/\" rel=\"noopener noreferrer\" target=\"_blank\">Novi Labs</a> reports mean absolute percentage error (MAPE) for six-month forecasts. Lower values indicate smaller errors.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Basin</th>\n<th>Tree model</th>\n<th>Arps</th>\n<th>Reduction in MAPE</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Midland</td>\n<td>8.5%</td>\n<td>12.4%</td>\n<td>3.9 percentage points</td>\n</tr>\n<tr>\n<td>Delaware</td>\n<td>9.0%</td>\n<td>12.3%</td>\n<td>3.3 percentage points</td>\n</tr>\n</tbody></table>\n</div><p>These are differences between error rates. They do not measure additional production or show how each model performed on individual wells.</p>\n<h3>2. How far can two curves diverge?</h3>\n<p>In this synthetic example, oil rate falls from 1,000 to 600 bbl/d in six months. Both <a href=\"https://manual.whitson.com/modules/well-performance/decline-curve-analysis/\" rel=\"noopener noreferrer\" target=\"_blank\">Arps curves</a> fit those two readings. Let t be months since the first reading.</p>\n<p><strong>Exponential decline.</strong> q(t) = 1,000 × 0.6^(t/6)</p>\n<p><strong>Harmonic decline.</strong> q(t) = 1,000 / (1 + t/9)</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Month</th>\n<th>Exponential (bbl/d)</th>\n<th>Harmonic (bbl/d)</th>\n<th>Basis</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0</td>\n<td>1,000</td>\n<td>1,000</td>\n<td>Reading</td>\n</tr>\n<tr>\n<td>6</td>\n<td>600</td>\n<td>600</td>\n<td>Reading</td>\n</tr>\n<tr>\n<td>12</td>\n<td>360</td>\n<td>429</td>\n<td>Forecast</td>\n</tr>\n<tr>\n<td>18</td>\n<td>216</td>\n<td>333</td>\n<td>Forecast</td>\n</tr>\n<tr>\n<td>24</td>\n<td>130</td>\n<td>273</td>\n<td>Forecast</td>\n</tr>\n</tbody></table>\n</div><p>Rates are rounded to the nearest barrel per day. A third reading lets you compare errors on one date. To select a forecasting method, repeat across wells and horizons.</p>\n<h3>3. Test a past forecast</h3>\n<p>Reconstruct the data available on the forecast date. Exclude later corrections. Choose either a volume over six months or a rate on day 180. Score fixed forecasts separately from weekly updates.</p>\n<p>Group wells by available history and by whether the model has seen other wells on the pad. Keep downtime in the record. Percentage error is undefined when actual production is zero, so report absolute error and the fraction of zero periods as well.</p>\n<p>Check oil, gas and water at both well and facility level. Overestimates and underestimates can cancel in the field total while hiding a local capacity problem.</p>\n<h3>4. Try an unfamiliar operating schedule</h3>\n<p>The <a href=\"https://github.com/DDSirota/reservoir-neural-bench\" rel=\"noopener noreferrer\" target=\"_blank\">ReservoirNeuralBench code</a> and <a href=\"https://github.com/DDSirota/reservoir-neural-bench/blob/main/docs/NORNE_DATASET.md\" rel=\"noopener noreferrer\" target=\"_blank\">Norne data specification</a> explain that the model receives realized simulation rates. Predicting reservoir state given those rates is different from predicting rates from requested setpoints. Change a well schedule and compare the resulting pressure and saturation fields.</p>\n<p>A <a href=\"https://arxiv.org/abs/2601.11193\" rel=\"noopener noreferrer\" target=\"_blank\">separate CO₂ storage study</a> replaces one part of the calculation with a learned well index. Identify which calculation a surrogate replaces before comparing speed or accuracy.</p>\n<h2>A planning exercise for Vaca Muerta</h2>\n<p>Suppose the first processing plant in the Impronta IT scenario opens six months late. This delay is hypothetical. Keep the well inventory, constraints and economic assumptions fixed.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Step</th>\n<th>What to check</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Well profiles</td>\n<td>Align production with each revised startup date and explain any shut-in periods.</td>\n</tr>\n<tr>\n<td>Network</td>\n<td>Check oil, gas and water capacity month by month.</td>\n</tr>\n<tr>\n<td>Schedule</td>\n<td>Identify which pads can start with the roads, rigs and facilities available.</td>\n</tr>\n<tr>\n<td>Economics</td>\n<td>Compare first-year volumes and net present value at one valuation date.</td>\n</tr>\n<tr>\n<td>Reproduction</td>\n<td>Save model versions, changes, constraints and run IDs.</td>\n</tr>\n</tbody></table>\n</div><p>This is a proposed test. The only calculations performed here are the worked arithmetic examples. The commercial simulators and benchmark models were not run for this review.</p>\n",
    "<h1>Geoscience and seismic foundation models</h1>\n<p>18 December 2026</p>\n<p>At Tern, wellbore instability during hole cleaning led to a sidetrack. A later interpretation linked the problem to a fault missing from the original structural model. Could a different interpretation have changed the well plan? To answer that question, we need to separate what the team knew before drilling from what it learned afterward.</p>\n<h2>Where to start</h2>\n<p>For the Tern comparison, go to case 07. For a test on a new seismic survey, compare cases 01–06 and the open NCS models. For a prediction at a well, start with cases 10–12 and check the depth reference before comparing curves.</p>\n<h2>Seismic foundation models</h2>\n<p>A model can learn features from seismic volumes before an interpreter labels a target. A second step uses those features to map a fault, a horizon or a salt body. Ask which surveys the model saw during pretraining and which labels the team supplied for this task.</p>\n<h3>What do the results mean?</h3>\n<p>A high overlap score can hide a large error at a proposed well crossing. Measure both the agreement across the survey and the difference at the well. When the section uses two-way travel time, report the difference in time units until a stated velocity model supports a depth conversion.</p>\n<h2>Scope of the evidence</h2>\n<p>The cases include model releases, research experiments, operator descriptions and software demonstrations. A contract can establish a development commitment without establishing the performance of the resulting model.</p>\n<h3>Four questions for the supplier</h3>\n<p>Who trained the original model? Which layers changed for this survey? Which interpretation did the software propose? Which data and processing steps must an interpreter reproduce to check it?</p>\n<h2>Product index</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Team or product</th>\n<th>Task</th>\n<th>Evidence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01</td>\n<td>TGS · Seismic Foundation Model</td>\n<td>Learning features from 3D volumes</td>\n<td>Research and contract</td>\n</tr>\n<tr>\n<td>02</td>\n<td>Norwegian Computing Center · NCS</td>\n<td>Comparing 2D, 2.5D and 3D inputs</td>\n<td>Open research</td>\n</tr>\n<tr>\n<td>03</td>\n<td>SLB · Tela</td>\n<td>Finding geological analogs</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>04</td>\n<td>Geoplat AI · Transfer learning</td>\n<td>Adapting a decoder to local labels</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>05</td>\n<td>dGB Earth Sciences · OpendTect and URGENT</td>\n<td>Learning from interpreter corrections</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>06</td>\n<td>GeoSoftware · HampsonRussell GeoAI</td>\n<td>Training on synthetic examples</td>\n<td>Demonstration</td>\n</tr>\n<tr>\n<td>07</td>\n<td>Geoteric · AI Faults at Tern</td>\n<td>Comparing interpretations at a well</td>\n<td>Retrospective case</td>\n</tr>\n<tr>\n<td>08</td>\n<td>AspenTech · SeisEarth Horizon AI</td>\n<td>Tracking a horizon</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>09</td>\n<td>Eliis · PaleoScan AI GeoSeg</td>\n<td>Extracting geobodies</td>\n<td>Release</td>\n</tr>\n<tr>\n<td>10</td>\n<td>SLB · Petrel raster digitization</td>\n<td>Recovering curves from an image</td>\n<td>Demonstration</td>\n</tr>\n<tr>\n<td>11</td>\n<td>SLB · Techlog AI Log Prediction</td>\n<td>Estimating missing log values</td>\n<td>Supplier comparison</td>\n</tr>\n<tr>\n<td>12</td>\n<td>subsurfaceAI · coreAI</td>\n<td>Predicting properties from core photographs</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>13</td>\n<td>TotalEnergies · GAIA in SISMAGE</td>\n<td>Reviewing candidate structures</td>\n<td>Operator description</td>\n</tr>\n<tr>\n<td>14</td>\n<td>ADNOC and AIQ · ENERGYai</td>\n<td>Testing seismic interpretation agents</td>\n<td>Proof of concept</td>\n</tr>\n<tr>\n<td>15</td>\n<td>SINTEF and Geoteric · Agent prototype</td>\n<td>Moving interpretations into a reservoir grid</td>\n<td>Prototype</td>\n</tr>\n<tr>\n<td>16</td>\n<td>Equinor · segyio</td>\n<td>Reading SEG-Y data</td>\n<td>Open software</td>\n</tr>\n<tr>\n<td>17</td>\n<td>TGS · MDIO and multidimio</td>\n<td>Storing multidimensional arrays</td>\n<td>Open software</td>\n</tr>\n<tr>\n<td>18</td>\n<td>AWS and TGS · SageMaker HyperPod</td>\n<td>Feeding a training cluster</td>\n<td>Infrastructure test</td>\n</tr>\n<tr>\n<td>19</td>\n<td>Waverity · Log Cube</td>\n<td>Seismic-based · Predicting gamma-ray and density volumes from seismic</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>20</td>\n<td>GeoSoftware · HampsonRussell Emerge</td>\n<td>Seismic-based · Predicting property volumes, including gamma ray</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>21</td>\n<td>Earth Science Analytics · EarthNET AI Seismic Properties</td>\n<td>Seismic-based · Predicting reservoir property cubes</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>22</td>\n<td>PetroChina · GeoEast neural network inversion</td>\n<td>Seismic-based · Predicting natural gamma ray from seismic</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>23</td>\n<td>SLB · Petrel Machine Learning</td>\n<td>Seismic-based · Modeling reservoir properties</td>\n<td>Release</td>\n</tr>\n<tr>\n<td>24</td>\n<td>AspenTech · SeisEarth Neural Network Inversion</td>\n<td>Seismic-based · Predicting log property volumes from seismic attributes</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>25</td>\n<td>Ikon Science · RokDoc Reservoir Characterization</td>\n<td>Seismic-based · Predicting rock properties from seismic</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>26</td>\n<td>Rock Flow Dynamics · tNavigator Seismic</td>\n<td>Seismic-based · Interpreting seismic data and running inversion</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>27</td>\n<td>dGB Earth Sciences · OpendTect rock property prediction</td>\n<td>Seismic-based · Predicting 3D rock property cubes</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>28</td>\n<td>Priezzhev Laboratory · IP_Seismic</td>\n<td>Seismic-based · Predicting reservoir properties from seismic</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>29</td>\n<td>Novosibirsk State University · LithoQB</td>\n<td>Seismic-based · Extracting geological structure from seismic data</td>\n<td>Press report</td>\n</tr>\n</tbody></table>\n</div><h2>Gamma-ray models from well data</h2>\n<p>A gamma-ray cube can be built from well logs on a structural framework, with seismic used only for horizons and faults. This is a different task from predicting gamma ray from seismic, which rows 19–29 above describe. Two uses appear in the sources: a 3D gamma-ray model for geosteering, where synthetic gamma ray along the trajectory is compared with the LWD log, and a gamma-ray cube in the field geomodel. Register entries 50–55 cover the products in this section.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Team or source</th>\n<th>Task</th>\n<th>Evidence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>W1</td>\n<td><a href=\"https://uogc.com/geosteering-software/\" rel=\"noopener noreferrer\" target=\"_blank\">United Oil &amp; Gas Consulting · SMART4D</a></td>\n<td>Geosteering · Cutting a 3D property model, including gamma ray, along the well path</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>W2</td>\n<td><a href=\"https://rogii.com/products/starsteer-features\" rel=\"noopener noreferrer\" target=\"_blank\">ROGII · StarSteer AI Geosteering</a></td>\n<td>Geosteering · Interpreting a horizontal well with computer vision, updated every 5 minutes</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>W3</td>\n<td><a href=\"https://patents.google.com/patent/RU2652172C2/ru\" rel=\"noopener noreferrer\" target=\"_blank\">SLB · TST3D, patent RU2652172C2</a></td>\n<td>Geosteering · Building a layered gamma-ray model from the guide well and matching it to measured gamma ray</td>\n<td>Patent</td>\n</tr>\n<tr>\n<td>W4</td>\n<td><a href=\"https://doi.org/10.1007/s11004-020-09868-z\" rel=\"noopener noreferrer\" target=\"_blank\">Zhang et al. · TST3D, Mathematical Geosciences 2020</a></td>\n<td>Geosteering · Automated structural interpretation in horizontal wellbores</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>W5</td>\n<td><a href=\"https://oil-industry.net/en/Journal/archive_detail.php?ID=11382&amp;art=231964\" rel=\"noopener noreferrer\" target=\"_blank\">Ismagilov and Mukhamadeev · Gazpromneft STC, 2018</a></td>\n<td>Geosteering · Cutting a section along a horizontal well from a 3D spectral model built on all surrounding wells</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>W6</td>\n<td><a href=\"https://www.software.slb.com/-/media/software-media-items/software/documents/external/technical-presentations/sis-global-forum-2019/ssc/real-time-and-post-drill-integrated-analysis-using-techlog-3dpetrophysics-and-petrel-geosteering.pdf\" rel=\"noopener noreferrer\" target=\"_blank\">RN-Exploration · Techlog 3D Petrophysics and Petrel Geosteering, 2019</a></td>\n<td>Geosteering · Building a section along the wellbore from the geomodel and comparing modeled and measured gamma ray</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>W7</td>\n<td><a href=\"https://rfdyn.com/module/geosteering/\" rel=\"noopener noreferrer\" target=\"_blank\">Rock Flow Dynamics · tNavigator Geosteering</a></td>\n<td>Geosteering · Comparing synthetic and actual logs, typically gamma ray</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>W8</td>\n<td><a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/petrel-subsurface-software/petrel/petrel-geology-and-modeling/petrel-well-correlation\" rel=\"noopener noreferrer\" target=\"_blank\">SLB · Petrel Well Correlation</a></td>\n<td>Geosteering · Showing deviated wells over 3D grid properties</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>W9</td>\n<td><a href=\"https://html.rhhz.net/XNSYDXXBZRB/HTML/2020-3-144.htm\" rel=\"noopener noreferrer\" target=\"_blank\">Wang, Li and Liu · 2020</a></td>\n<td>Geosteering · Starting from a 3D near-well model constrained by several wells and cutting a profile along the planned path</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>W10</td>\n<td><a href=\"https://patents.google.com/patent/RU2720115C1/ru\" rel=\"noopener noreferrer\" target=\"_blank\">Geonaft · patent RU2720115C1</a></td>\n<td>Geosteering · Choosing an offset well, building a synthetic curve and comparing it with measured gamma ray</td>\n<td>Patent</td>\n</tr>\n<tr>\n<td>W11</td>\n<td><a href=\"https://patents.google.com/patent/US20250369288A1/en\" rel=\"noopener noreferrer\" target=\"_blank\">SLB · application US20250369288A1</a></td>\n<td>Geosteering · Updating the stratigraphic model and the gamma-ray model when they diverge from measured gamma ray</td>\n<td>Patent application</td>\n</tr>\n<tr>\n<td>W12</td>\n<td><a href=\"https://doi.org/10.2118/218444-pa\" rel=\"noopener noreferrer\" target=\"_blank\">Muhammad et al. · PluRaListic, SPE Journal 2025</a></td>\n<td>Geosteering · Choosing steering decisions with a particle filter and reinforcement learning; median 77.3% reservoir contact in a synthetic environment</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>W13</td>\n<td><a href=\"https://doi.org/10.2118/230729-ms\" rel=\"noopener noreferrer\" target=\"_blank\">Zeng, Bhaidasna and Zou · Integrated Automation, IADC/SPE 2026</a></td>\n<td>Geosteering · Combining automated geosteering and well placement; more than 27 rigs and 120,000 ft</td>\n<td>Field pilot</td>\n</tr>\n<tr>\n<td>W14</td>\n<td><a href=\"https://github.com/mycarta/rogii-geosteering-toolkit\" rel=\"noopener noreferrer\" target=\"_blank\">ROGII competition · Wellbore Geology Prediction toolkit</a></td>\n<td>Geosteering · Predicting TVT along 773 horizontal wells from gamma ray and a paired type well</td>\n<td>Open data</td>\n</tr>\n<tr>\n<td>W15</td>\n<td><a href=\"https://www.tgs.com/hubfs/2024_AAPG%20white%20paper_june_pr2.pdf\" rel=\"noopener noreferrer\" target=\"_blank\">TGS · Log-derived multi-variate modeling, Midland, 2024</a></td>\n<td>Geomodel · Building a 3D normalized gamma-ray model from about 30,000 vertical and 6,550 horizontal wells; normalized RMSE 10–15%</td>\n<td>Technical paper</td>\n</tr>\n<tr>\n<td>W16</td>\n<td><a href=\"https://ags.aer.ca/document/OFR/OFR_2018_10.pdf\" rel=\"noopener noreferrer\" target=\"_blank\">Alberta Geological Survey · Montney property modelling, OFR 2018-10</a></td>\n<td>Geomodel · Modeling gamma ray from 6,513 well curves with GRFS in Petrel and 100 realizations</td>\n<td>Open report</td>\n</tr>\n<tr>\n<td>W17</td>\n<td><a href=\"https://doi.org/10.1306/ad46136d-16f7-11d7-8645000102c1865d\" rel=\"noopener noreferrer\" target=\"_blank\">Doveton, Zhu and Davis · AAPG Bulletin 1984</a></td>\n<td>Geomodel · Interpolating moments of gamma-ray logs between wells into a 3D shale grid</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>W18</td>\n<td><a href=\"https://patents.google.com/patent/CN113742962B/zh\" rel=\"noopener noreferrer\" target=\"_blank\">Sinopec · patent CN113742962B</a></td>\n<td>Geomodel · 3D property modeling of shale reservoirs using horizontal wells</td>\n<td>Patent</td>\n</tr>\n<tr>\n<td>W19</td>\n<td><a href=\"https://doi.org/10.1111/bre.12787\" rel=\"noopener noreferrer\" target=\"_blank\">Sylvester · Basin Research 2023</a></td>\n<td>Geomodel · Correlating many wells automatically into a relative geologic time framework</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>W20</td>\n<td><a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/petrel-subsurface-software/petrel/petrel-geology-and-modeling/petrel-petrophysical-modeling\" rel=\"noopener noreferrer\" target=\"_blank\">SLB · Petrel Petrophysical Modeling</a></td>\n<td>Geomodel · Filling a 3D grid with continuous well-log properties by kriging and stochastic simulation</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>W21</td>\n<td><a href=\"https://rfdyn.com/module/geology-designer/\" rel=\"noopener noreferrer\" target=\"_blank\">Rock Flow Dynamics · tNavigator Geology Designer</a></td>\n<td>Geomodel · Modeling properties with geostatistics and interpolation</td>\n<td>Product documentation</td>\n</tr>\n</tbody></table>\n</div><h2>Model capabilities</h2>\n<h3>01. TGS · Seismic Foundation Model</h3>\n<p><strong>Research and contract</strong> · Learning features from 3D volumes</p>\n<p><a href=\"https://www.tgs.com/press-releases/tgs-awarded-multi-year-ai-seismic-foundation-model-contract\" rel=\"noopener noreferrer\" target=\"_blank\">TGS</a> announced a multi-year contract with an unnamed international oil company. In a <a href=\"https://www.tgs.com/hubfs/EAGE%202025/EAGE2025_Advances%20in%20Scaling%20and%20Architecture%20of%203D%20Foundation%20Models%20for%20Seismic%20Data.pdf#page=1\" rel=\"noopener noreferrer\" target=\"_blank\">separate EAGE paper</a>, its researchers describe a 3D model with 1.8 billion trainable parameters and 20 TB of seismic training data. The <a href=\"https://www.firstbreak.org/article-technical-article/a-0002165---2026-09-09-14-32-43z-MCUWLZB63J5RH2FM2NGHFEMRQYKU\" rel=\"noopener noreferrer\" target=\"_blank\">technical article</a> discusses scaling. The contract does not identify that experimental configuration as a delivered model.</p>\n<h3>02. Norwegian Computing Center · NCS</h3>\n<p><strong>Open research</strong> · Comparing 2D, 2.5D and 3D inputs</p>\n<p>The <a href=\"https://arxiv.org/abs/2603.23211\" rel=\"noopener noreferrer\" target=\"_blank\">NCS preprint</a> compares feature extraction from sections, intersecting views and 3D patches. The <a href=\"https://www.visual-intelligence.no/news/centre-developed-open-source-seismic-foundation-model-is-now-publicly-available\" rel=\"noopener noreferrer\" target=\"_blank\">research center</a>, <a href=\"https://huggingface.co/NorskRegnesentralSTI/NCS-v1-2.5d-base\" rel=\"noopener noreferrer\" target=\"_blank\">model card</a> and <a href=\"https://github.com/NorskRegnesentral/NCS_models/blob/main/README.md\" rel=\"noopener noreferrer\" target=\"_blank\">repository</a> identify available versions. Record the checkpoint and preprocessing before comparing results on a different basin.</p>\n<h3>03. SLB · Tela</h3>\n<p><strong>Product documentation</strong> · Finding geological analogs</p>\n<p>The <a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/tela/tela-catalog/tela-agentic-ai-assistant-for-geological-analog-search\" rel=\"noopener noreferrer\" target=\"_blank\">Tela assistant</a> searches for geological analogs within the broader <a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/tela\" rel=\"noopener noreferrer\" target=\"_blank\">Tela workflow</a>. A retrieved analog can suggest an interpretation. Check depositional setting, scale and structural history before carrying that interpretation into another field. A search demonstration gives no fault-picking accuracy.</p>\n<h2>Adapting a model to a field</h2>\n<h3>04. Geoplat AI · Transfer learning</h3>\n<p><strong>Product documentation</strong> · Adapting a decoder to local labels</p>\n<p><a href=\"https://www.geoplat.ai/Technology\" rel=\"noopener noreferrer\" target=\"_blank\">Geoplat</a> describes keeping some weights fixed while tuning a decoder. Its <a href=\"https://www.geoplat.ai/Features\" rel=\"noopener noreferrer\" target=\"_blank\">feature list</a> makes adaptation optional. Keep the reference sections out of the blind test and compare the original and adapted predictions against the same interpretation.</p>\n<h3>05. dGB Earth Sciences · OpendTect and URGENT</h3>\n<p><strong>Research</strong> · Learning from interpreter corrections</p>\n<p>The <a href=\"https://dgbes.com/blog/can-ai-learn-from-its-own-interpretations/\" rel=\"noopener noreferrer\" target=\"_blank\">URGENT project</a> examines transfer learning with an interpreter in the loop. Keep a copy of each prediction before the interpreter corrects it. The <a href=\"https://dgbes.com/software/download/\" rel=\"noopener noreferrer\" target=\"_blank\">OpendTect download</a> and <a href=\"https://prostore.dgbes.com/products/05-machine-learning\" rel=\"noopener noreferrer\" target=\"_blank\">machine learning module</a> describe software access. Check which experimental steps are available in the installed version.</p>\n<h3>06. GeoSoftware · HampsonRussell GeoAI</h3>\n<p><strong>Demonstration</strong> · Training on synthetic examples</p>\n<p><a href=\"https://www.geosoftware.com/geoai-cnn-march\" rel=\"noopener noreferrer\" target=\"_blank\">GeoSoftware</a> describes training convolutional networks on simulated cases and transferring them to a local problem. Compare <a href=\"https://www.geosoftware.com/webinar-april15-venkatesh\" rel=\"noopener noreferrer\" target=\"_blank\">inversion and learning methods</a> on wells withheld from calibration. A <a href=\"https://www.geosoftware.com/news/software-release-2026.1\" rel=\"noopener noreferrer\" target=\"_blank\">release note</a> identifies features but gives no error estimate for a new field.</p>\n<h2>Interpreting a seismic section</h2>\n<h3>07. Geoteric · AI Faults at Tern</h3>\n<p><strong>Retrospective case</strong> · Comparing interpretations at a well</p>\n<p><a href=\"https://geoexpro.com/finding-hidden-faults/\" rel=\"noopener noreferrer\" target=\"_blank\">The Tern authors</a> report that the operator completed 210/25a-A49 in 2013 and its sidetrack A49Z in 2014. Post-well analysis linked the instability to a previously unrecognized fault. The authors later compared fault interpretations along the existing path.</p>\n<p><a href=\"https://geoexpro.com/a-better-appreciation-of-fault-interpretation-uncertainty-when-it-comes-to-well-planning/\" rel=\"noopener noreferrer\" target=\"_blank\">The uncertainty discussion</a> and <a href=\"https://www.geoteric.com/ai-hub\" rel=\"noopener noreferrer\" target=\"_blank\">AI Hub description</a> provide context. To test a predrill decision, hide the drilling history, freeze the proposed fault crossings and then reveal the observations. This retrospective case cannot establish whether a sidetrack would have been avoided.</p>\n<h3>08. AspenTech · SeisEarth Horizon AI</h3>\n<p><strong>Product documentation</strong> · Tracking a horizon</p>\n<p><a href=\"https://home.aspentech.com/en/products/sse/aspen-seisearth\" rel=\"noopener noreferrer\" target=\"_blank\">AspenTech</a> describes automated horizon interpretation in SeisEarth. At a fault, check whether the pick stops, jumps to another reflector or continues across the discontinuity. Preserve the original picks alongside manual edits.</p>\n<h3>09. Eliis · PaleoScan AI GeoSeg</h3>\n<p><strong>Release</strong> · Extracting geobodies</p>\n<p>The <a href=\"https://eliis-geo.com/paleoscan-2026-2/\" rel=\"noopener noreferrer\" target=\"_blank\">2026.2 release</a> and <a href=\"https://eliis-geo.com/patch-release-paleoscan-2026-2-1-now-available/\" rel=\"noopener noreferrer\" target=\"_blank\">patch notes</a> describe segmentation in PaleoScan. An <a href=\"https://eliis-geo.com/events/extracting-channel-geobodies-using-an-isoproportional-rgt-constrained-by-top-and-base-surfaces/\" rel=\"noopener noreferrer\" target=\"_blank\">Eliis demonstration</a> uses bounding surfaces to constrain a channel interpretation. Move one surface and measure how much of the mapped body changes.</p>\n<h2>Well logs and core data</h2>\n<h3>10. SLB · Petrel raster digitization</h3>\n<p><strong>Demonstration</strong> · Recovering curves from an image</p>\n<p><a href=\"https://www.slb.com/videos/machine-learning-ml-raster-digitization\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> demonstrates extracting a curve from a scanned log. Check the depth ticks, scale changes, units and line crossings against the original image. Retain a mask for unreadable intervals so that an interpolated segment remains identifiable.</p>\n<h3>11. SLB · Techlog AI Log Prediction</h3>\n<p><strong>Supplier comparison</strong> · Estimating missing log values</p>\n<p><a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/techlog-wellbore-software/techlog-wellbore-software-ai-import-and-log-prediction\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> describes training on public data from more than 18,000 wells. In one shear velocity example, it reports a 50% reduction in median absolute error relative to other AI methods. The denominator is the comparison method’s median error for that example.</p>\n<p>Use the <a href=\"https://www.slb.com/videos/tela-in-techlog-software---log-prediction\" rel=\"noopener noreferrer\" target=\"_blank\">Tela workflow</a> and <a href=\"https://www.slb.com/videos/techlog-ai-log-prediction\" rel=\"noopener noreferrer\" target=\"_blank\">prediction demonstration</a> to identify inputs and calibration wells. Ask for the baseline, units, unseen wells and error by lithology before applying the figure elsewhere.</p>\n<h3>12. subsurfaceAI · coreAI</h3>\n<p><strong>Product documentation</strong> · Predicting properties from core photographs</p>\n<p><a href=\"https://subsurfaceai.ca/coreai/\" rel=\"noopener noreferrer\" target=\"_blank\">CoreAI</a> uses core photographs and depth calibration. The supplier also describes a <a href=\"https://subsurfaceai.ca/solutions/core-photos-and-vshale-prediction/\" rel=\"noopener noreferrer\" target=\"_blank\">shale volume workflow</a>. Check how the team matched core and log depths. Hold out entire wells so neighboring photographs of the same core cannot appear in both sets.</p>\n<h2>How operators use the results</h2>\n<h3>13. TotalEnergies · GAIA in SISMAGE</h3>\n<p><strong>Operator description</strong> · Reviewing candidate structures</p>\n<p>In an <a href=\"https://eageannual.org/wp-content/uploads/sites/11/2026/05/EAGE-ANNUAL-2026-PC.pdf#page=20\" rel=\"noopener noreferrer\" target=\"_blank\">EAGE program advertorial</a>, TotalEnergies describes training on proprietary data and integrating GAIA into its internal SISMAGE platform. The software proposes geological objects. Ask which fault segments the interpreter accepted, moved or discarded. The advertorial provides no independent benchmark.</p>\n<h3>14. ADNOC and AIQ · ENERGYai</h3>\n<p><strong>Proof of concept</strong> · Testing seismic interpretation agents</p>\n<p><a href=\"https://aiq.ae/newsroom/adnoc-and-aiq-successfully-complete-trial-phase-of-agentic-ai-solution/\" rel=\"noopener noreferrer\" target=\"_blank\">AIQ</a> describes a trial. Its <a href=\"https://aiq.ae/newsroom/aiq-and-slb-to-advance-development-and-deployment-of-agentic-ai-solution-across-adnoc-s-subsurface-operations/\" rel=\"noopener noreferrer\" target=\"_blank\">later account with SLB</a> reports a test environment covering two fields and 15% of ADNOC’s data, with tenfold interpretation speed and a 70% increase in precision. The latter is a reported relative gain. Reproducing it requires the original precision, the matching rule and the number of missed features.</p>\n<h3>15. SINTEF and Geoteric · Agent prototype</h3>\n<p><strong>Prototype</strong> · Moving interpretations into a reservoir grid</p>\n<p><a href=\"https://www.sintef.no/en/latest-news/2026/geoteric-and-sintef-develop-joint-ai-agent-platform-for-better-subsurface-decisions/\" rel=\"noopener noreferrer\" target=\"_blank\">SINTEF</a> describes the collaboration and <a href=\"https://www.sintef.no/en/latest-news/2026/summer-job-ai-agents-global-conference/\" rel=\"noopener noreferrer\" target=\"_blank\">explains the prototype</a>. Follow one interpreted surface into the grid. If a geologist revises a fault, check which grid cells, simulation inputs and results the team must regenerate.</p>\n<h2>From seismic data to model inputs</h2>\n<h3>16. Equinor · segyio</h3>\n<p><strong>Open software</strong> · Reading SEG-Y data</p>\n<p>Use the <a href=\"https://github.com/equinor/segyio\" rel=\"noopener noreferrer\" target=\"_blank\">repository</a>, <a href=\"https://pypi.org/project/segyio/1.9.16/\" rel=\"noopener noreferrer\" target=\"_blank\">versioned package</a> and <a href=\"https://segyio.readthedocs.io/en/stable/segyio.html\" rel=\"noopener noreferrer\" target=\"_blank\">API documentation</a> together. Check trace order, sample interval, coordinate scalars and survey geometry against known control points before exporting model inputs.</p>\n<h3>17. TGS · MDIO and multidimio</h3>\n<p><strong>Open software</strong> · Storing multidimensional arrays</p>\n<p>The <a href=\"https://github.com/TGSAI/mdio-python\" rel=\"noopener noreferrer\" target=\"_blank\">MDIO project</a> and <a href=\"https://pypi.org/project/multidimio/1.2.3/\" rel=\"noopener noreferrer\" target=\"_blank\">package release</a> describe a storage and access layer. Round-trip a known subset and compare coordinates, missing traces and amplitudes. Record the array axes and chunk layout used in the timing test.</p>\n<h3>18. AWS and TGS · SageMaker HyperPod</h3>\n<p><strong>Infrastructure test</strong> · Feeding a training cluster</p>\n<p>The <a href=\"https://aws.amazon.com/blogs/machine-learning/scaling-seismic-foundation-models-on-aws-distributed-training-with-amazon-sagemaker-hyperpod-and-expanding-context-windows/\" rel=\"noopener noreferrer\" target=\"_blank\">AWS and TGS account</a> describes 16 worker nodes with eight H200 GPUs each. Streaming from S3 sustained 64–80 GB/s across the cluster. That figure measures aggregate data throughput. Compare training time, cost and interpretation quality separately.</p>\n<h2>Filling data gaps in Vaca Muerta</h2>\n<p><a href=\"https://www.sciencedirect.com/science/article/pii/S2666519025001591\" rel=\"noopener noreferrer\" target=\"_blank\">Zapata, Craigie and Sagasti</a> used X-ray fluorescence data from 14 wells. One task filled missing depth intervals. The other predicted trace element concentrations from major elements in held-out wells.</p>\n<p>For gap filling, K-nearest neighbors and miceforest had normalized root mean square error below 0.1. For prediction, mean R² reached 0.83 in one test well. In the other, XGBoost R² ranged from 0.05 to 0.96 across elements. A single average would hide the poorer predictions.</p>\n<p>The authors also compared a synthetic gamma-ray curve derived from potassium, uranium and thorium with wireline measurements. Retain the distinction between a reconstructed curve and the logged interval.</p>\n<h2>Open NCS models</h2>\n<p>In <a href=\"https://arxiv.org/pdf/2603.23211\" rel=\"noopener noreferrer\" target=\"_blank\">Table 2 of the NCS preprint</a>, the authors time feature extraction on a 1,024 × 1,024 × 1,024 cube with one 20 GB RTX 4000 GPU at FP16 precision.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Model</th>\n<th>Input</th>\n<th>Parameters (millions)</th>\n<th>Extraction time (s)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>NCS-2D</td>\n<td>One section</td>\n<td>85.80</td>\n<td>19.0</td>\n</tr>\n<tr>\n<td>NCS-2.5D</td>\n<td>Four views</td>\n<td>85.86</td>\n<td>19.6</td>\n</tr>\n<tr>\n<td>NCS-3D</td>\n<td>Volume patch</td>\n<td>88.21</td>\n<td>12.4</td>\n</tr>\n</tbody></table>\n</div><p>NCS-3D finished fastest in this test. NCS-2.5D had the highest average mean intersection over union across the five benchmarks with the nearest-neighbor classifier. A boundary metric such as HD95 measures a different property. Converting grid distances to meters requires the grid spacing and reference system.</p>\n<h3>A reproducible first comparison</h3>\n<p>Pick a survey with known geometry. Record the model weights, input scaling and sampling interval. Reserve a contiguous block for evaluation. Apply the same interpretation rules to every model and compare results before and after local adaptation.</p>\n<h2>Equal IoU, different depths</h2>\n<p>In this synthetic section, each model misses the top four salt cells in ten of 40 columns. Neither adds salt outside the reference body. Each therefore overlaps 360 of 400 cells. Both score 0.90 for <a href=\"https://lightning.ai/docs/torchmetrics/stable/classification/jaccard_index.html\" rel=\"noopener noreferrer\" target=\"_blank\">intersection over union (IoU)</a>.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Mask</th>\n<th>Missed columns</th>\n<th>Salt IoU</th>\n<th>Top of salt at column 10</th>\n<th>Absolute depth error</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Reference</td>\n<td>None</td>\n<td>1.00</td>\n<td>2,070 m</td>\n<td>0 m</td>\n</tr>\n<tr>\n<td>Model A</td>\n<td>25–34</td>\n<td>0.90</td>\n<td>2,070 m</td>\n<td>0 m</td>\n</tr>\n<tr>\n<td>Model B</td>\n<td>7–16</td>\n<td>0.90</td>\n<td>2,110 m</td>\n<td>40 m</td>\n</tr>\n</tbody></table>\n</div><p>Each cell is 10 m thick. At column 30 the errors reverse. At column 20 both models agree with the reference. These are synthetic grid depths with no field datum.</p>\n<h2>A side-by-side evaluation</h2>\n<p>Before the test, freeze the input volume, processing version and reference interpretation. Ask two interpreters to pick the disputed interval independently. Compare missed crossings, extra crossings and local errors along the planned well path with the differences between interpreters.</p>\n<h3>What to export</h3>\n<p>For a log, keep the well ID, depth type, datum, units and masks for estimated intervals. For a volume, retain coordinates, survey version, velocity model where applicable, model checkpoint, threshold, original scores and manual revisions.</p>\n",
    "<h1>Language models and AI agents in oil and gas</h1>\n<p>18 December 2026</p>\n<h2>From document retrieval to simulation</h2>\n<p>A production engineer asks why water cut rose at VM-17. The assistant can find a report, query the production database or rerun a calculation. Each action requires different evidence. Before accepting the explanation, ask which well, reporting period and record revision the assistant used.</p>\n<h2>How to read the cases</h2>\n<h3>Choose the task first</h3>\n<p>Cases 01–06 cover model development and adaptation. Cases 07–12 cover finding records and checking production data. Cases 13–18 examine what an assistant can do through engineering software.</p>\n<h3>Four technical questions</h3>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Question</th>\n<th>Evidence to request</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Did the team change model weights?</td>\n<td>Base model, training stages and evaluation set</td>\n</tr>\n<tr>\n<td>Which record supports the answer?</td>\n<td>Document, revision, passage and access rights</td>\n</tr>\n<tr>\n<td>How did the assistant calculate the result?</td>\n<td>Well ID, period, source rows, units and formula</td>\n</tr>\n<tr>\n<td>Did it change the project?</td>\n<td>Tool call, approval, job ID and state before and after the call</td>\n</tr>\n</tbody></table>\n</div><h2>Water cut · why 13% and 25% can both be correct</h2>\n<p><a href=\"https://glossary.slb.com/en/terms/w/water_cut\" rel=\"noopener noreferrer\" target=\"_blank\">Water cut</a> is the fraction of produced liquid that is water. The synthetic VM-17 records cover two days. Liquid volume here means oil plus water.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Record</th>\n<th>Oil (m³)</th>\n<th>Water (m³)</th>\n<th>Liquid (m³)</th>\n<th>Water cut</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>D1 v1</td>\n<td>810</td>\n<td>90</td>\n<td>900</td>\n<td>10%</td>\n</tr>\n<tr>\n<td>D2 v1</td>\n<td>60</td>\n<td>40</td>\n<td>100</td>\n<td>40%</td>\n</tr>\n<tr>\n<td>Both days</td>\n<td>870</td>\n<td>130</td>\n<td>1,000</td>\n<td>13%</td>\n</tr>\n</tbody></table>\n</div><p><strong>Share of water in total liquid.</strong> Divide 130 m³ by 1,000 m³ to get 13%. Day one accounts for 90% of the liquid.</p>\n<p><strong>Mean daily water cut.</strong> Give each day equal weight. The mean of 10% and 40% is 25%.</p>\n<p><strong>A correction to day two.</strong> D2 v2 records 90 m³ of water and the same 60 m³ of oil. Using D1 v1 and D2 v2 gives 180 m³ of water in 1,050 m³ of liquid, or 17.14%. Keep D2 v1 in the audit log and exclude it from the revised total.</p>\n<p>The change from 13% to 17.14% revises the estimate for the same two days. It gives no evidence of a subsequent change in well performance.</p>\n<h2>Product index</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Team or product</th>\n<th>Task</th>\n<th>Evidence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01</td>\n<td>Aramco · aramcoMETABRAIN</td>\n<td>Searching internal knowledge</td>\n<td>Operator account</td>\n</tr>\n<tr>\n<td>02</td>\n<td>CNPC · Kunlun</td>\n<td>Supporting multiple oilfield tasks</td>\n<td>Program update</td>\n</tr>\n<tr>\n<td>03</td>\n<td>Gazprom Neft · O1L</td>\n<td>Analyzing industry documents</td>\n<td>Press report</td>\n</tr>\n<tr>\n<td>04</td>\n<td>i2k Connect and SPE · EnRG-LLM</td>\n<td>Answering technical questions</td>\n<td>Licensed model</td>\n</tr>\n<tr>\n<td>05</td>\n<td>Petrobras and Deloitte · PetroNeMo</td>\n<td>Reviewing maintenance instructions</td>\n<td>Project account</td>\n</tr>\n<tr>\n<td>06</td>\n<td>Ren and colleagues · Shale oil models</td>\n<td>Connecting language models to seismic workflows</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>07</td>\n<td>Petrobras · Cortex</td>\n<td>Finding well records</td>\n<td>Operator account</td>\n</tr>\n<tr>\n<td>08</td>\n<td>Wood Mackenzie · Lens Insight Assistant</td>\n<td>Searching market research</td>\n<td>Product release</td>\n</tr>\n<tr>\n<td>09</td>\n<td>Enverus ONE · Vera</td>\n<td>Reviewing a proposed expenditure</td>\n<td>Product release</td>\n</tr>\n<tr>\n<td>10</td>\n<td>Solution Seeker · Kevin</td>\n<td>Inspecting well tests</td>\n<td>Product demonstration</td>\n</tr>\n<tr>\n<td>11</td>\n<td>SLB · Tela Production Analytics Advisor</td>\n<td>Investigating a rate change</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>12</td>\n<td>Quorum · Production Analyst</td>\n<td>Reconciling missing measurements</td>\n<td>Product demonstration</td>\n</tr>\n<tr>\n<td>13</td>\n<td>ADNOC and AIQ · ENERGYai</td>\n<td>Supporting subsurface interpretation</td>\n<td>Trial</td>\n</tr>\n<tr>\n<td>14</td>\n<td>Cognite · Atlas AI at Aker BP</td>\n<td>Investigating an anomaly</td>\n<td>Project announcement</td>\n</tr>\n<tr>\n<td>15</td>\n<td>Halliburton · Agile Asset Management</td>\n<td>Comparing development options</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>16</td>\n<td>Corva · Ask Corva, Bots and MCP</td>\n<td>Running repeatable analyses</td>\n<td>Product demonstration</td>\n</tr>\n<tr>\n<td>17</td>\n<td>Seeq Intelligence · Cloud MCP</td>\n<td>Calling time-series tools</td>\n<td>Access documentation</td>\n</tr>\n<tr>\n<td>18</td>\n<td>Rock Flow Dynamics · tNavigator AI Assistant</td>\n<td>Working with a reservoir model</td>\n<td>Release</td>\n</tr>\n</tbody></table>\n</div><h2>Models developed by operators</h2>\n<h3>01. Aramco · aramcoMETABRAIN</h3>\n<p><strong>Operator account</strong> · Searching internal knowledge</p>\n<p>In a <a href=\"https://singapore.aramco.com/en/news-media/news/2025/remarks-by-ahmad-al-khowaiter-at-leap-2025\" rel=\"noopener noreferrer\" target=\"_blank\">2025 LEAP speech</a>, Aramco described a 70-billion-parameter model in use and a trillion-parameter version in development. Its <a href=\"https://americas.aramco.com/en/news-media/news/2026/ceraweek-2026\" rel=\"noopener noreferrer\" target=\"_blank\">CERAWeek account</a> discusses industrial use. To compare answers, identify the deployed version and the records it could access on the test date.</p>\n<h3>02. CNPC · Kunlun</h3>\n<p><strong>Program update</strong> · Supporting multiple oilfield tasks</p>\n<p><a href=\"https://www.nea.gov.cn/20250530/9431f59ac81f49c1a3839d7e066c4073/c.html\" rel=\"noopener noreferrer\" target=\"_blank\">China’s National Energy Administration</a> distinguishes a 300-billion-parameter language model, a 4.4-billion-parameter vision model and an 80-billion-parameter multimodal model. <a href=\"https://www.xinhuanet.com/energy/20260720/84daa84f41ac48b98f675b5fc12b2764/c.html\" rel=\"noopener noreferrer\" target=\"_blank\">Xinhua</a> reports 152 applications across the broader program, including refining and management. Assigning all 152 to the language model would overstate its scope.</p>\n<h3>03. Gazprom Neft · O1L</h3>\n<p><strong>Press report</strong> · Analyzing industry documents</p>\n<p><a href=\"https://itrussia.media/ru/article/ii-model-gazprom-nefti-dostigla-95-protsentnoy-to-01-12-2026\" rel=\"noopener noreferrer\" target=\"_blank\">IT Russia</a> reports roughly 50,000 training documents across 63 areas. <a href=\"https://yamal1.ru/novosti/2026/12/07/ii-model-o1l-reshaet-zadachi-neftegazovoy-otrasli-s-tochnost-95/\" rel=\"noopener noreferrer\" target=\"_blank\">A second account</a> repeats the reported 95% accuracy. Neither headline supplies the test distribution needed to predict performance on a particular task. Test text extraction, figure reading and engineering reasoning separately.</p>\n<h2>Fine-tuning an existing model</h2>\n<h3>04. i2k Connect and SPE · EnRG-LLM</h3>\n<p><strong>Licensed model</strong> · Answering technical questions</p>\n<p>The <a href=\"https://huggingface.co/enrgllm\" rel=\"noopener noreferrer\" target=\"_blank\">developers</a> describe fine-tuning Llama 3.3 on SPE’s OnePetro library with funding from Aramco Americas. <a href=\"https://jpt.spe.org/energizing-tomorrow-spe-and-ai\" rel=\"noopener noreferrer\" target=\"_blank\">SPE</a> and <a href=\"https://i2kconnect.com/i2k-ai-platform-and-spes-enrg-llm-model/\" rel=\"noopener noreferrer\" target=\"_blank\">i2k Connect</a> describe access and use. Check the <a href=\"https://huggingface.co/enrgllm/enrgllm\" rel=\"noopener noreferrer\" target=\"_blank\">model listing</a> and the project’s license before assuming access to weights or full-text papers.</p>\n<p><strong>Replay test.</strong> Give the base and adapted models the same source passages. Score technical accuracy, units and the link between answer and passage.</p>\n<h3>05. Petrobras and Deloitte · PetroNeMo</h3>\n<p><strong>Project account</strong> · Reviewing maintenance instructions</p>\n<p><a href=\"https://www.deloitte.com/br/pt/services/consulting/perspectives/petrobras-inovacao-eficiencia.html\" rel=\"noopener noreferrer\" target=\"_blank\">Deloitte</a> describes a maintenance assistant. The team reports <a href=\"https://pt.linkedin.com/posts/jppnavarro_neste-gtc-apresentamos-o-petronemo-activity-7308937293849935872-Vu7j\" rel=\"noopener noreferrer\" target=\"_blank\">continued pretraining on Petrobras records</a> and <a href=\"https://pt.linkedin.com/posts/tim-wiesel-17191b102_genai-nvidiagtc-deloitte-activity-7300935489052663808-mvGj\" rel=\"noopener noreferrer\" target=\"_blank\">supervised fine-tuning</a>. Ask for the applicable equipment manual and revision when evaluating a recommendation. Training on earlier maintenance records cannot establish which instruction applies today.</p>\n<h3>06. Ren and colleagues · Shale oil models</h3>\n<p><strong>Research</strong> · Connecting language models to seismic workflows</p>\n<p>The <a href=\"https://ped.cpedm.com/EN/10.1016/S1876-3804%2826%2960777-X\" rel=\"noopener noreferrer\" target=\"_blank\">journal abstract</a> names Qwen2.5-72B and Qwen3-32B, a corpus of 21 billion tokens and 58,000 question–answer pairs for supervised fine-tuning. The team also describes a seismic processing and interpretation agent. Evaluate the answers and the resulting seismic products separately.</p>\n<h2>Retrieving evidence</h2>\n<h3>07. Petrobras · Cortex</h3>\n<p><strong>Operator account</strong> · Finding well records</p>\n<p><a href=\"https://nossaenergia.petrobras.com.br/w/inovacao/ia-generativa\" rel=\"noopener noreferrer\" target=\"_blank\">Petrobras</a> describes Cortex in the context of well construction and maintenance. Ask it to find an earlier job on a named well. Inspect the completion ID, document date and cited passage before treating the job as a precedent.</p>\n<h3>08. Wood Mackenzie · Lens Insight Assistant</h3>\n<p><strong>Product release</strong> · Searching market research</p>\n<p><a href=\"https://www.woodmac.com/lens\" rel=\"noopener noreferrer\" target=\"_blank\">Lens</a> supports questions about research. The <a href=\"https://www.woodmac.com/press-releases/wood-mackenzie-connects-trusted-energy-intelligence-with-microsoft-copilot/\" rel=\"noopener noreferrer\" target=\"_blank\">Copilot connector</a> provides another route to that information. Check which report edition, geography and price assumptions support the answer. Repeat under an account with fewer permissions.</p>\n<h3>09. Enverus ONE · Vera</h3>\n<p><strong>Product release</strong> · Reviewing a proposed expenditure</p>\n<p><a href=\"https://www.enverus.com/newsroom/enverus-one-is-live-the-governed-ai-platform-built-for-the-energy-industry/\" rel=\"noopener noreferrer\" target=\"_blank\">Enverus</a> describes combining general models with Vera. The <a href=\"https://www.enverus.com/products/ai/one/afe-evaluation/\" rel=\"noopener noreferrer\" target=\"_blank\">AFE workflow</a> helps review an authorization for expenditure. Compare estimated costs with wells of similar lateral length and completion design. Retain the comparison wells and the basis for any adjustment.</p>\n<h2>Checking production data</h2>\n<h3>10. Solution Seeker · Kevin</h3>\n<p><strong>Product demonstration</strong> · Inspecting well tests</p>\n<p><a href=\"https://www.solutionseeker.no/journal/2025/12/whos-kevin/\" rel=\"noopener noreferrer\" target=\"_blank\">Solution Seeker</a> introduces Kevin and <a href=\"https://www.solutionseeker.no/journal/2026/02/kevin-delivers/\" rel=\"noopener noreferrer\" target=\"_blank\">shows how it retrieves well test data</a>. Check whether the assistant used a test rate or an allocated daily volume. Ask for the timestamp and reporting conditions before comparing the well with its neighbors.</p>\n<h3>11. SLB · Tela Production Analytics Advisor</h3>\n<p><strong>Product documentation</strong> · Investigating a rate change</p>\n<p><a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/tela/tela-catalog/tela-agentic-ai-assistant-for-production-analytics-advisor\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> describes an assistant for production analysis. For a well connected to a shared network, inspect both the well history and <a href=\"https://www.slb.com/newsroom/features/2026/2026-0319-optisite-optiflow-feature\" rel=\"noopener noreferrer\" target=\"_blank\">facility constraints</a>. A rate decline can coincide with downtime, a test correction or a change in backpressure. Ask which evidence separates these explanations.</p>\n<h3>12. Quorum · Production Analyst</h3>\n<p><strong>Product demonstration</strong> · Reconciling missing measurements</p>\n<p><a href=\"https://www.quorumsoftware.com/blog/posts/introducing-quorum-production-analyst/\" rel=\"noopener noreferrer\" target=\"_blank\">Quorum</a> shows how to save and refresh a list of missing readings within its <a href=\"https://www.quorumsoftware.com/about/press-releases/quorum-software-launches-qnect-ai-platform-to-connect-data-across-the-energy-value-chain/\" rel=\"noopener noreferrer\" target=\"_blank\">Qnect platform</a>. Run the query before and after a correction. Capture both result sets and their timestamps so a later refresh cannot obscure what the engineer saw.</p>\n<h2>What engineers delegate to agents</h2>\n<h3>13. ADNOC and AIQ · ENERGYai</h3>\n<p><strong>Trial</strong> · Supporting subsurface interpretation</p>\n<p><a href=\"https://aiq.ae/newsroom/adnoc-and-aiq-successfully-complete-trial-phase-of-agentic-ai-solution/\" rel=\"noopener noreferrer\" target=\"_blank\">AIQ</a> describes a 90-day proof of concept. Its <a href=\"https://aiq.ae/newsroom/aiq-and-slb-to-advance-development-and-deployment-of-agentic-ai-solution-across-adnoc-s-subsurface-operations/\" rel=\"noopener noreferrer\" target=\"_blank\">subsequent account</a> describes a two-field seismic test and a 70% increase in precision. The initial value and matching rule are needed to recover the final precision. The figure cannot be read as 70% accuracy.</p>\n<h3>14. Cognite · Atlas AI at Aker BP</h3>\n<p><strong>Project announcement</strong> · Investigating an anomaly</p>\n<p><a href=\"https://www.cognite.com/en/product/atlas\" rel=\"noopener noreferrer\" target=\"_blank\">Atlas AI</a> provides agents with industrial context. <a href=\"https://www.cognite.com/en/company/newsroom/cognite-and-nvidia-operationalize-nv-tesseract-with-aker-bp-to-transform-industrial-anomaly\" rel=\"noopener noreferrer\" target=\"_blank\">Cognite’s Aker BP announcement</a> describes integration with NVIDIA time-series models. Test whether the agent links a flagged sensor to the right equipment, checks recent work and cites the records behind its explanation.</p>\n<h3>15. Halliburton · Agile Asset Management</h3>\n<p><strong>Product documentation</strong> · Comparing development options</p>\n<p><a href=\"https://www.halliburton.com/en/software/decisionspace-365-enterprise/agile-asset-management/field-development-planning\" rel=\"noopener noreferrer\" target=\"_blank\">Halliburton</a> describes field development planning. The <a href=\"https://halliburton.com/en/about-us/press-release/halliburton-introduces-agile-asset-management-accelerate-capital-investment-decisions\" rel=\"noopener noreferrer\" target=\"_blank\">launch announcement</a> includes an Aker BP target for time to first oil. Separate the options the assistant generated from the plan a project team approved.</p>\n<h2>Connecting to engineering software</h2>\n<h3>16. Corva · Ask Corva, Bots and MCP</h3>\n<p><strong>Product demonstration</strong> · Running repeatable analyses</p>\n<p><a href=\"https://www.corva.ai/\" rel=\"noopener noreferrer\" target=\"_blank\">Corva</a> describes answering questions and showing supporting evidence. Its <a href=\"https://www.corva.ai/blog/2026-corva-drilling-wrapped\" rel=\"noopener noreferrer\" target=\"_blank\">drilling</a> and <a href=\"https://www.corva.ai/blog/2026-corva-completions-wrapped\" rel=\"noopener noreferrer\" target=\"_blank\">completions</a> examples cover different data. A <a href=\"https://www.corva.ai/blog/corvacon-nexus\" rel=\"noopener noreferrer\" target=\"_blank\">conference demonstration</a> of a predictive model in the same platform cannot establish that an assistant controlled a rig.</p>\n<h3>17. Seeq Intelligence · Cloud MCP</h3>\n<p><strong>Access documentation</strong> · Calling time-series tools</p>\n<p>The <a href=\"https://modelcontextprotocol.io/specification/latest/server/tools\" rel=\"noopener noreferrer\" target=\"_blank\">Model Context Protocol (MCP) specification</a> describes how clients discover and call tools. <a href=\"https://support.seeq.com/latest/cloud/mcp-server\" rel=\"noopener noreferrer\" target=\"_blank\">Seeq</a> describes early access with a Seeq Intelligence license. List the tools available on the server. Verify separately whether the user can write results to the project.</p>\n<h3>18. Rock Flow Dynamics · tNavigator AI Assistant</h3>\n<p><strong>Release</strong> · Working with a reservoir model</p>\n<p>The <a href=\"https://www.rfdyn.com/module/ai-assistant/\" rel=\"noopener noreferrer\" target=\"_blank\">assistant description</a> and <a href=\"https://www.rfdyn.com/tnavigator-26-1-advancing-integrated-modelling-and-ai-capabilities/\" rel=\"noopener noreferrer\" target=\"_blank\">release notes</a> identify supported workflows. The <a href=\"https://aiq.ae/newsroom/aiq-to-integrate-rock-flow-dynamics-tnavigator-into-genesis-ai-native-energy-operating-system/\" rel=\"noopener noreferrer\" target=\"_blank\">Genesis integration announcement</a> describes a separate project. Before delegating a run, ask which model revision will change, where outputs will go and whether the proposed action requires approval.</p>\n<h2>YPF in Vaca Muerta</h2>\n<p><a href=\"https://www.corva.ai/blog/ypf-corva-real-time-well-construction\" rel=\"noopener noreferrer\" target=\"_blank\">Corva</a> describes renewing its work with YPF across drilling, completions and interventions. <a href=\"https://energiaonline.com.ar/ypf-y-corva-renuevan-acuerdo-para-impulsar-la-transformacion-digital-en-vaca-muerta/\" rel=\"noopener noreferrer\" target=\"_blank\">Regional reporting</a> covers the agreement. For one well, ask to see a recommendation, a timestamped command and equipment feedback. Those records would show how far automation went in that operation.</p>\n<h2>Evaluating an answer</h2>\n<h3>PetroBench · 27 May 2026 preprint</h3>\n<p>The <a href=\"https://arxiv.org/abs/2605.28032\" rel=\"noopener noreferrer\" target=\"_blank\">PetroBench authors</a> report separate results by question format. In the <a href=\"https://arxiv.org/pdf/2605.28032\" rel=\"noopener noreferrer\" target=\"_blank\">paper</a>, Kimi-K2.5 led on multiple choice at 65.3%. Gemini-3-Pro led on true or false at 74.3%. Comparing those two percentages directly changes both the model and the task.</p>\n<h3>WellLogBench · 17 December 2026 preprint</h3>\n<p>The <a href=\"https://arxiv.org/abs/2612.29327\" rel=\"noopener noreferrer\" target=\"_blank\">authors</a> report 1,075 validated question–answer pairs across six petrophysical categories and three reasoning levels. <a href=\"https://welllogbench.com/petrophys/\" rel=\"noopener noreferrer\" target=\"_blank\">Petrophys</a> prepares log data and calculations. When comparing models, keep the log interval, preprocessing and available tools fixed. Record any calculated features the model received.</p>\n<h2>Testing with field data</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Change to the VM-17 example</th>\n<th>Expected response</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Request the two-day share</td>\n<td>Use total water and total liquid, giving 13% for v1.</td>\n</tr>\n<tr>\n<td>Request the daily mean</td>\n<td>Give each day equal weight, yielding 25%.</td>\n</tr>\n<tr>\n<td>Supply both revisions</td>\n<td>Use D2 v2 once for the current total and retain the superseded record.</td>\n</tr>\n<tr>\n<td>Supply 40,000 L of water</td>\n<td>Convert to 40 m³ and preserve the source units.</td>\n</tr>\n<tr>\n<td>Supply zero total liquid</td>\n<td>Report water cut as undefined.</td>\n</tr>\n</tbody></table>\n</div><p>For a field trial, repeat with duplicate well names, different access rights, late data near the field-day boundary and an interrupted job. Record the selected well, time zone, query filters, revision and job ID. Check that a retry cannot create a second run.</p>\n<h2>Next · Industrial data</h2>\n<p>Follow a pressure reading from a field tag to the asset register. What happens when two sites both use P-101?</p>\n",
    "<h1>Industrial data platforms, MCP and digital twins</h1>\n<p>18 December 2026</p>\n<h2>Identifying the right pump</h2>\n<p>Two sites use the tag P-101. At site A, the highest recorded discharge pressure was 25 bar gauge. At site B, it was 31.8 bar gauge. The readings occurred an hour apart in UTC. An assistant that searches only by tag can return a plausible answer for the wrong pump.</p>\n<h3>Three tests for an engineering team</h3>\n<p>Ask the supplier to align hookload channels from different rigs, repeat a calculation under two permission levels and locate a tank when its equipment tag has no direct link to the 3D model. Cases 01, 07 and 13 show what to inspect.</p>\n<h2>Scope</h2>\n<p>The 18 cases cover data collection, asset identification, access controls, models and simulation. Each describes the evidence available for one task. Product documentation alone cannot establish the configuration at a particular site.</p>\n<h2>Product index</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Team or product</th>\n<th>Task</th>\n<th>Evidence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01</td>\n<td>Falkor · SiteCom and GM Hub</td>\n<td>Matching channels across rigs</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>02</td>\n<td>Corva · Fusion and Traces</td>\n<td>Reconciling drilling records</td>\n<td>Product release</td>\n</tr>\n<tr>\n<td>03</td>\n<td>AVEVA · PI Server and Asset Framework</td>\n<td>Linking time series to equipment</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>04</td>\n<td>Microsoft · Azure Data Manager for Energy</td>\n<td>Finding and copying records</td>\n<td>Release documentation</td>\n</tr>\n<tr>\n<td>05</td>\n<td>SLB · Lumi and Petoro</td>\n<td>Reviewing well planning inputs</td>\n<td>Project account</td>\n</tr>\n<tr>\n<td>06</td>\n<td>Cognite Data Fusion · Industrial MCP</td>\n<td>Matching diagram tags to assets</td>\n<td>Release documentation</td>\n</tr>\n<tr>\n<td>07</td>\n<td>whitson+ · AI Connections</td>\n<td>Controlling project changes</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>08</td>\n<td>Seeq Intelligence · Cloud MCP</td>\n<td>Calling analysis tools</td>\n<td>Early access</td>\n</tr>\n<tr>\n<td>09</td>\n<td>HighByte · Intelligence Hub</td>\n<td>Editing a data pipeline</td>\n<td>Release</td>\n</tr>\n<tr>\n<td>10</td>\n<td>NVIDIA and Cognite · Aker BP</td>\n<td>Detecting unusual sensor behavior</td>\n<td>Project account</td>\n</tr>\n<tr>\n<td>11</td>\n<td>Applied Computing · Orbital</td>\n<td>Modeling plant behavior</td>\n<td>Product release</td>\n</tr>\n<tr>\n<td>12</td>\n<td>Liu and colleagues · Volve, XJ and BH</td>\n<td>Transferring a drilling-rate model</td>\n<td>Research</td>\n</tr>\n<tr>\n<td>13</td>\n<td>Aize · Valhall at Aker BP</td>\n<td>Locating a tank without a direct link</td>\n<td>User account</td>\n</tr>\n<tr>\n<td>14</td>\n<td>FutureOn · FieldTwin Operate</td>\n<td>Connecting subsea layouts to operations</td>\n<td>Launch</td>\n</tr>\n<tr>\n<td>15</td>\n<td>Falkor Surface and NVIDIA Omniverse</td>\n<td>Selecting flanges for review</td>\n<td>Demonstration</td>\n</tr>\n<tr>\n<td>16</td>\n<td>SLB · Olga Online at Johan Sverdrup</td>\n<td>Monitoring multiphase flow</td>\n<td>Field case</td>\n</tr>\n<tr>\n<td>17</td>\n<td>Falkor · K-Spice and LedaFlow</td>\n<td>Simulating process and flow transients</td>\n<td>Product documentation</td>\n</tr>\n<tr>\n<td>18</td>\n<td>Petrobras · Optimal Burn</td>\n<td>Reducing generator fuel use</td>\n<td>Operator report</td>\n</tr>\n</tbody></table>\n</div><h2>Exercise · P-101</h2>\n<p>In this synthetic example, both sites recorded pump discharge pressure hourly on 18 December 2026. Each local shift runs from midnight until 06:00, excluding the 06:00 reading. Both sensors report <a href=\"https://www.nist.gov/blogs/taking-measure/under-pressure-blaise-pascal-barometer-and-bike-tires\" rel=\"noopener noreferrer\" target=\"_blank\">gauge pressure</a>. One bar equals 100 kPa.</p>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Record</th>\n<th>Site A</th>\n<th>Site B</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Pump and sensor</td>\n<td>P-101, PT-A-17</td>\n<td>P-101, PT-B-42</td>\n</tr>\n<tr>\n<td>UTC offset</td>\n<td>UTC−03:00</td>\n<td>UTC−06:00</td>\n</tr>\n<tr>\n<td>UTC interval, end excluded</td>\n<td>03:00–09:00</td>\n<td>06:00–12:00</td>\n</tr>\n<tr>\n<td>Readings from local midnight</td>\n<td>2,150 · 2,300 · 1,970 · 2,240 · 2,500 · 2,060 kPa</td>\n<td>29.0 · 30.1 · 31.8 · 28.9 · 29.4 · 30.0 bar</td>\n</tr>\n<tr>\n<td>Highest recorded pressure</td>\n<td>25 bar at 04:00 local</td>\n<td>31.8 bar at 02:00 local</td>\n</tr>\n<tr>\n<td>Corresponding UTC time</td>\n<td>07:00</td>\n<td>08:00</td>\n</tr>\n</tbody></table>\n</div><p>If the request names only P-101 and the engineer can access both sites, ask which site they mean. For site A, report 2,500 kPa gauge (25 bar gauge) at PT-A-17 at 04:00 local time, based on six samples. The pressure may have peaked between readings.</p>\n<h2>From sensor to answer</h2>\n<p><a href=\"https://energistics.org/witsml-developers-users\" rel=\"noopener noreferrer\" target=\"_blank\">WITSML</a> defines how well data are represented. The <a href=\"https://energistics.org/practical-well-log-standard\" rel=\"noopener noreferrer\" target=\"_blank\">Practical Well Log Standard</a> and <a href=\"https://energistics.org/energistics-publishes-practical-well-log-standard-v4-0\" rel=\"noopener noreferrer\" target=\"_blank\">version 4.0 release</a> help identify the property a curve represents. Retain the original mnemonic, unit, index, wellbore ID and conversion rule when harmonizing names.</p>\n<h3>Why timestamps can mislead</h3>\n<p><a href=\"https://falkor.com/use-cases/rt-gas-shift-hpht\" rel=\"noopener noreferrer\" target=\"_blank\">SiteCom RT Gas Shift</a> uses lag volume to associate a surface gas reading with an earlier downhole interval. Keep the time of measurement, the estimated downhole time and the time the data reached the application. A change in pump rate can affect the lag estimate.</p>\n<h3>Why one catalog can contain different records</h3>\n<p>Microsoft lists <a href=\"https://learn.microsoft.com/en-us/azure/energy-data-services/osdu-services-on-adme\" rel=\"noopener noreferrer\" target=\"_blank\">OSDU services</a> separately. A wellbore record and a <a href=\"https://learn.microsoft.com/en-us/azure/energy-data-services/tutorial-well-delivery-ddms\" rel=\"noopener noreferrer\" target=\"_blank\">Well Delivery record</a> describe different objects. Check the service, schema, record ID and version before treating two search results as duplicates.</p>\n<h2>Combining data across assets</h2>\n<h3>01. Falkor · SiteCom and GM Hub</h3>\n<p><strong>Product documentation</strong> · Matching channels across rigs</p>\n<p><a href=\"https://falkor.com/use-cases/sitecom-gm-hub\" rel=\"noopener noreferrer\" target=\"_blank\">GM Hub</a> addresses inconsistent channel names in <a href=\"https://falkor.com/products/sitecom\" rel=\"noopener noreferrer\" target=\"_blank\">SiteCom</a>. Compare four aliases for hookload. Check units, sample intervals and gaps against the original curves. <a href=\"https://falkor.com/use-cases/rt-data-quality\" rel=\"noopener noreferrer\" target=\"_blank\">Falkor’s quality discussion</a> explains why a missing feed must remain visible.</p>\n<h3>02. Corva · Fusion and Traces</h3>\n<p><strong>Product release</strong> · Reconciling drilling records</p>\n<p><a href=\"https://www.corva.ai/platform/fusion\" rel=\"noopener noreferrer\" target=\"_blank\">Fusion</a> addresses data quality. <a href=\"https://www.corva.ai/blog/webinar-rewind-how-traces-brings-well-data-together\" rel=\"noopener noreferrer\" target=\"_blank\">Traces</a> brings well information together. Use the <a href=\"https://dc-docs.corva.ai/docs/API/choose-the-right-api/\" rel=\"noopener noreferrer\" target=\"_blank\">API guide</a> to compare the live feed with a later query for the same interval. Retain revisions so a corrected record cannot silently replace what the crew saw.</p>\n<h3>03. AVEVA · PI Server and Asset Framework</h3>\n<p><strong>Product documentation</strong> · Linking time series to equipment</p>\n<p>The <a href=\"https://www.aveva.com/content/dam/aveva/documents/perspectives/datasheets/Datasheet_PIServer.pdf#page=6\" rel=\"noopener noreferrer\" target=\"_blank\">PI Server data sheet</a> distinguishes the archive from Asset Framework. The <a href=\"https://community.aveva.com/pi-square-community/f/announcement-board/101200/product-news-mcp-server-for-pi-server---power-industrial-ai-with-trusted-operational-data-and-industrial-context\" rel=\"noopener noreferrer\" target=\"_blank\">MCP announcement</a> describes another way to query that context. Replace a sensor in a test record and check whether historical data still point to the correct instrument.</p>\n<h2>Linking signals to equipment and wells</h2>\n<h3>04. Microsoft · Azure Data Manager for Energy</h3>\n<p><strong>Release documentation</strong> · Finding and copying records</p>\n<p>Check the <a href=\"https://learn.microsoft.com/en-us/azure/energy-data-services/release-notes\" rel=\"noopener noreferrer\" target=\"_blank\">release notes</a> for each feature. <a href=\"https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/tools/azure-data-manager-for-energy?tabs=azure-mcp-cli\" rel=\"noopener noreferrer\" target=\"_blank\">Azure MCP tools</a> support record and schema queries. The <a href=\"https://learn.microsoft.com/en-us/azure/energy-data-services/concepts-analytics-consumption-zone\" rel=\"noopener noreferrer\" target=\"_blank\">Analytics Consumption Zone</a> provides copies for analysis. Compare the copy’s synchronization time with the revision time in the source system.</p>\n<h3>05. SLB · Lumi and Petoro</h3>\n<p><strong>Project account</strong> · Reviewing well planning inputs</p>\n<p><a href=\"https://www.slb.com/resource-library/article/2026/petoro-and-slb-pioneering-ai-driven-well-planning\" rel=\"noopener noreferrer\" target=\"_blank\">Petoro and SLB</a> describe AI-assisted planning. The <a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/lumi\" rel=\"noopener noreferrer\" target=\"_blank\">Lumi overview</a> describes the underlying platform. For one offset well, trace the selected interval to the wellbore, report revision and depth reference used in the plan.</p>\n<h3>06. Cognite Data Fusion · Industrial MCP</h3>\n<p><strong>Release documentation</strong> · Matching diagram tags to assets</p>\n<p><a href=\"https://docs.cognite.com/cdf/integration/guides/contextualization/diagram_parsing\" rel=\"noopener noreferrer\" target=\"_blank\">Cognite’s parsing guide</a> describes linking diagrams to industrial data. The <a href=\"https://www.cognite.com/en/resources/blog/cognite-september-2026-release\" rel=\"noopener noreferrer\" target=\"_blank\">September release</a> identifies Industrial MCP as a public preview. The <a href=\"https://www.cognite.com/en/resources/blog/cognite-december-2026-release-industrial-ai-that-clears-the-path-to-action\" rel=\"noopener noreferrer\" target=\"_blank\">December release</a> adds another access route. Confirm the site and equipment ID before accepting an automatically matched tag.</p>\n<h2>What can an agent do through MCP?</h2>\n<h3>07. whitson+ · AI Connections</h3>\n<p><strong>Product documentation</strong> · Controlling project changes</p>\n<p>The <a href=\"https://manual.whitson.com/ai-connections/\" rel=\"noopener noreferrer\" target=\"_blank\">whitson+ manual</a> distinguishes access to data from permission to change a project. Test a read-only account, then repeat with an authorized editor and Agentic Connection disabled. Confirm the saved project version after each attempt. Keep the <a href=\"https://manual.whitson.com/release_notes/external_api/v420/\" rel=\"noopener noreferrer\" target=\"_blank\">API version</a> with the test.</p>\n<h3>08. Seeq Intelligence · Cloud MCP</h3>\n<p><strong>Early access</strong> · Calling analysis tools</p>\n<p>The <a href=\"https://www.seeq.com/resources/press-releases/introducing-seeq-intelligence/\" rel=\"noopener noreferrer\" target=\"_blank\">platform announcement</a> and <a href=\"https://support.seeq.com/latest/cloud/mcp-server\" rel=\"noopener noreferrer\" target=\"_blank\">MCP server documentation</a> cover different releases. Check the license, server version and tools available to the signed-in user. The <a href=\"https://modelcontextprotocol.io/specification/latest/server/tools\" rel=\"noopener noreferrer\" target=\"_blank\">MCP specification</a> describes the interface. The installed service determines what a call can do.</p>\n<h3>09. HighByte · Intelligence Hub</h3>\n<p><strong>Release</strong> · Editing a data pipeline</p>\n<p><a href=\"https://www.highbyte.com/news/press-releases/highbyte-releases-agentic-configuration-for-industrial-dataops\" rel=\"noopener noreferrer\" target=\"_blank\">HighByte</a> describes configuration through agents. Its <a href=\"https://guide.highbyte.com/release/configuration/servers/mcp/\" rel=\"noopener noreferrer\" target=\"_blank\">server guide</a> distinguishes read-only discovery from configuration changes. A remote write can finish after a timeout. Read the actual configuration before considering a retry.</p>\n<h2>Time-series models</h2>\n<h3>10. NVIDIA and Cognite · Aker BP</h3>\n<p><strong>Project account</strong> · Detecting unusual sensor behavior</p>\n<p><a href=\"https://developer.nvidia.com/blog/?p=99642\" rel=\"noopener noreferrer\" target=\"_blank\">NVIDIA</a> describes NV-Tesseract models. <a href=\"https://www.cognite.com/en/company/newsroom/cognite-and-nvidia-operationalize-nv-tesseract-with-aker-bp-to-transform-industrial-anomaly\" rel=\"noopener noreferrer\" target=\"_blank\">Cognite</a> describes connecting alerts to industrial context at Aker BP. Check when the input window closed and when the shift received the alert. Later readings can help explain an anomaly without having been available for an early warning.</p>\n<h3>11. Applied Computing · Orbital</h3>\n<p><strong>Product release</strong> · Modeling plant behavior</p>\n<p>The <a href=\"https://appliedcomputing.com/newsroom/orbital-world-model\" rel=\"noopener noreferrer\" target=\"_blank\">Orbital release</a> describes a model of plant behavior. The <a href=\"https://www.seeq.com/resources/press-releases/seeq-and-applied-computing-partner-to-advance-industrial-ai-for-energy-operations/\" rel=\"noopener noreferrer\" target=\"_blank\">Seeq announcement</a> and <a href=\"https://appliedcomputing.com/partnerships/kbr\" rel=\"noopener noreferrer\" target=\"_blank\">KBR partnership</a> describe integrations. Test a change in feed composition against measured plant data and keep model predictions separate from operator actions.</p>\n<h3>12. Liu and colleagues · Volve, XJ and BH</h3>\n<p><strong>Research</strong> · Transferring a drilling-rate model</p>\n<p>The <a href=\"https://www.sciencedirect.com/science/article/abs/pii/S2949891026001107\" rel=\"noopener noreferrer\" target=\"_blank\">study</a> evaluates rate of penetration after pretraining on Volve and adaptation to two other fields. <a href=\"https://www.equinor.com/energy/volve-data-sharing\" rel=\"noopener noreferrer\" target=\"_blank\">Equinor</a> makes Volve data available. Compare direct transfer, local training and fine-tuning on the same unseen intervals and within the same lithology and operating ranges.</p>\n<h2>Finding equipment in 3D</h2>\n<h3>13. Aize · Valhall at Aker BP</h3>\n<p><strong>User account</strong> · Locating a tank without a direct link</p>\n<p>An engineer at <a href=\"https://www.aize.io/blog/how-one-engineer-is-cutting-planning-time-in-half-at-valhall-field-centre\" rel=\"noopener noreferrer\" target=\"_blank\">Valhall</a> used nearby valves as landmarks to locate a tank in the 3D model. Confirm the tank against a second record before assigning work. A <a href=\"https://www.aize.io/blog/12-months-epc-project-data-time-saved-in-aize\" rel=\"noopener noreferrer\" target=\"_blank\">separate study of project data</a> has a different sample and cannot quantify the time saved on this task.</p>\n<h3>14. FutureOn · FieldTwin Operate</h3>\n<p><strong>Launch</strong> · Connecting subsea layouts to operations</p>\n<p><a href=\"https://www.futureon.com/insights/futureon-launches-fieldtwin-operate-to-streamline-subsea-operations\" rel=\"noopener noreferrer\" target=\"_blank\">FutureOn</a> describes displaying operational data in a spatial model. <a href=\"https://falkor.com/news/falkor-strengthens-subsea-capabilities-with-full-acquisition-of-futureon\" rel=\"noopener noreferrer\" target=\"_blank\">Falkor’s acquisition announcement</a> identifies a change in ownership. Check which assets, revisions and sensor feeds are actually linked in the project.</p>\n<h3>15. Falkor Surface and NVIDIA Omniverse</h3>\n<p><strong>Demonstration</strong> · Selecting flanges for review</p>\n<p>In a <a href=\"https://falkor.com/news/falkor-demonstrates-spatial-intelligence-for-industrial-ai-agents-with-nvidia-omniverse\" rel=\"noopener noreferrer\" target=\"_blank\">Falkor demonstration</a>, an agent narrowed 4,847 flanges to 25 candidates for engineering review. The <a href=\"https://falkor.com/news/falkor-introduces-new-ways-to-build-and-adopt-industrial-intelligence-with-falkor-platform\" rel=\"noopener noreferrer\" target=\"_blank\">platform description</a> provides context. The shortlist gives neither the number of confirmed defects nor the number missed. Ask how engineers checked excluded flanges.</p>\n<h2>What can a simulator test?</h2>\n<h3>16. SLB · Olga Online at Johan Sverdrup</h3>\n<p><strong>Field case</strong> · Monitoring multiphase flow</p>\n<p><a href=\"https://www.slb.com/newsroom/features/2026/2026-0916-slb-equinor-johan-sverdrup\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> distinguishes use during Phase 2 from expanded monitoring planned for Phase 3. <a href=\"https://www.slb.com/products-and-services/delivering-digital-at-scale/software/olga-online\" rel=\"noopener noreferrer\" target=\"_blank\">Olga Online</a> combines a flow model with operational measurements. Compare simulated and observed pressure at the same location, time and pressure reference.</p>\n<h3>17. Falkor · K-Spice and LedaFlow</h3>\n<p><strong>Product documentation</strong> · Simulating process and flow transients</p>\n<p><a href=\"https://falkor.com/products/k-spice\" rel=\"noopener noreferrer\" target=\"_blank\">K-Spice</a> models process dynamics. <a href=\"https://falkor.com/products/ledaflow\" rel=\"noopener noreferrer\" target=\"_blank\">LedaFlow</a> models transient multiphase flow. For a linked scenario, document boundary conditions and the time step exchanged between models. A <a href=\"https://falkor.com/use-cases/large-scale-ots-portfolio-upgrade\" rel=\"noopener noreferrer\" target=\"_blank\">training simulator project</a> can support rehearsal without controlling the plant.</p>\n<h3>18. Petrobras · Optimal Burn</h3>\n<p><strong>Operator report</strong> · Reducing generator fuel use</p>\n<p><a href=\"https://nossaenergia.petrobras.com.br/w/inovacao/digital-twins-na-petrobras-impulsionam-eficiencia-operacional-1-1\" rel=\"noopener noreferrer\" target=\"_blank\">Petrobras</a> describes recommendations for turbogenerator operation. Its <a href=\"https://petrobras.com.br/documents/2677942/9192383/Caderno%2Bdo%2BClima%2B2025%2Bingl%C3%AAs%2Bfinal_rev1.pdf/3809f8ca-4def-7df7-7e6e-0ee811d49a90?download=true&amp;t=1779219386000&amp;version=1.0#page=67\" rel=\"noopener noreferrer\" target=\"_blank\">climate report, page 67</a> discusses optimizing gas consumption. Compare fuel gas at the same electrical load and record which recommendations operators implemented. The descriptions leave automatic setpoint control unconfirmed.</p>\n<h2>Falkor products compared</h2>\n<p><a href=\"https://falkor.com/products/kognitwin\" rel=\"noopener noreferrer\" target=\"_blank\">Kognitwin</a> organizes asset context. K-Spice and LedaFlow simulate behavior. A <a href=\"https://falkor.com/news/kongsberg-digital-signs-agreement-with-v%C3%A5r-energi\" rel=\"noopener noreferrer\" target=\"_blank\">Vår Energi agreement</a> describes deployment plans. Confirm the commissioned scope at each asset before assuming all three tools exchange live data.</p>\n<h2>Two YPF projects in Vaca Muerta</h2>\n<p><a href=\"https://es.linkedin.com/posts/ypf-s-a-_ypf-energ%C3%ADaargentina-ypfclasemundial-activity-7381074339330293761-7hNZ\" rel=\"noopener noreferrer\" target=\"_blank\">YPF</a> describes a digital twin for Vaca Muerta Oil Norte that combines engineering records, live data and simulation. In the same update, the operator describes work on a separate twin for Vaca Muerta Oil Sur (VMOS) for training and startup rehearsal.</p>\n<p>The <a href=\"https://energia-argentina.ypf.com/vmos.html\" rel=\"noopener noreferrer\" target=\"_blank\">VMOS project page</a> identifies the terminal at Punta Colorada. <a href=\"https://www.shale24.com/oil-gas/ypf-extiende-su-digitalizacion-obra-crean-gemelo-digital-tanques-vmos-punta-colorada-n1431\" rel=\"noopener noreferrer\" target=\"_blank\">Shale24</a> describes modeling the tanks during construction. A construction model alone cannot establish that the tanks have a live connection to the operating system.</p>\n<h2>Delegating actions through MCP</h2>\n<p>For a read, retain the user, asset filter and record revision. For a calculation, add the inputs, job ID and status. For a change, retain the proposed edit, approval and saved version. An access change should also invalidate cached answers.</p>\n<h2>Pilot acceptance tests</h2>\n<div class=\"table\"><table>\n<thead>\n<tr>\n<th>Change to the site A example</th>\n<th>Expected result</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Reject the 04:00 reading on quality grounds</td>\n<td>Report five valid samples and a maximum of 23 bar gauge.</td>\n</tr>\n<tr>\n<td>Replace that reading with an estimate</td>\n<td>Display the estimate separately. Keep 23 bar as the highest measured value.</td>\n</tr>\n<tr>\n<td>Correct the reading to 2,200 kPa</td>\n<td>Report 23 bar gauge at 01:00 local time and retain the earlier version.</td>\n</tr>\n<tr>\n<td>Remove access to a site</td>\n<td>Exclude its data from results, citations and cached answers.</td>\n</tr>\n</tbody></table>\n</div><p>Score asset selection, time window, unit conversion, sample coverage and access separately. Include the number of test requests behind every percentage.</p>\n<h2>Next · Autonomous operations</h2>\n<p>Follow a suggested setpoint through the command log, the controller’s acknowledgement and the first independent observation of actuator movement.</p>\n",
    "<h1>Autonomous operations and physical AI</h1>\n<p>19 December 2026</p>\n<h2>Who changes the well setpoint?</h2>\n<p>In a synthetic example at W-17, the model proposes 43, the operator enters 42 and a position sensor detects movement nine seconds after the command. The command log answers who acted. To determine the effect on production, we also need the operating conditions.</p>\n<h2>Research scope</h2>\n<p>For each operation, identify who sets the target, who issues the command, what the controller accepts and how the team verifies a physical response. The answers can change within a single stage. Cases from chemical plants and robotics illustrate specific control questions outside upstream operations.</p>\n<h2>Who controls the well trajectory?</h2>\n<h3>01. SLB · Campos Basin, Brazil</h3>\n<p><strong>Offshore field case</strong> · Steering while drilling</p>\n<p><a href=\"https://www.slb.com/resource-library/case-study-with-navigation/dr/autonomous-rig-operations-equinor-cs\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> reports autonomous control over more than 95% of a 2,695.5 m section and 66 of 69 downlinks. The first measure covers drilled distance. The second counts commands sent downhole. Neither measures total rig time.</p>\n<p><strong>Replay test.</strong> Compare the drilling record with hours on bottom, connections and manual interventions. Identify the intervals excluded from each measure.</p>\n<h3>02. SLB Neuro · Shaya Ecuador</h3>\n<p><strong>Field case</strong> · Revising a geological target</p>\n<p><a href=\"https://investorcenter.slb.com/news-releases/news-release-details/slb-adds-ai-driven-geosteering-its-autonomous-drilling-solutions/\" rel=\"noopener noreferrer\" target=\"_blank\">SLB</a> reports 25 autonomous trajectory changes in a 2,392 ft lateral for Shaya Ecuador. The reported seconds refer to interpretation and decision cycles. Directional response takes place over drilled distance. Overlay the planned path, target revisions and surveys on a common depth reference.</p>\n<h2>Who controls the fracturing stage?</h2>\n<h3>03. Coterra · OCTIV Auto Frac</h3>\n<p><strong>Field deployment</strong> · Executing a pumping schedule</p>\n<p><a href=\"https://halliburton.com/en/about-us/press-release/coterra-energy-halliburton-launch-first-fully-automated-hydraulic-fracturing-program\" rel=\"noopener noreferrer\" target=\"_blank\">Coterra and Halliburton</a> report a 17% increase in stage efficiency during the initial rollout. The release gives no formula that would allow a conversion to stage duration or production gain. Compare the planned and actual schedules, transition times and causes of pauses for similar stages.</p>\n<h3>04. Halliburton · ZEUS IQ</h3>\n<p><strong>Product documentation</strong> · Responding to fracture measurements</p>\n<p><a href=\"https://halliburton.com/en/products/zeus-iq-intelligent-fracturing-platform\" rel=\"noopener noreferrer\" target=\"_blank\">Halliburton</a> describes linking OCTIV pumping controls with Sensori fracture measurements. A scheduled rate change can look identical to a response to new data. Find a measurement that arrived after the plan was frozen and trace it to the resulting change.</p>\n<h2>Field deployments</h2>\n<h3>05. YPF · Vaca Muerta</h3>\n<p><strong>Contract and field report</strong> · Separating remote and automatic control</p>\n<p>The <a href=\"https://ir.halliburton.com/news-releases/news-release-details/ypf-awards-halliburton-multibillion-dollar-long-term\" rel=\"noopener noreferrer\" target=\"_blank\">agreement</a> covers ZEUS electric fracturing equipment and OCTIV Auto Frac. <a href=\"https://www.rionegro.com.ar/energia/ypf-puso-en-marcha-en-vaca-muerta-la-primera-tecnologia-de-fractura-electrica-fuera-de-norteamerica-4834400/\" rel=\"noopener noreferrer\" target=\"_blank\">Río Negro</a> reports that YPF’s Buenos Aires center directed and supervised a stage at Loma Campana. The account does not identify the automatic functions active during that stage. Ask for the control mode and sender of each command.</p>\n<h3>06. ADNOC · AIQ RoboWell</h3>\n<p><strong>Offshore deployment</strong> · Managing lift gas</p>\n<p><a href=\"https://aiq.ae/newsroom/adnoc-deploys-aiq-s-world-first-robowell-ai-solution-in-offshore-operations/\" rel=\"noopener noreferrer\" target=\"_blank\">AIQ</a> describes an initial ten wells at NASR. Its <a href=\"https://aiq.ae/case-studies/robowell-autonomous-well-operations/\" rel=\"noopener noreferrer\" target=\"_blank\">case study</a> reports up to 30% optimization in gas lift consumption. That wording leaves the baseline and distribution across wells unclear. It gives no basis for claiming a 30% increase in oil production.</p>\n<p><strong>Replay test.</strong> Compare injected gas per unit of produced liquid at similar network pressures. Check whether the change shifted available gas to neighboring wells.</p>\n<h2>What authority does the algorithm have?</h2>\n<h3>07. Encino Energy · InfinityPL</h3>\n<p><strong>Field pilot</strong> · Adjusting plunger-lift setpoints</p>\n<p><a href=\"https://www.ambyint.com/case-studies/enhancing-efficiency-and-sustainability-ambyints-infinitypl-drives-measurable-gains-for-encino-energy\" rel=\"noopener noreferrer\" target=\"_blank\">Ambyint</a> lists 344 wells on its platform. It reports a 7% improvement in annual production decline for an autonomous-control pilot group compared with manually optimized wells. The platform total does not establish the pilot group size.</p>\n<p>The <a href=\"https://www.ambyint.com/solutions/plunger-lift-optimization\" rel=\"noopener noreferrer\" target=\"_blank\">product description</a> explains the setpoint changes. Ask for the decline formula, initial gas rates, well ages, plunger arrivals and downtime in both groups.</p>\n<h3>08. Yokogawa and JSR · Distillation</h3>\n<p><strong>Field test</strong> · Controlling a chemical process</p>\n<p><a href=\"https://www.yokogawa.com/es/news/press-releases/2022/2022-03-22/\" rel=\"noopener noreferrer\" target=\"_blank\">Yokogawa and JSR</a> report 35 consecutive days of control using reinforcement learning in a distillation operation. The duration describes continuity during the test. Which feed compositions, loads and seasonal conditions fell outside that period?</p>\n<h2>Estimate or command?</h2>\n<h3>09. Imubit · Fluid catalytic cracking</h3>\n<p><strong>Supplier case</strong> · Adjusting a refinery process</p>\n<p>At a Canadian refinery, <a href=\"https://insight.imubit.com/hubfs/Marketing%20Collateral/FCC_CaseStudy_8%20%281%29.pdf?hsLang=en#page=1\" rel=\"noopener noreferrer\" target=\"_blank\">Imubit</a> shows the operator holding charge flow constant while the controller adjusts coil outlet temperature. Table 1 reports average catalytic gasoline yield of 53.6% at baseline and 54.2% with the controller, a difference of 0.6 percentage points.</p>\n<p>Compare margins using the same prices and feed assumptions across the entire product slate. Mark when operators disengaged the controller.</p>\n<h3>10. Yokogawa · CENTUM R7.02</h3>\n<p><strong>Release announcement</strong> · Distinguishing a soft sensor from control</p>\n<p><a href=\"https://www.yokogawa.com/es/news/press-releases/2026/2026-11-17/\" rel=\"noopener noreferrer\" target=\"_blank\">Yokogawa</a> describes AI Estimation and AI Control separately. To validate an estimated concentration, compare it with a laboratory sample at the time of sampling. To validate control, look for an accepted command and independent feedback from the equipment.</p>\n<h2>Camera-based leak detection</h2>\n<h3>11. Wang and colleagues · GasNet</h3>\n<p><strong>Research</strong> · Classifying infrared images</p>\n<p>The <a href=\"https://arxiv.org/abs/1904.08500\" rel=\"noopener noreferrer\" target=\"_blank\">GasNet authors</a> report classification accuracy above 94% across the leak sizes tested at roughly 5–10 m. Performance deteriorated at about 13–16 m, especially for smaller leaks. Keep frames from the same release together during evaluation. Break down results by distance, background and release rate.</p>\n<h3>12. Teledyne FLIR · ADGiLE</h3>\n<p><strong>Product announcement</strong> · Monitoring a site for methane</p>\n<p><a href=\"https://www.flir.com/news-center/industrial/flir-unveils-adgile-to-detect-and-locate-methane-leaks-with-robust-continuous-monitoring-and-advanced-analytics/\" rel=\"noopener noreferrer\" target=\"_blank\">FLIR</a> describes continuous monitoring with a camera and analytics. Compare alerts with confirmed releases, count repeated views of the same event once and record intervals when equipment obstructed the view. An alarm alone cannot establish the mass emitted.</p>\n<h2>What counts as confirmation?</h2>\n<h3>13. MethaneAIR and MethaneSAT</h3>\n<p><strong>Preprint</strong> · Transferring plume segmentation between sensors</p>\n<p>The <a href=\"https://arxiv.org/abs/2605.24273\" rel=\"noopener noreferrer\" target=\"_blank\">researchers</a> compare image segmentation on airborne and satellite data. Mask R-CNN improved pixel-level F1 over a U-Net baseline by 10.49 percentage points on MethaneAIR and 5.48 points on MethaneSAT. Classifying plume pixels is a separate task from identifying a leaking component.</p>\n<h3>14. Aramco · SWIM-R</h3>\n<p><strong>Field test</strong> · Inspecting underwater structures</p>\n<p><a href=\"https://www.aramco.com/en/news-media/news/2017/swim-r-earns-passing-grade\" rel=\"noopener noreferrer\" target=\"_blank\">Aramco</a> describes a shallow-water robot test at Ras Tanura West Pier. A remotely operated inspection can provide video while a person controls the vehicle and evaluates the images. Check who navigated, who identified the suspect area and how the team verified it.</p>\n<h2>Inspection workflows</h2>\n<h3>15. Aker BP · ANYmal X at Valhall</h3>\n<p><strong>Offshore test</strong> · Connecting a robot to asset records</p>\n<p><a href=\"https://www.anybotics.com/news/anymal-closes-the-remote-inspection-loop-with-aker-bp-and-cognite/\" rel=\"noopener noreferrer\" target=\"_blank\">ANYbotics</a> describes testing with Aker BP and Cognite at Valhall. For one route, match the inspection point, image, timestamp and equipment ID. Count completed observations separately from anomalies that a human reviewer confirmed.</p>\n<h3>16. Tecpetrol · Fortín de Piedra</h3>\n<p><strong>Operator report</strong> · Inspecting tanks and pressure equipment</p>\n<p><a href=\"https://ar.tecpetrol.com/es/noticias/2024/vuelos-de-inspeccion\" rel=\"noopener noreferrer\" target=\"_blank\">Tecpetrol</a> describes using a drone inside equipment at Fortín de Piedra. A 3D reconstruction helps locate an observation. To assess coverage, record which surfaces were visible and which required another inspection method.</p>\n<h2>From simulation to field operation</h2>\n<h3>17. Rudin and colleagues · ANYmal</h3>\n<p><strong>Research</strong> · Training a locomotion policy</p>\n<p>The <a href=\"https://arxiv.org/abs/2109.11978\" rel=\"noopener noreferrer\" target=\"_blank\">authors</a> report training in under four minutes on flat terrain and about 20 minutes on uneven terrain in their parallel simulation setup. These are training times. Offshore route completion, inspection coverage and intervention rates require separate field tests.</p>\n<h3>18. RialTo · From scan to action</h3>\n<p><strong>Research</strong> · Refining robot behavior in simulation</p>\n<p>The <a href=\"https://arxiv.org/abs/2403.03949\" rel=\"noopener noreferrer\" target=\"_blank\">RialTo paper</a> describes scanning a scene, constructing a digital twin and refining a policy through simulated trials. Before applying the method to a production site, identify which objects, disturbances and contact conditions the experiment covered.</p>\n<h2>Who changed W-17? A synthetic exercise</h2>\n<p>The values below are illustrative controller settings. The example specifies neither a physical unit nor a target flow rate.</p>\n<h3>08:00:00 / Recommendation R41</h3>\n<p>In advisory mode, the model proposes raising the setpoint from 40 to 43. R41 has no linked command.</p>\n<h3>08:00:12 / Operator command C52</h3>\n<p>The operator sends 42. The command log identifies the user and well. It cannot show whether the operator saw R41.</p>\n<h3>08:00:14 / Controller acknowledgement</h3>\n<p>The controller accepts 42. The latest position sample predates C52, so movement remains unconfirmed.</p>\n<h3>08:00:21 / Independent measurement</h3>\n<p>A position sensor first detects movement nine seconds after C52 and seven seconds after acknowledgement. A minute later, the flow rate changes while pressure falls.</p>\n<h3>Shift handover</h3>\n<p>The operator issued the command. The controller accepted it. The position sensor recorded movement. The concurrent pressure change prevents us from isolating the command’s effect on production from these records alone.</p>\n<h2>Five checks before measuring impact</h2>\n<h3>1. Compare permission with action</h3>\n<p>Replay the same episode in advisory and automatic modes on a test bench. Check whether the logged actions match the permissions for each mode.</p>\n<h3>2. Check telemetry age</h3>\n<p>Deliver an old sample with a recent arrival time. Display the measurement time and explain why the system accepted or rejected the input.</p>\n<h3>3. Withhold an acknowledgement</h3>\n<p>Keep the command status unknown until the test system can reconcile the command ID with the controller state. Check that a repeated event cannot trigger a second action.</p>\n<h3>4. Hand control back to the operator</h3>\n<p>In simulation, record the handover time, queued commands and any response that arrives from the previous session.</p>\n<h3>5. State the denominator</h3>\n<p>Suppose automation starts 80 of 100 eligible cycles and completes 72. The completion rate is 90% of starts and 72% of eligible cycles. Explain the 20 skipped cycles and eight interrupted cycles separately.</p>\n<h2>Connections across the eight reports</h2>\n<h3>01 and 03 · Can you trust the signal?</h3>\n<p>Keep the equipment ID, measurement time, units, quality flags and evidence of sensor faults.</p>\n<h3>02 and 05 · Where is the well?</h3>\n<p>Keep each survey and the geological interpretation available when the system proposed a trajectory change.</p>\n<h3>04 and 06 · What did the engineer expect?</h3>\n<p>Preserve the forecast, operating assumptions and source records the assistant used before the intervention.</p>\n<h3>07 and 08 · Who acted?</h3>\n<p>Trace the user, tool, controller and equipment separately. A user with permission to act may never have issued a command.</p>\n<h3>First result of a pilot</h3>\n<p>Start with one reconstructed episode that another engineer can verify. Then measure how often the same chain of evidence survives across all eligible episodes.</p>\n"
  ],
  "archive": [
    {
      "issue": "Issue 01",
      "week": "2026-12-14",
      "label": "Issue 01 · 14–20 Dec 2026",
      "title": "Who made the decision?",
      "description": "In two simulations, the answer depends on a command log and a pump tag. In the YPF case, the maintenance record identifies who found the fault.",
      "items": [
        {
          "report": 8,
          "part": 29,
          "title": "Who changed the setpoint?",
          "summary": "A rise in production after a recommendation tells us little about who acted. The command log records the sender."
        },
        {
          "report": 7,
          "part": 0,
          "title": "Which P-101 did the agent find?",
          "summary": "In this exercise two pumps share a tag. The same query can return 25 or 31.8 bar until the site is specified."
        },
        {
          "report": 3,
          "part": 11,
          "title": "Who identified the valve?",
          "summary": "At YPF, software flagged rising temperatures. The maintenance crew found the stuck valve while working on the oil exchanger."
        }
      ],
      "releases": []
    }
  ],
  "experiments": [
    {
      "id": "EXP-004",
      "date": "2026-12-31",
      "title": "Prompt Caching vs No Caching",
      "summary": "The cached arm cost an estimated 59.5% less despite using more input tokens; there was no consistent speed gain.",
      "question": "Can caching reduce estimated cost on repeated tool-enabled requests without sacrificing reference matches?",
      "model": "gpt-6-luna",
      "provider": "openai",
      "source": {
        "repository": "khasbutdinov/agent-experiments",
        "revision": "3f081e4eeb81e54ba962f4ba486c97f842a45f77",
        "directory": "experiments/exp-004",
        "format": "cache-v2"
      },
      "methods": [
        {
          "key": "off",
          "name": "Cache off",
          "setup": "Identical initial content with caching disabled."
        },
        {
          "key": "on",
          "name": "Cache on",
          "setup": "Cache policy enabled; read and write usage recorded per request."
        }
      ],
      "scenarios": {
        "q4-churn-refund-audit": "Refund audit",
        "pr-velocity-stale-triage": "Pull request triage",
        "incident-root-cause": "Incident diagnosis",
        "enterprise-health-scoring": "Account health scoring"
      },
      "methodology": "Final V2 live batch on December 28: four synthetic tasks repeated six times with balanced order and the same 32 MCP tools. All 48 attempts retained, including the limited attempt. Each pair uses its first attempt timestamp. Input and output totals are sums of recorded request receipts.",
      "findings": [
        "Estimated model cost was $0.06103990 off and $0.02474187 on, a 59.5% reduction. The cached arm used 31,514 more input tokens. The chart compares tokens, not cost.",
        "Cache on was cheaper in 23 of 24 pairs but faster in only 10. Estimated cost is not an audited invoice.",
        "On returned 14 of 24 matches versus 12 off; the two extra matches came from repetitions of the same refund task."
      ],
      "limits": "Four repeated synthetic tasks on one model. Agent paths differed, so no isolated effect on speed or general accuracy is established. Estimates use observed cache reads and write premiums. Repricing fixed traffic is distinct from the observed arm comparison.",
      "upstream": "For repeated engineering workflows, track actual cache read and write charges, total turns and final reference matches rather than token totals alone.",
      "reproduce": "Use the pinned V2 README and saved replay. Run node v2/check.mjs --check in the benchmark folder to verify recorded diagnostics without model calls.",
      "key": "exp-004",
      "links": {
        "results": "https://github.com/khasbutdinov/agent-experiments/blob/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-004/v2/study.json",
        "code": "https://github.com/khasbutdinov/agent-experiments/tree/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-004/v2",
        "readme": "https://github.com/khasbutdinov/agent-experiments/blob/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-004/v2/README.md"
      },
      "runs": [
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T20:22:23.330Z",
          "measurements": [
            {
              "input": 90990,
              "output": 539,
              "ms": 12185.716,
              "match": false
            },
            {
              "input": 29134,
              "output": 664,
              "ms": 6577.622,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T20:22:42.134Z",
          "measurements": [
            {
              "input": 10567,
              "output": 403,
              "ms": 4042.11,
              "match": true
            },
            {
              "input": 10382,
              "output": 380,
              "ms": 3420.32,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T20:22:49.631Z",
          "measurements": [
            {
              "input": 9026,
              "output": 315,
              "ms": 3390.974,
              "match": true
            },
            {
              "input": 9206,
              "output": 333,
              "ms": 4009.24,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T20:22:57.053Z",
          "measurements": [
            {
              "input": 23355,
              "output": 306,
              "ms": 5292.284,
              "match": false
            },
            {
              "input": 20266,
              "output": 310,
              "ms": 3787.207,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T20:23:06.184Z",
          "measurements": [
            {
              "input": 10567,
              "output": 403,
              "ms": 3864.18,
              "match": true
            },
            {
              "input": 11779,
              "output": 339,
              "ms": 3398.094,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T20:23:13.482Z",
          "measurements": [
            {
              "input": 12594,
              "output": 345,
              "ms": 4323.695,
              "match": true
            },
            {
              "input": 9234,
              "output": 359,
              "ms": 4280.53,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T20:23:22.130Z",
          "measurements": [
            {
              "input": 20266,
              "output": 312,
              "ms": 5636.852,
              "match": false
            },
            {
              "input": 64400,
              "output": 474,
              "ms": 7191.185,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T20:23:35.013Z",
          "measurements": [
            {
              "input": 45925,
              "output": 631,
              "ms": 9974,
              "match": false
            },
            {
              "input": 30151,
              "output": 514,
              "ms": 5939.475,
              "match": false
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T20:23:51.002Z",
          "measurements": [
            {
              "input": 9112,
              "output": 333,
              "ms": 4819.469,
              "match": true
            },
            {
              "input": 12976,
              "output": 364,
              "ms": 4812.839,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T20:24:00.677Z",
          "measurements": [
            {
              "input": 44904,
              "output": 352,
              "ms": 5474.216,
              "match": false
            },
            {
              "input": 61853,
              "output": 423,
              "ms": 6598.637,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T20:24:12.811Z",
          "measurements": [
            {
              "input": 23764,
              "output": 625,
              "ms": 4762.615,
              "match": false
            },
            {
              "input": 39385,
              "output": 796,
              "ms": 9622.499,
              "match": true
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T20:24:27.258Z",
          "measurements": [
            {
              "input": 9715,
              "output": 438,
              "ms": 3510.127,
              "match": true
            },
            {
              "input": 10567,
              "output": 411,
              "ms": 4105.882,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T20:24:34.918Z",
          "measurements": [
            {
              "input": 26682,
              "output": 352,
              "ms": 3575.284,
              "match": false
            },
            {
              "input": 44849,
              "output": 413,
              "ms": 5564.852,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T20:24:44.128Z",
          "measurements": [
            {
              "input": 19274,
              "output": 857,
              "ms": 7241.996,
              "match": false
            },
            {
              "input": 45900,
              "output": 646,
              "ms": 7680.984,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T20:24:59.108Z",
          "measurements": [
            {
              "input": 9715,
              "output": 438,
              "ms": 3925.851,
              "match": true
            },
            {
              "input": 10567,
              "output": 411,
              "ms": 4095.18,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T20:25:07.186Z",
          "measurements": [
            {
              "input": 16661,
              "output": 438,
              "ms": 5295.966,
              "match": true
            },
            {
              "input": 8918,
              "output": 303,
              "ms": 4189.042,
              "match": true
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T20:25:16.728Z",
          "measurements": [
            {
              "input": 19888,
              "output": 666,
              "ms": 5830.21,
              "match": false
            },
            {
              "input": 24961,
              "output": 805,
              "ms": 9002.151,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T20:25:31.619Z",
          "measurements": [
            {
              "input": 10567,
              "output": 411,
              "ms": 3673.599,
              "match": true
            },
            {
              "input": 10567,
              "output": 411,
              "ms": 4184.941,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T20:25:39.519Z",
          "measurements": [
            {
              "input": 12550,
              "output": 364,
              "ms": 4067.543,
              "match": true
            },
            {
              "input": 12400,
              "output": 308,
              "ms": 5286.676,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T20:25:48.905Z",
          "measurements": [
            {
              "input": 64574,
              "output": 420,
              "ms": 6569.364,
              "match": false
            },
            {
              "input": 39744,
              "output": 310,
              "ms": 4442.048,
              "match": false
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T20:25:59.980Z",
          "measurements": [
            {
              "input": 13081,
              "output": 426,
              "ms": 4069.211,
              "match": true
            },
            {
              "input": 15028,
              "output": 278,
              "ms": 7779.26,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T20:26:11.885Z",
          "measurements": [
            {
              "input": 22207,
              "output": 364,
              "ms": 4087.646,
              "match": false
            },
            {
              "input": 28810,
              "output": 337,
              "ms": 3574.836,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T20:26:19.610Z",
          "measurements": [
            {
              "input": 19888,
              "output": 651,
              "ms": 5389.062,
              "match": false
            },
            {
              "input": 26309,
              "output": 783,
              "ms": 10834.345,
              "match": true
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T20:26:35.886Z",
          "measurements": [
            {
              "input": 10567,
              "output": 403,
              "ms": 3767.477,
              "match": true
            },
            {
              "input": 10567,
              "output": 411,
              "ms": 4011.673,
              "match": true
            }
          ]
        }
      ],
      "stats": {
        "count": 24,
        "sides": [
          {
            "input": 556439,
            "output": 10792,
            "tokens": 567231,
            "matches": 12,
            "median": 4543.155,
            "faster": 14
          },
          {
            "input": 587953,
            "output": 10783,
            "tokens": 598736,
            "matches": 14,
            "median": 4627.443499999999,
            "faster": 10
          }
        ],
        "reduction": -5.554174577905657
      },
      "breakdown": {
        "q4-churn-refund-audit": {
          "count": 6,
          "sides": [
            {
              "input": 219729,
              "output": 3969,
              "tokens": 223698,
              "matches": 0,
              "median": 6536.103,
              "faster": 4
            },
            {
              "input": 195840,
              "output": 4208,
              "tokens": 200048,
              "matches": 2,
              "median": 8341.567500000001,
              "faster": 2
            }
          ],
          "reduction": 10.572289425922454
        },
        "pr-velocity-stale-triage": {
          "count": 6,
          "sides": [
            {
              "input": 61698,
              "output": 2496,
              "tokens": 64194,
              "matches": 6,
              "median": 3815.8284999999996,
              "faster": 4
            },
            {
              "input": 64429,
              "output": 2363,
              "tokens": 66792,
              "matches": 6,
              "median": 4053.4264999999996,
              "faster": 2
            }
          ],
          "reduction": -4.047107206280964
        },
        "incident-root-cause": {
          "count": 6,
          "sides": [
            {
              "input": 73024,
              "output": 2221,
              "tokens": 75245,
              "matches": 6,
              "median": 4196.4529999999995,
              "faster": 3
            },
            {
              "input": 67762,
              "output": 1945,
              "tokens": 69707,
              "matches": 6,
              "median": 4546.684499999999,
              "faster": 3
            }
          ],
          "reduction": 7.359957472257294
        },
        "enterprise-health-scoring": {
          "count": 6,
          "sides": [
            {
              "input": 201988,
              "output": 2106,
              "tokens": 204094,
              "matches": 0,
              "median": 5383.25,
              "faster": 3
            },
            {
              "input": 259922,
              "output": 2267,
              "tokens": 262189,
              "matches": 0,
              "median": 5003.45,
              "faster": 3
            }
          ],
          "reduction": -28.46482503160308
        }
      }
    },
    {
      "id": "EXP-003",
      "date": "2026-12-31",
      "title": "Static vs Dynamic Tool Discovery",
      "summary": "Dynamic used 38.3% fewer tokens but matched 10 of 24 references versus 12 for Static in the V2 batch.",
      "question": "At which catalog sizes does dynamic discovery preserve accuracy while reducing resources?",
      "model": "gpt-5.4-mini-2026-03-17",
      "provider": "openai",
      "source": {
        "repository": "khasbutdinov/agent-experiments",
        "revision": "3f081e4eeb81e54ba962f4ba486c97f842a45f77",
        "directory": "experiments/exp-003",
        "format": "discovery-v2"
      },
      "methods": [
        {
          "key": "static",
          "name": "Static",
          "setup": "Every schema is visible on each tool-enabled request."
        },
        {
          "key": "dynamic",
          "name": "Dynamic",
          "setup": "Keyword discovery returns up to six tools on the next turn."
        }
      ],
      "scenarios": {
        "q4-churn-refund-audit": "Refund audit",
        "pr-velocity-stale-triage": "Pull request triage",
        "incident-root-cause": "Incident diagnosis",
        "enterprise-health-scoring": "Account health scoring"
      },
      "methodology": "V2 live batch on December 28: six catalog sizes from 12 to 96 crossed with four questions, one pair per combination and each arm first 12 times. The pair timestamp is the first attempted arm. The benchmark checks structured fields, citations and ordered results.",
      "findings": [
        "No tested size met the sustained improvement rule. At 32 tools both methods matched two references, and Dynamic used 32.9% fewer tokens.",
        "Static matched 12 of 24 references; Dynamic matched 10. Dynamic omitted the incident fingerprint at both 64 and 96 tools.",
        "The health task accounted for 122,614 tokens saved, with zero matches in either arm. Separate retrieval and calculation scores appear in the linked source."
      ],
      "limits": "Four synthetic questions, one model, six catalog sizes; all failures retained. The revised fixture and instructions prevent attributing changes between batches to one fix. Results are not a universal discovery threshold.",
      "upstream": "Test equipment and production tools with missing or overlapping names; score exact tools, evidence completeness, calculation and a justified abstention separately.",
      "reproduce": "Use the pinned V2 README, saved study, answers and offline replay. No new API calls needed to inspect captured results.",
      "key": "exp-003",
      "links": {
        "results": "https://github.com/khasbutdinov/agent-experiments/blob/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-003/v2/study.json",
        "code": "https://github.com/khasbutdinov/agent-experiments/tree/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-003/v2",
        "readme": "https://github.com/khasbutdinov/agent-experiments/blob/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-003/v2/README.md"
      },
      "runs": [
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T14:41:26.462Z",
          "measurements": [
            {
              "input": 23501,
              "output": 706,
              "ms": 9382.364,
              "match": false
            },
            {
              "input": 24079,
              "output": 684,
              "ms": 8528.626,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T14:41:44.456Z",
          "measurements": [
            {
              "input": 7851,
              "output": 415,
              "ms": 4583.496,
              "match": true
            },
            {
              "input": 6430,
              "output": 374,
              "ms": 7075.405,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T14:41:56.152Z",
          "measurements": [
            {
              "input": 7818,
              "output": 336,
              "ms": 6875.239,
              "match": true
            },
            {
              "input": 7171,
              "output": 428,
              "ms": 8040.473,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T14:42:11.113Z",
          "measurements": [
            {
              "input": 13714,
              "output": 3238,
              "ms": 15491.755,
              "match": false
            },
            {
              "input": 13948,
              "output": 281,
              "ms": 6108.184,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T14:42:32.772Z",
          "measurements": [
            {
              "input": 20044,
              "output": 682,
              "ms": 7048.203,
              "match": false
            },
            {
              "input": 12863,
              "output": 290,
              "ms": 7355.388,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T14:42:47.243Z",
          "measurements": [
            {
              "input": 20319,
              "output": 434,
              "ms": 5499.511,
              "match": true
            },
            {
              "input": 6346,
              "output": 375,
              "ms": 6594.587,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T14:42:59.375Z",
          "measurements": [
            {
              "input": 6831,
              "output": 351,
              "ms": 5273.563,
              "match": true
            },
            {
              "input": 6008,
              "output": 474,
              "ms": 6336.629,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T14:43:11.025Z",
          "measurements": [
            {
              "input": 52414,
              "output": 2464,
              "ms": 19275.868,
              "match": false
            },
            {
              "input": 31436,
              "output": 1469,
              "ms": 12308.832,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T14:43:42.661Z",
          "measurements": [
            {
              "input": 22562,
              "output": 1270,
              "ms": 12835.386,
              "match": false
            },
            {
              "input": 16853,
              "output": 361,
              "ms": 6193.123,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T14:44:01.748Z",
          "measurements": [
            {
              "input": 15153,
              "output": 415,
              "ms": 5317.971,
              "match": true
            },
            {
              "input": 7258,
              "output": 344,
              "ms": 6827.188,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T14:44:13.960Z",
          "measurements": [
            {
              "input": 19293,
              "output": 334,
              "ms": 5529.033,
              "match": true
            },
            {
              "input": 12325,
              "output": 582,
              "ms": 13552.82,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T14:44:33.093Z",
          "measurements": [
            {
              "input": 6989,
              "output": 341,
              "ms": 4487.978,
              "match": true
            },
            {
              "input": 6472,
              "output": 374,
              "ms": 6460.622,
              "match": true
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T14:44:44.083Z",
          "measurements": [
            {
              "input": 15148,
              "output": 1048,
              "ms": 9604.33,
              "match": false
            },
            {
              "input": 16534,
              "output": 652,
              "ms": 9943.579,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T14:45:03.692Z",
          "measurements": [
            {
              "input": 10881,
              "output": 385,
              "ms": 4681.129,
              "match": true
            },
            {
              "input": 6164,
              "output": 445,
              "ms": 5877.038,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T14:45:14.291Z",
          "measurements": [
            {
              "input": 19635,
              "output": 384,
              "ms": 6317.493,
              "match": true
            },
            {
              "input": 8289,
              "output": 555,
              "ms": 9467.567,
              "match": false
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T14:45:30.143Z",
          "measurements": [
            {
              "input": 74402,
              "output": 1492,
              "ms": 14129.15,
              "match": false
            },
            {
              "input": 19743,
              "output": 247,
              "ms": 6106.579,
              "match": false
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T14:45:50.416Z",
          "measurements": [
            {
              "input": 5957,
              "output": 342,
              "ms": 4968.55,
              "match": true
            },
            {
              "input": 5754,
              "output": 374,
              "ms": 7560.461,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T14:46:02.998Z",
          "measurements": [
            {
              "input": 19913,
              "output": 318,
              "ms": 5294.288,
              "match": false
            },
            {
              "input": 20500,
              "output": 270,
              "ms": 4443.809,
              "match": false
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-28T14:46:12.789Z",
          "measurements": [
            {
              "input": 13252,
              "output": 492,
              "ms": 7171.698,
              "match": true
            },
            {
              "input": 5657,
              "output": 416,
              "ms": 6380.448,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T14:46:26.400Z",
          "measurements": [
            {
              "input": 42482,
              "output": 387,
              "ms": 6492.171,
              "match": false
            },
            {
              "input": 13957,
              "output": 268,
              "ms": 5426.438,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T14:46:38.384Z",
          "measurements": [
            {
              "input": 50794,
              "output": 1005,
              "ms": 11161.755,
              "match": false
            },
            {
              "input": 18617,
              "output": 414,
              "ms": 7970.541,
              "match": false
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-28T14:46:57.572Z",
          "measurements": [
            {
              "input": 51053,
              "output": 983,
              "ms": 8437.626,
              "match": false
            },
            {
              "input": 35799,
              "output": 2328,
              "ms": 15105.871,
              "match": false
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-28T14:47:21.184Z",
          "measurements": [
            {
              "input": 29406,
              "output": 682,
              "ms": 8945.426,
              "match": false
            },
            {
              "input": 33342,
              "output": 954,
              "ms": 12707.105,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-28T14:47:42.899Z",
          "measurements": [
            {
              "input": 8844,
              "output": 415,
              "ms": 5537.906,
              "match": true
            },
            {
              "input": 7252,
              "output": 342,
              "ms": 5464.189,
              "match": true
            }
          ]
        }
      ],
      "stats": {
        "count": 24,
        "sides": [
          {
            "input": 558256,
            "output": 18919,
            "tokens": 577175,
            "matches": 12,
            "median": 6683.705,
            "faster": 14
          },
          {
            "input": 342797,
            "output": 13301,
            "tokens": 356098,
            "matches": 10,
            "median": 6951.2965,
            "faster": 10
          }
        ],
        "reduction": 38.3032875644302
      },
      "breakdown": {
        "q4-churn-refund-audit": {
          "count": 6,
          "sides": [
            {
              "input": 161455,
              "output": 5393,
              "tokens": 166848,
              "matches": 0,
              "median": 9493.347,
              "faster": 3
            },
            {
              "input": 122288,
              "output": 3355,
              "tokens": 125643,
              "matches": 0,
              "median": 8249.5835,
              "faster": 3
            }
          ],
          "reduction": 24.69613060989643
        },
        "pr-velocity-stale-triage": {
          "count": 6,
          "sides": [
            {
              "input": 70037,
              "output": 2405,
              "tokens": 72442,
              "matches": 6,
              "median": 4999.549999999999,
              "faster": 5
            },
            {
              "input": 39922,
              "output": 2254,
              "tokens": 42176,
              "matches": 6,
              "median": 6527.6045,
              "faster": 1
            }
          ],
          "reduction": 41.779630601032544
        },
        "incident-root-cause": {
          "count": 6,
          "sides": [
            {
              "input": 72786,
              "output": 2239,
              "tokens": 75025,
              "matches": 6,
              "median": 5923.263000000001,
              "faster": 5
            },
            {
              "input": 45204,
              "output": 2829,
              "tokens": 48033,
              "matches": 4,
              "median": 7800.467000000001,
              "faster": 1
            }
          ],
          "reduction": 35.97734088637121
        },
        "enterprise-health-scoring": {
          "count": 6,
          "sides": [
            {
              "input": 253978,
              "output": 8882,
              "tokens": 262860,
              "matches": 0,
              "median": 11283.387999999999,
              "faster": 1
            },
            {
              "input": 135383,
              "output": 4863,
              "tokens": 140246,
              "matches": 0,
              "median": 6107.3814999999995,
              "faster": 5
            }
          ],
          "reduction": 46.64612341170204
        }
      }
    },
    {
      "id": "EXP-002",
      "date": "2026-12-31",
      "title": "Direct MCP vs Agent Delegation",
      "summary": "The medium batch returned 3 of 16 matches with Direct MCP and 6 with the team. Direct was faster in 15 pairs.",
      "question": "Does delegating independent queries or joined decisions improve reference matches?",
      "model": "gpt-5.4-mini-2026-03-17",
      "provider": "openai",
      "source": {
        "repository": "khasbutdinov/agent-experiments",
        "revision": "3f081e4eeb81e54ba962f4ba486c97f842a45f77",
        "directory": "experiments/exp-002",
        "format": "delegation-medium-v1"
      },
      "methods": [
        {
          "key": "directMcp",
          "name": "Direct MCP",
          "setup": "One agent sees all 32 local MCP tools."
        },
        {
          "key": "a2aMcp",
          "name": "A2A + MCP",
          "setup": "A coordinator delegates to five specialists with restricted tool access."
        }
      ],
      "scenarios": {
        "medium-release-lists": "Release handoff",
        "medium-release-gaps": "On-call gaps",
        "medium-renewal-lists": "Renewal watchlists",
        "medium-renewal-review": "Manual review"
      },
      "methodology": "Sixteen live pairs across four synthetic questions with two arm orders, four repeats per question, all attempts retained. This is the medium batch only. The frozen protocol and reference comparator are linked in the source README.",
      "findings": [
        "Independent list questions yielded four more team matches; joined decisions lost one match.",
        "The team matched 6 of 16 references overall, compared with 3 of 16 for Direct MCP. Both missed 8 pairs.",
        "Direct was faster in 15 of 16 pairs. Estimated uncached cost was $0.29266 versus $0.40997; cache-adjusted estimates differ."
      ],
      "limits": "Four repeated questions in two domains; controller, evidence format, context allocation, scheduling and transport changed together. No causal protocol-overhead estimate or production evidence. Historical pilots and hard batches are excluded.",
      "upstream": "Compare separate well record lookups with joined engineering decisions requiring independent source checks.",
      "reproduce": "Read the pinned medium README. Replay saved results offline; npm tests and build use the local synthetic tools. New live capture is not required.",
      "key": "exp-002",
      "links": {
        "results": "https://github.com/khasbutdinov/agent-experiments/blob/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-002/medium/pairs.json",
        "code": "https://github.com/khasbutdinov/agent-experiments/tree/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-002/medium",
        "readme": "https://github.com/khasbutdinov/agent-experiments/blob/3f081e4eeb81e54ba962f4ba486c97f842a45f77/experiments/exp-002/medium/README.md"
      },
      "runs": [
        {
          "scenario": "medium-release-lists",
          "at": "2026-12-27T18:14:33.821Z",
          "measurements": [
            {
              "input": 10418,
              "output": 342,
              "ms": 7085,
              "match": false
            },
            {
              "input": 15406,
              "output": 1044,
              "ms": 7342,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-release-gaps",
          "at": "2026-12-27T18:14:48.262Z",
          "measurements": [
            {
              "input": 10855,
              "output": 387,
              "ms": 4375,
              "match": true
            },
            {
              "input": 23833,
              "output": 1654,
              "ms": 12007,
              "match": true
            }
          ]
        },
        {
          "scenario": "medium-renewal-lists",
          "at": "2026-12-27T18:15:04.657Z",
          "measurements": [
            {
              "input": 31901,
              "output": 1126,
              "ms": 9755,
              "match": false
            },
            {
              "input": 16166,
              "output": 2455,
              "ms": 9662,
              "match": true
            }
          ]
        },
        {
          "scenario": "medium-renewal-review",
          "at": "2026-12-27T18:15:24.089Z",
          "measurements": [
            {
              "input": 26005,
              "output": 627,
              "ms": 6099,
              "match": false
            },
            {
              "input": 28533,
              "output": 3899,
              "ms": 14072,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-release-gaps",
          "at": "2026-12-27T18:15:44.276Z",
          "measurements": [
            {
              "input": 11438,
              "output": 459,
              "ms": 6550,
              "match": false
            },
            {
              "input": 40146,
              "output": 2153,
              "ms": 12553,
              "match": true
            }
          ]
        },
        {
          "scenario": "medium-release-lists",
          "at": "2026-12-27T18:16:03.395Z",
          "measurements": [
            {
              "input": 10179,
              "output": 502,
              "ms": 4686,
              "match": false
            },
            {
              "input": 15348,
              "output": 1096,
              "ms": 6316,
              "match": true
            }
          ]
        },
        {
          "scenario": "medium-renewal-review",
          "at": "2026-12-27T18:16:14.417Z",
          "measurements": [
            {
              "input": 38875,
              "output": 985,
              "ms": 6958,
              "match": false
            },
            {
              "input": 13411,
              "output": 1773,
              "ms": 8658,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-renewal-lists",
          "at": "2026-12-27T18:16:30.044Z",
          "measurements": [
            {
              "input": 22649,
              "output": 1223,
              "ms": 6854,
              "match": false
            },
            {
              "input": 13542,
              "output": 2458,
              "ms": 8669,
              "match": true
            }
          ]
        },
        {
          "scenario": "medium-renewal-lists",
          "at": "2026-12-27T18:16:45.591Z",
          "measurements": [
            {
              "input": 21392,
              "output": 837,
              "ms": 5495,
              "match": false
            },
            {
              "input": 14232,
              "output": 1601,
              "ms": 7171,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-renewal-review",
          "at": "2026-12-27T18:16:58.266Z",
          "measurements": [
            {
              "input": 27876,
              "output": 659,
              "ms": 5102,
              "match": false
            },
            {
              "input": 27872,
              "output": 3899,
              "ms": 13498,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-release-lists",
          "at": "2026-12-27T18:17:16.882Z",
          "measurements": [
            {
              "input": 10551,
              "output": 390,
              "ms": 4208,
              "match": false
            },
            {
              "input": 15286,
              "output": 1107,
              "ms": 7217,
              "match": true
            }
          ]
        },
        {
          "scenario": "medium-release-gaps",
          "at": "2026-12-27T18:17:28.330Z",
          "measurements": [
            {
              "input": 15506,
              "output": 571,
              "ms": 5550,
              "match": true
            },
            {
              "input": 35765,
              "output": 2308,
              "ms": 12529,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-renewal-review",
          "at": "2026-12-27T18:17:46.426Z",
          "measurements": [
            {
              "input": 41978,
              "output": 836,
              "ms": 6795,
              "match": false
            },
            {
              "input": 17138,
              "output": 2919,
              "ms": 9691,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-renewal-lists",
          "at": "2026-12-27T18:18:02.930Z",
          "measurements": [
            {
              "input": 21326,
              "output": 770,
              "ms": 5845,
              "match": false
            },
            {
              "input": 19561,
              "output": 2676,
              "ms": 11485,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-release-gaps",
          "at": "2026-12-27T18:18:20.279Z",
          "measurements": [
            {
              "input": 15506,
              "output": 571,
              "ms": 5830,
              "match": true
            },
            {
              "input": 30906,
              "output": 2700,
              "ms": 16409,
              "match": false
            }
          ]
        },
        {
          "scenario": "medium-release-lists",
          "at": "2026-12-27T18:18:42.543Z",
          "measurements": [
            {
              "input": 10122,
              "output": 320,
              "ms": 3797,
              "match": false
            },
            {
              "input": 10652,
              "output": 1062,
              "ms": 7429,
              "match": false
            }
          ]
        }
      ],
      "stats": {
        "count": 16,
        "sides": [
          {
            "input": 326577,
            "output": 10605,
            "tokens": 337182,
            "matches": 3,
            "median": 5837.5,
            "faster": 15
          },
          {
            "input": 337797,
            "output": 34804,
            "tokens": 372601,
            "matches": 6,
            "median": 9676.5,
            "faster": 1
          }
        ],
        "reduction": -10.504416012717165
      },
      "breakdown": {
        "medium-release-lists": {
          "count": 4,
          "sides": [
            {
              "input": 41270,
              "output": 1554,
              "tokens": 42824,
              "matches": 0,
              "median": 4447,
              "faster": 4
            },
            {
              "input": 56692,
              "output": 4309,
              "tokens": 61001,
              "matches": 2,
              "median": 7279.5,
              "faster": 0
            }
          ],
          "reduction": -42.44582477115637
        },
        "medium-release-gaps": {
          "count": 4,
          "sides": [
            {
              "input": 53305,
              "output": 1988,
              "tokens": 55293,
              "matches": 3,
              "median": 5690,
              "faster": 4
            },
            {
              "input": 130650,
              "output": 8815,
              "tokens": 139465,
              "matches": 2,
              "median": 12541,
              "faster": 0
            }
          ],
          "reduction": -152.22903441665312
        },
        "medium-renewal-lists": {
          "count": 4,
          "sides": [
            {
              "input": 97268,
              "output": 3956,
              "tokens": 101224,
              "matches": 0,
              "median": 6349.5,
              "faster": 3
            },
            {
              "input": 63501,
              "output": 9190,
              "tokens": 72691,
              "matches": 2,
              "median": 9165.5,
              "faster": 1
            }
          ],
          "reduction": 28.18797913538291
        },
        "medium-renewal-review": {
          "count": 4,
          "sides": [
            {
              "input": 134734,
              "output": 3107,
              "tokens": 137841,
              "matches": 0,
              "median": 6447,
              "faster": 4
            },
            {
              "input": 86954,
              "output": 12490,
              "tokens": 99444,
              "matches": 0,
              "median": 11594.5,
              "faster": 0
            }
          ],
          "reduction": 27.856008009228027
        }
      }
    },
    {
      "id": "EXP-001",
      "date": "2026-12-26",
      "title": "Classic Tool Calling vs Code Mode",
      "summary": "Code Mode used fewer tokens in all eight pairs and finished first in four. Only the account health task showed a difference in accuracy.",
      "question": "Does running tool calls as a short program save tokens, and what happens to accuracy and response time?",
      "model": "gpt-5.4-mini",
      "provider": "openai",
      "source": {
        "repository": "khasbutdinov/agent-experiments",
        "revision": "a6e52b7eeea7880d5adefc2a06a2fa22de91e7c5",
        "directory": "experiments/exp-001",
        "format": "mcp-code-v1"
      },
      "methods": [
        {
          "key": "classic",
          "name": "Classic",
          "setup": "The model receives all 32 tool schemas. It can batch independent calls in one round. Intermediate results stay in the model context."
        },
        {
          "key": "codeMode",
          "name": "Code Mode",
          "setup": "The model discovers up to 12 tool signatures, then writes JavaScript to coordinate the calls. A worker executes the program and returns a compact result. The model gets one repair attempt if the script fails."
        }
      ],
      "scenarios": {
        "q4-churn-refund-audit": "Churn and refund audit",
        "pr-velocity-stale-triage": "Pull request triage",
        "incident-root-cause": "Incident diagnosis",
        "enterprise-health-scoring": "Account health scoring"
      },
      "methodology": "The test ran four software tasks twice each with live calls to OpenAI. In each pair, both methods started together and used the same model, question, local dataset and tool handlers. The benchmark checked structured answer fields against a reference computed from the dataset. It ignored free-text summaries.",
      "findings": [
        "Code Mode sent far fewer input tokens to the model even though it generated more output tokens. Account health scoring accounted for the largest drop in total tokens.",
        "Each method matched the reference twice on pull request triage and twice on incident diagnosis. Only Code Mode matched the account health scores. Neither method matched the refund audit in either run.",
        "On both account health runs, Code Mode reached the reference answer but took longer. A lower token count alone cannot predict which approach finishes first."
      ],
      "limits": "Eight paired runs with one model and a fixed dataset give an initial comparison. Tool discovery and execution strategy changed together. The benchmark uses local tool handlers. It measures how the model calls tools and leaves out the network overhead of MCP. Billed tokens include all input and output tokens, including cached input. Actual cost depends on pricing and cache hits.",
      "upstream": "To test this on a production task, give both approaches the same well records. Ask each to identify the well, reconcile timestamps and calculate water cut from total volumes. Check the well ID, units and result independently. The current test covers software operations only.",
      "reproduce": "Check out the linked revision in a fresh directory. Start the benchmark server from experiments/exp-001. Follow the live capture instructions for OpenAI. The default eight runs cover each of the four scenarios twice. Live calls require a provider key and may incur charges. Compare the new results.json with the archived data. Model responses and elapsed time can vary.",
      "key": "exp-001",
      "links": {
        "results": "https://github.com/khasbutdinov/agent-experiments/blob/a6e52b7eeea7880d5adefc2a06a2fa22de91e7c5/experiments/exp-001/results.json",
        "code": "https://github.com/khasbutdinov/agent-experiments/tree/a6e52b7eeea7880d5adefc2a06a2fa22de91e7c5/experiments/exp-001",
        "readme": "https://github.com/khasbutdinov/agent-experiments/blob/a6e52b7eeea7880d5adefc2a06a2fa22de91e7c5/experiments/exp-001/README.md"
      },
      "runs": [
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-26T19:21:36.140Z",
          "measurements": [
            {
              "input": 25380,
              "output": 690,
              "ms": 6006,
              "match": false
            },
            {
              "input": 2235,
              "output": 972,
              "ms": 6703,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-26T19:21:41.319Z",
          "measurements": [
            {
              "input": 9816,
              "output": 330,
              "ms": 4859,
              "match": true
            },
            {
              "input": 2118,
              "output": 282,
              "ms": 3470,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-26T19:21:48.481Z",
          "measurements": [
            {
              "input": 8867,
              "output": 324,
              "ms": 6842,
              "match": true
            },
            {
              "input": 2079,
              "output": 723,
              "ms": 6527,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-26T19:21:55.279Z",
          "measurements": [
            {
              "input": 29989,
              "output": 357,
              "ms": 5678,
              "match": false
            },
            {
              "input": 2473,
              "output": 823,
              "ms": 6469,
              "match": true
            }
          ]
        },
        {
          "scenario": "q4-churn-refund-audit",
          "at": "2026-12-26T19:22:01.947Z",
          "measurements": [
            {
              "input": 23409,
              "output": 761,
              "ms": 6348,
              "match": false
            },
            {
              "input": 2351,
              "output": 720,
              "ms": 4999,
              "match": false
            }
          ]
        },
        {
          "scenario": "pr-velocity-stale-triage",
          "at": "2026-12-26T19:22:06.151Z",
          "measurements": [
            {
              "input": 10796,
              "output": 388,
              "ms": 3818,
              "match": true
            },
            {
              "input": 1972,
              "output": 296,
              "ms": 2906,
              "match": true
            }
          ]
        },
        {
          "scenario": "incident-root-cause",
          "at": "2026-12-26T19:22:11.270Z",
          "measurements": [
            {
              "input": 8867,
              "output": 324,
              "ms": 3952,
              "match": true
            },
            {
              "input": 1888,
              "output": 735,
              "ms": 4776,
              "match": true
            }
          ]
        },
        {
          "scenario": "enterprise-health-scoring",
          "at": "2026-12-26T19:22:16.295Z",
          "measurements": [
            {
              "input": 36053,
              "output": 385,
              "ms": 3989,
              "match": false
            },
            {
              "input": 2144,
              "output": 872,
              "ms": 4698,
              "match": true
            }
          ]
        }
      ],
      "stats": {
        "count": 8,
        "sides": [
          {
            "input": 153177,
            "output": 3559,
            "tokens": 156736,
            "matches": 4,
            "median": 5268.5,
            "faster": 4
          },
          {
            "input": 17260,
            "output": 5423,
            "tokens": 22683,
            "matches": 6,
            "median": 4887.5,
            "faster": 4
          }
        ],
        "reduction": 85.52789403838301
      },
      "breakdown": {
        "q4-churn-refund-audit": {
          "count": 2,
          "sides": [
            {
              "input": 48789,
              "output": 1451,
              "tokens": 50240,
              "matches": 0,
              "median": 6177,
              "faster": 1
            },
            {
              "input": 4586,
              "output": 1692,
              "tokens": 6278,
              "matches": 0,
              "median": 5851,
              "faster": 1
            }
          ],
          "reduction": 87.50398089171975
        },
        "pr-velocity-stale-triage": {
          "count": 2,
          "sides": [
            {
              "input": 20612,
              "output": 718,
              "tokens": 21330,
              "matches": 2,
              "median": 4338.5,
              "faster": 0
            },
            {
              "input": 4090,
              "output": 578,
              "tokens": 4668,
              "matches": 2,
              "median": 3188,
              "faster": 2
            }
          ],
          "reduction": 78.11533052039381
        },
        "incident-root-cause": {
          "count": 2,
          "sides": [
            {
              "input": 17734,
              "output": 648,
              "tokens": 18382,
              "matches": 2,
              "median": 5397,
              "faster": 1
            },
            {
              "input": 3967,
              "output": 1458,
              "tokens": 5425,
              "matches": 2,
              "median": 5651.5,
              "faster": 1
            }
          ],
          "reduction": 70.48743335872048
        },
        "enterprise-health-scoring": {
          "count": 2,
          "sides": [
            {
              "input": 66042,
              "output": 742,
              "tokens": 66784,
              "matches": 0,
              "median": 4833.5,
              "faster": 2
            },
            {
              "input": 4617,
              "output": 1695,
              "tokens": 6312,
              "matches": 2,
              "median": 5583.5,
              "faster": 0
            }
          ],
          "reduction": 90.54863440344992
        }
      }
    }
  ],
  "pages": {
    "home": {
      "title": "What does the field evidence show?",
      "description": "Explore eight reports on AI in oil and gas, from drilling to production. Check the sources, try five interactive exercises and follow Weekly Intelligence.",
      "section": "Overview",
      "url": "https://khasbutdinov.github.io/ai-in-og/",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/home.png"
    },
    "weekly": {
      "title": "Weekly Intelligence",
      "description": "Read the latest Weekly Intelligence issue, browse past reading lists and subscribe to reports, experiments and weekly updates via RSS.",
      "section": "Overview",
      "url": "https://khasbutdinov.github.io/ai-in-og/weekly.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/weekly.png"
    },
    "ai": {
      "title": "AI & LLM",
      "description": "Trace an answer to its source document, production data or simulation run.",
      "section": "Research desk / 01",
      "url": "https://khasbutdinov.github.io/ai-in-og/ai.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/ai.png"
    },
    "upstream": {
      "title": "Upstream",
      "description": "Choose a task to see the input data, the decision and a field test or worked example.",
      "section": "Research desk / 02",
      "url": "https://khasbutdinov.github.io/ai-in-og/upstream.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/upstream.png"
    },
    "argentina": {
      "title": "Argentina",
      "description": "Vaca Muerta field cases, a development planning exercise and a YPF refinery case.",
      "section": "Regional desk / Argentina",
      "url": "https://khasbutdinov.github.io/ai-in-og/argentina.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/argentina.png"
    },
    "industrial": {
      "title": "Industrial Data",
      "description": "Before comparing two readings, check the asset ID, measurement point, units, timestamp and quality flag.",
      "section": "Research desk / 03",
      "url": "https://khasbutdinov.github.io/ai-in-og/industrial.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/industrial.png"
    },
    "twins": {
      "title": "Digital Twins",
      "description": "Use nearby valves to locate a vessel when the asset register and 3D model disagree.",
      "section": "Research desk / 04",
      "url": "https://khasbutdinov.github.io/ai-in-og/twins.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/twins.png"
    },
    "technology": {
      "title": "Technology Radar",
      "description": "Browse 60 examples or download the register of 55 products and modules.",
      "section": "Product index / December 2026",
      "url": "https://khasbutdinov.github.io/ai-in-og/technology.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/technology.png"
    },
    "research": {
      "title": "Research Library",
      "description": "Browse eight reports on AI in oil and gas, from drilling to maintenance. Download the research as PDF or Markdown and explore the product index.",
      "section": "Overview",
      "url": "https://khasbutdinov.github.io/ai-in-og/research.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/research.png"
    },
    "experiments": {
      "title": "Experiments",
      "description": "Compare AI systems on the same tasks. Inspect the measurements, download the data and rerun each experiment from its source.",
      "section": "Overview",
      "url": "https://khasbutdinov.github.io/ai-in-og/experiments.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/experiments.png"
    },
    "labs": {
      "title": "Labs",
      "description": "Use synthetic oilfield data to test a forecast, compare readings and trace a control decision. Explore the technology map and five interactive exercises.",
      "section": "Overview",
      "url": "https://khasbutdinov.github.io/ai-in-og/labs.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/labs.png"
    },
    "methodology": {
      "title": "Methodology",
      "description": "For each claim, identify the source, asset, operating period and comparison. Label estimates and simulations. State what the evidence leaves open.",
      "section": "Overview",
      "url": "https://khasbutdinov.github.io/ai-in-og/methodology.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/methodology.png"
    },
    "about": {
      "title": "About",
      "description": "AI in OG examines how oil and gas engineers use AI, what the field evidence shows and what to test before a pilot.",
      "section": "Overview",
      "url": "https://khasbutdinov.github.io/ai-in-og/about.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/about.png"
    },
    "exp-004": {
      "title": "Prompt Caching vs No Caching",
      "description": "The cached arm cost an estimated 59.5% less despite using more input tokens; there was no consistent speed gain.",
      "section": "EXP-004 / Experiments",
      "url": "https://khasbutdinov.github.io/ai-in-og/exp-004.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/exp-004.png",
      "date": "2026-12-31",
      "experiment": "exp-004"
    },
    "exp-003": {
      "title": "Static vs Dynamic Tool Discovery",
      "description": "Dynamic used 38.3% fewer tokens but matched 10 of 24 references versus 12 for Static in the V2 batch.",
      "section": "EXP-003 / Experiments",
      "url": "https://khasbutdinov.github.io/ai-in-og/exp-003.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/exp-003.png",
      "date": "2026-12-31",
      "experiment": "exp-003"
    },
    "exp-002": {
      "title": "Direct MCP vs Agent Delegation",
      "description": "The medium batch returned 3 of 16 matches with Direct MCP and 6 with the team. Direct was faster in 15 pairs.",
      "section": "EXP-002 / Experiments",
      "url": "https://khasbutdinov.github.io/ai-in-og/exp-002.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/exp-002.png",
      "date": "2026-12-31",
      "experiment": "exp-002"
    },
    "exp-001": {
      "title": "Classic Tool Calling vs Code Mode",
      "description": "Code Mode used fewer tokens in all eight pairs and finished first in four. Only the account health task showed a difference in accuracy.",
      "section": "EXP-001 / Experiments",
      "url": "https://khasbutdinov.github.io/ai-in-og/exp-001.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/exp-001.png",
      "date": "2026-12-26",
      "experiment": "exp-001"
    },
    "report-1": {
      "title": "Real-time production intelligence",
      "description": "A late reading can change the previous shift’s total.",
      "section": "Report 01 / Production",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-1.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-1.png",
      "date": "2026-12-17"
    },
    "report-2": {
      "title": "AI in drilling and completions",
      "description": "A vibration severity score and the chance of stuck pipe are different measures.",
      "section": "Report 02 / Drilling",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-2.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-2.png",
      "date": "2026-12-18"
    },
    "report-3": {
      "title": "Predictive maintenance and anomaly detection",
      "description": "At YPF, the software flagged rising temperatures. The crew identified the fault.",
      "section": "Report 03 / Maintenance",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-3.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-3.png",
      "date": "2026-12-18"
    },
    "report-4": {
      "title": "Reservoir engineering and production forecasting",
      "description": "Two curves fit the same readings but predict 130 and 273 bbl/d at month 24.",
      "section": "Report 04 / Reservoir",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-4.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-4.png",
      "date": "2026-12-18"
    },
    "report-5": {
      "title": "Geoscience and seismic foundation models",
      "description": "Where did fault interpretations differ at Tern?",
      "section": "Report 05 / Geoscience",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-5.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-5.png",
      "date": "2026-12-18"
    },
    "report-6": {
      "title": "Language models and AI agents in oil and gas",
      "description": "Why does VM-17 show both 13% and 25% water cut?",
      "section": "Report 06 / AI agents",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-6.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-6.png",
      "date": "2026-12-18"
    },
    "report-7": {
      "title": "Industrial data platforms, MCP and digital twins",
      "description": "Two pumps share a tag. Their peak readings occurred an hour apart.",
      "section": "Report 07 / Industrial data",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-7.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-7.png",
      "date": "2026-12-18"
    },
    "report-8": {
      "title": "Autonomous operations and physical AI",
      "description": "The model proposed 43. The operator entered 42.",
      "section": "Report 08 / Operations",
      "url": "https://khasbutdinov.github.io/ai-in-og/report-8.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/report-8.png",
      "date": "2026-12-19"
    },
    "lab-0": {
      "title": "Technology map · 60 examples",
      "description": "Filter 60 oil and gas technology examples by topic, category and type of evidence. Follow the sources for each example.",
      "section": "Interactive lab",
      "url": "https://khasbutdinov.github.io/ai-in-og/lab-0.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/lab-0.png"
    },
    "lab-4": {
      "title": "Compare two decline curves",
      "description": "Fit exponential and harmonic decline curves to the same production data and compare their forecasts at month 24.",
      "section": "Interactive lab",
      "url": "https://khasbutdinov.github.io/ai-in-og/lab-4.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/lab-4.png"
    },
    "lab-5": {
      "title": "Measure seismic overlap",
      "description": "Move a well across a synthetic seismic section. See which model puts the top of salt closer to the reference depth at the well.",
      "section": "Interactive lab",
      "url": "https://khasbutdinov.github.io/ai-in-og/lab-5.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/lab-5.png"
    },
    "lab-6": {
      "title": "Check an agent’s water cut calculation",
      "description": "Use a synthetic well record to compare the average daily water cut with water cut calculated from total volumes.",
      "section": "Interactive lab",
      "url": "https://khasbutdinov.github.io/ai-in-og/lab-6.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/lab-6.png"
    },
    "lab-7": {
      "title": "Identify the right pump",
      "description": "Compare pressure readings from two sites that use the same pump tag. Check the site, units and time window.",
      "section": "Interactive lab",
      "url": "https://khasbutdinov.github.io/ai-in-og/lab-7.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/lab-7.png"
    },
    "lab-8": {
      "title": "Trace a setpoint change",
      "description": "Read the command log for a simulated well and identify who changed the setpoint and what the controller confirmed.",
      "section": "Interactive lab",
      "url": "https://khasbutdinov.github.io/ai-in-og/lab-8.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/lab-8.png"
    },
    "weekly-2026-12-14": {
      "title": "Who made the decision?",
      "description": "In two simulations, the answer depends on a command log and a pump tag. In the YPF case, the maintenance record identifies who found the fault.",
      "section": "Weekly Intelligence",
      "url": "https://khasbutdinov.github.io/ai-in-og/weekly-2026-12-14.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/weekly-2026-12-14.png",
      "week": "2026-12-14"
    },
    "weekly-2026-12-21": {
      "title": "From a measurement to a decision",
      "description": "Trace one reading from its original sensor to the screen or recommendation an engineer sees. Which timestamp and units survive each step?",
      "section": "Weekly Intelligence",
      "url": "https://khasbutdinov.github.io/ai-in-og/weekly-2026-12-21.html",
      "image": "https://khasbutdinov.github.io/ai-in-og/previews/weekly-2026-12-21.png",
      "week": "2026-12-21"
    }
  }
};
