// Generated from content/labs/.
const scenarioData = {
  "times": [
    "08:00:00",
    "08:00:12",
    "08:00:14",
    "08:00:21",
    "08:01:21"
  ],
  "stages": [
    "Input or recommendation",
    "Command source",
    "Controller",
    "Actuator"
  ],
  "modes": [
    "Operator",
    "Automatic",
    "Timeout",
    "Stale reading"
  ],
  "paths": [
    [
      "advice",
      "manual",
      "accepted42",
      "moved42",
      "flow42"
    ],
    [
      "advice",
      "auto",
      "accepted43",
      "moved43",
      "flow43"
    ],
    [
      "advice",
      "auto",
      "timeout",
      "unknown",
      "rise"
    ],
    [
      "late",
      "rejected",
      "absent",
      "gap",
      "warning"
    ]
  ],
  "events": {
    "advice": {
      "log": "The model recommends raising the setpoint from 40 to 43 in R41.",
      "value": "40 → 43",
      "title": "Recommendation only",
      "note": "The log contains a recommendation. It shows no command yet."
    },
    "manual": {
      "log": "The operator sends C52 with a setpoint of 42.",
      "value": "Operator",
      "title": "Command sent",
      "note": "The operator chose 42. Check the controller response to C52."
    },
    "auto": {
      "log": "The automation system sends C53 with a setpoint of 43.",
      "value": "Automation",
      "title": "Command sent",
      "note": "The log identifies the sender. Check whether the controller accepted 43."
    },
    "accepted42": {
      "log": "The controller accepts C52. The setpoint reads 42.",
      "value": "Accepted",
      "title": "Setpoint confirmed",
      "note": "Check the position sensor for evidence of movement."
    },
    "accepted43": {
      "log": "The controller accepts C53. The setpoint reads 43.",
      "value": "Accepted",
      "title": "Setpoint confirmed",
      "note": "Check the position sensor for evidence of movement."
    },
    "moved42": {
      "log": "An independent sensor detects actuator movement.",
      "value": "Movement",
      "title": "The operator changed the setpoint",
      "note": "The operator entered 42. R41 proposed 43. The sensor detected movement nine seconds after C52."
    },
    "moved43": {
      "log": "An independent sensor detects actuator movement.",
      "value": "Movement",
      "title": "Automation sent the command",
      "note": "The system sent 43. The sensor detected movement nine seconds after C53."
    },
    "flow42": {
      "log": "The flow rate rises as pressure falls.",
      "title": "The operator changed the setpoint",
      "note": "The controller accepted 42. The position sensor detected movement. Pressure also changed, so the log cannot isolate the effect of C52 on flow."
    },
    "flow43": {
      "log": "The flow rate rises as pressure falls.",
      "title": "Automation sent the command",
      "note": "The controller accepted 43. The position sensor detected movement. Pressure also changed, so the log cannot isolate the effect of C53 on flow."
    },
    "timeout": {
      "log": "The deadline passes without an acknowledgement of C53.",
      "value": "Unknown",
      "uncertain": true,
      "title": "Execution unknown",
      "note": "Check the controller log before deciding whether C53 ran."
    },
    "unknown": {
      "log": "The position sensor is unavailable.",
      "value": "No data",
      "uncertain": true,
      "title": "Execution unknown",
      "note": "Neither the controller nor the sensor has confirmed what happened."
    },
    "rise": {
      "log": "The flow rate rises. The controller log remains unavailable.",
      "title": "Execution unknown",
      "note": "The increase in flow alone cannot confirm that the controller executed C53."
    },
    "late": {
      "log": "The 07:42 reading arrives at 08:00.",
      "value": "Overdue",
      "uncertain": true,
      "title": "Stale reading",
      "note": "Compare the measurement time with the arrival time."
    },
    "rejected": {
      "log": "The reading fails the freshness check.",
      "title": "Stale reading",
      "note": "The 18-minute delay blocked the calculation."
    },
    "absent": {
      "log": "The log shows no command.",
      "title": "Stale reading",
      "note": "The calculation stopped before the system could issue a command."
    },
    "gap": {
      "log": "No new position reading arrives.",
      "title": "Stale reading",
      "note": "The last position reading predates the check."
    },
    "warning": {
      "log": "The display flags a gap in telemetry.",
      "title": "Stale reading",
      "note": "The reading arrived 18 minutes late. The system blocked the calculation and recorded no command. The current actuator position remains unknown."
    }
  }
};
