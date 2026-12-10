(() => {
  "use strict";

  const LOGICAL_WIDTH = 1280;
  const LOGICAL_HEIGHT = 720;
  const MAX_LEVEL = 5;
  const PROGRESS_STORAGE_KEY = "shift-protocol-progress-v1";
  const FLOOR_BOUNDS = { x: 70, y: 76, width: 1140, height: 568 };
  const LEVEL_CONFIGS = {
    1: {
      name: "MAIN FLOOR",
      spawn: { x: 640, y: 330 },
      obstacles: [
        { x: 138, y: 158, width: 68, height: 78, type: "column" },
        { x: 268, y: 154, width: 176, height: 78, type: "rack" },
        { x: 515, y: 164, width: 68, height: 78, type: "column" },
        { x: 786, y: 148, width: 128, height: 108, type: "crate" },
        { x: 1002, y: 166, width: 156, height: 78, type: "rack" },
        { x: 134, y: 382, width: 118, height: 98, type: "crate" },
        { x: 302, y: 432, width: 68, height: 84, type: "column" },
        { x: 456, y: 376, width: 186, height: 88, type: "rack" },
        { x: 704, y: 414, width: 124, height: 98, type: "crate" },
        { x: 898, y: 346, width: 68, height: 84, type: "column" },
        { x: 1014, y: 410, width: 144, height: 82, type: "rack" },
        { x: 438, y: 548, width: 142, height: 58, type: "crate" },
        { x: 786, y: 548, width: 142, height: 58, type: "crate" },
      ],
      machines: [
        {
          id: "press-01",
          shortLabel: "P-01",
          name: "PNEUMATIC PRESS",
          x: 690,
          y: 300,
          width: 82,
          height: 70,
        },
        {
          id: "generator-02",
          shortLabel: "G-02",
          name: "COOLANT GENERATOR",
          x: 150,
          y: 265,
          width: 74,
          height: 70,
        },
      ],
      workers: [
        {
          id: "aisle-worker",
          pattern: "bounce",
          x: 560,
          y: 340,
          radius: 12,
          speed: 54,
          axis: "x",
          minimum: 280,
          maximum: 600,
          direction: 1,
          facingX: 1,
          facingY: 0,
        },
        {
          id: "inspection-worker",
          pattern: "bounce",
          x: 970,
          y: 282,
          radius: 12,
          speed: 48,
          axis: "y",
          minimum: 264,
          maximum: 326,
          direction: 1,
          facingX: 0,
          facingY: 1,
        },
      ],
      hazards: [],
    },
    2: {
      name: "GENERATOR HALL",
      spawn: { x: 640, y: 330 },
      obstacles: [
        { x: 145, y: 154, width: 145, height: 78, type: "rack" },
        { x: 365, y: 142, width: 68, height: 104, type: "column" },
        { x: 545, y: 156, width: 132, height: 82, type: "crate" },
        { x: 905, y: 148, width: 175, height: 76, type: "rack" },
        { x: 130, y: 390, width: 136, height: 82, type: "crate" },
        { x: 340, y: 392, width: 155, height: 82, type: "rack" },
        { x: 580, y: 405, width: 76, height: 105, type: "column" },
        { x: 810, y: 390, width: 145, height: 84, type: "rack" },
        { x: 1040, y: 440, width: 110, height: 88, type: "crate" },
        { x: 315, y: 555, width: 145, height: 56, type: "crate" },
        { x: 830, y: 555, width: 160, height: 56, type: "crate" },
      ],
      machines: [
        {
          id: "turbine-01",
          shortLabel: "T-01",
          name: "TURBINE CONTROL",
          x: 700,
          y: 270,
          width: 82,
          height: 70,
        },
        {
          id: "cooling-02",
          shortLabel: "C-02",
          name: "COOLING ARRAY",
          x: 1080,
          y: 270,
          width: 82,
          height: 70,
        },
      ],
      workers: [
        {
          id: "crossbay-worker",
          pattern: "waypoint-loop",
          x: 500,
          y: 260,
          radius: 12,
          speed: 76,
          waypointIndex: 1,
          facingX: 1,
          facingY: 0,
          waypoints: [
            { x: 500, y: 260 },
            { x: 570, y: 260 },
            { x: 570, y: 370 },
            { x: 500, y: 370 },
          ],
        },
        {
          id: "east-worker",
          pattern: "pause-patrol",
          x: 970,
          y: 282,
          radius: 12,
          speed: 48,
          axis: "y",
          minimum: 264,
          maximum: 326,
          direction: 1,
          pauseDuration: 0.55,
          pauseRemaining: 0,
          facingX: 0,
          facingY: 1,
        },
      ],
      hazards: [
        {
          id: "crane-sweeper",
          type: "crane",
          label: "CRANE SWEEP",
          axis: "x",
          x: 480,
          y: 520,
          width: 58,
          height: 22,
          speed: 122,
          minimum: 480,
          maximum: 780,
          direction: 1,
        },
      ],
    },
    3: {
      name: "ASSEMBLY ANNEX",
      spawn: { x: 640, y: 360 },
      startingRepairKits: 2,
      maximumRepairKits: 4,
      supplies: [
        { id: "west-spare-kit", x: 450, y: 360, amount: 1 },
        { id: "east-spare-kit", x: 850, y: 500, amount: 1 },
      ],
      obstacles: [
        { x: 130, y: 150, width: 160, height: 75, type: "rack" },
        { x: 370, y: 160, width: 68, height: 95, type: "column" },
        { x: 785, y: 155, width: 128, height: 90, type: "crate" },
        { x: 1000, y: 150, width: 160, height: 75, type: "rack" },
        { x: 125, y: 385, width: 120, height: 94, type: "crate" },
        { x: 310, y: 400, width: 155, height: 78, type: "rack" },
        { x: 550, y: 410, width: 78, height: 100, type: "column" },
        { x: 760, y: 390, width: 168, height: 84, type: "rack" },
        { x: 1040, y: 390, width: 120, height: 90, type: "crate" },
        { x: 260, y: 548, width: 150, height: 60, type: "crate" },
        { x: 515, y: 548, width: 150, height: 60, type: "crate" },
        { x: 780, y: 548, width: 150, height: 60, type: "crate" },
        { x: 1010, y: 548, width: 150, height: 60, type: "crate" },
      ],
      machines: [
        {
          id: "assembly-press-01",
          shortLabel: "A-01",
          name: "ASSEMBLY PRESS",
          x: 160,
          y: 260,
          width: 82,
          height: 70,
        },
        {
          id: "hydraulic-02",
          shortLabel: "H-02",
          name: "HYDRAULIC PUMP",
          x: 600,
          y: 250,
          width: 82,
          height: 70,
        },
        {
          id: "conveyor-03",
          shortLabel: "C-03",
          name: "CONVEYOR DRIVE",
          x: 1060,
          y: 260,
          width: 82,
          height: 70,
        },
      ],
      workers: [
        {
          id: "annex-loop-worker",
          pattern: "waypoint-loop",
          x: 300,
          y: 260,
          radius: 12,
          speed: 82,
          waypointIndex: 1,
          facingX: 1,
          facingY: 0,
          waypoints: [
            { x: 300, y: 260 },
            { x: 360, y: 260 },
            { x: 360, y: 350 },
            { x: 300, y: 350 },
          ],
        },
        {
          id: "central-patrol-worker",
          pattern: "pause-patrol",
          x: 730,
          y: 270,
          radius: 12,
          speed: 70,
          axis: "y",
          minimum: 250,
          maximum: 350,
          direction: 1,
          pauseDuration: 0.25,
          pauseRemaining: 0,
          facingX: 0,
          facingY: 1,
        },
        {
          id: "east-patrol-worker",
          pattern: "pause-patrol",
          x: 940,
          y: 350,
          radius: 12,
          speed: 72,
          axis: "x",
          minimum: 940,
          maximum: 1015,
          direction: -1,
          pauseDuration: 0.25,
          pauseRemaining: 0,
          facingX: -1,
          facingY: 0,
        },
      ],
      hazards: [
        {
          id: "annex-piston",
          type: "piston",
          label: "VERTICAL PRESS",
          axis: "y",
          x: 500,
          y: 285,
          width: 38,
          height: 54,
          speed: 82,
          minimum: 250,
          maximum: 350,
          direction: 1,
        },
        {
          id: "transfer-pallet",
          type: "moving-pallet",
          label: "MOVING PALLET",
          axis: "x",
          x: 710,
          y: 520,
          width: 64,
          height: 34,
          speed: 108,
          minimum: 680,
          maximum: 765,
          direction: 1,
        },
      ],
    },
    4: {
      name: "EMERGENCY BAY",
      spawn: { x: 640, y: 360 },
      timeLimitSeconds: 120,
      playerHealth: 3,
      obstacles: [
        { x: 145, y: 154, width: 145, height: 78, type: "rack" },
        { x: 365, y: 142, width: 68, height: 104, type: "column" },
        { x: 545, y: 156, width: 132, height: 82, type: "crate" },
        { x: 905, y: 148, width: 175, height: 76, type: "rack" },
        { x: 130, y: 390, width: 136, height: 82, type: "crate" },
        { x: 340, y: 392, width: 155, height: 82, type: "rack" },
        { x: 580, y: 405, width: 76, height: 105, type: "column" },
        { x: 810, y: 390, width: 145, height: 84, type: "rack" },
        { x: 1040, y: 440, width: 110, height: 88, type: "crate" },
        { x: 315, y: 555, width: 145, height: 56, type: "crate" },
        { x: 830, y: 555, width: 160, height: 56, type: "crate" },
      ],
      machines: [
        {
          id: "coolant-loop-01",
          shortLabel: "C-01",
          name: "COOLANT LOOP",
          priority: "HIGH",
          x: 160,
          y: 260,
          width: 82,
          height: 70,
        },
        {
          id: "boiler-regulator",
          shortLabel: "B-02",
          name: "BOILER REGULATOR",
          priority: "CRITICAL",
          failureDelaySeconds: 40,
          x: 600,
          y: 250,
          width: 82,
          height: 70,
        },
        {
          id: "power-relay-03",
          shortLabel: "P-03",
          name: "POWER RELAY",
          priority: "STANDARD",
          x: 1060,
          y: 260,
          width: 82,
          height: 70,
        },
      ],
      workers: [
        {
          id: "emergency-loop-worker",
          pattern: "waypoint-loop",
          x: 470,
          y: 260,
          radius: 12,
          speed: 94,
          waypointIndex: 1,
          facingX: 1,
          facingY: 0,
          waypoints: [
            { x: 470, y: 260 },
            { x: 550, y: 260 },
            { x: 550, y: 370 },
            { x: 470, y: 370 },
          ],
        },
        {
          id: "boiler-patrol-worker",
          pattern: "pause-patrol",
          x: 760,
          y: 270,
          radius: 12,
          speed: 82,
          axis: "y",
          minimum: 250,
          maximum: 350,
          direction: 1,
          pauseDuration: 0.2,
          pauseRemaining: 0,
          facingX: 0,
          facingY: 1,
        },
        {
          id: "relay-patrol-worker",
          pattern: "pause-patrol",
          x: 940,
          y: 350,
          radius: 12,
          speed: 88,
          axis: "x",
          minimum: 940,
          maximum: 1015,
          direction: -1,
          pauseDuration: 0.2,
          pauseRemaining: 0,
          facingX: -1,
          facingY: 0,
        },
      ],
      hazards: [
        {
          id: "emergency-crane",
          type: "crane",
          label: "EMERGENCY CRANE",
          axis: "x",
          x: 460,
          y: 520,
          width: 70,
          height: 24,
          speed: 152,
          minimum: 420,
          maximum: 800,
          direction: 1,
        },
        {
          id: "boiler-piston",
          type: "piston",
          label: "BOILER PISTON",
          axis: "y",
          x: 500,
          y: 290,
          width: 42,
          height: 58,
          speed: 98,
          minimum: 250,
          maximum: 350,
          direction: -1,
        },
      ],
    },
    5: {
      name: "FINAL FACTORY",
      spawn: { x: 640, y: 360 },
      timeLimitSeconds: 150,
      playerHealth: 3,
      startingRepairKits: 2,
      maximumRepairKits: 4,
      supplies: [
        { id: "west-repair-cache", x: 480, y: 365, amount: 1 },
        { id: "east-repair-cache", x: 875, y: 365, amount: 1 },
      ],
      obstacles: [
        { x: 140, y: 150, width: 130, height: 75, type: "rack" },
        { x: 360, y: 145, width: 62, height: 105, type: "column" },
        { x: 560, y: 150, width: 110, height: 80, type: "crate" },
        { x: 760, y: 145, width: 145, height: 75, type: "rack" },
        { x: 1010, y: 145, width: 64, height: 105, type: "column" },
        { x: 110, y: 405, width: 120, height: 90, type: "crate" },
        { x: 300, y: 410, width: 155, height: 80, type: "rack" },
        { x: 545, y: 410, width: 75, height: 105, type: "column" },
        { x: 745, y: 400, width: 155, height: 85, type: "rack" },
        { x: 1040, y: 405, width: 120, height: 92, type: "crate" },
        { x: 250, y: 555, width: 140, height: 55, type: "crate" },
        { x: 480, y: 555, width: 140, height: 55, type: "crate" },
        { x: 720, y: 555, width: 140, height: 55, type: "crate" },
        { x: 930, y: 555, width: 140, height: 55, type: "crate" },
      ],
      machines: [
        {
          id: "final-cooling-manifold",
          shortLabel: "C-01",
          name: "COOLING MANIFOLD",
          priority: "HIGH",
          x: 145,
          y: 265,
          width: 82,
          height: 70,
        },
        {
          id: "final-turbine-control",
          shortLabel: "T-02",
          name: "TURBINE CONTROL",
          priority: "STANDARD",
          x: 420,
          y: 260,
          width: 82,
          height: 70,
        },
        {
          id: "final-reactor-core",
          shortLabel: "R-03",
          name: "REACTOR CORE",
          priority: "CRITICAL",
          failureDelaySeconds: 45,
          surgeAlertText: "CORE SURGE  /  REPAIR PAUSED",
          recoveryAlertText: "CORE PRESSURE STABLE",
          x: 760,
          y: 255,
          width: 82,
          height: 70,
        },
        {
          id: "final-grid-relay",
          shortLabel: "G-04",
          name: "GRID RELAY",
          priority: "HIGH",
          x: 1055,
          y: 265,
          width: 82,
          height: 70,
        },
      ],
      workers: [
        {
          id: "final-west-loop",
          pattern: "waypoint-loop",
          x: 280,
          y: 270,
          radius: 12,
          speed: 100,
          waypointIndex: 1,
          facingX: 1,
          facingY: 0,
          waypoints: [
            { x: 280, y: 270 },
            { x: 350, y: 270 },
            { x: 350, y: 360 },
            { x: 280, y: 360 },
          ],
        },
        {
          id: "final-reactor-patrol",
          pattern: "pause-patrol",
          x: 700,
          y: 260,
          radius: 12,
          speed: 96,
          axis: "y",
          minimum: 250,
          maximum: 370,
          direction: 1,
          pauseDuration: 0.15,
          pauseRemaining: 0,
          facingX: 0,
          facingY: 1,
        },
        {
          id: "final-east-patrol",
          pattern: "pause-patrol",
          x: 930,
          y: 350,
          radius: 12,
          speed: 102,
          axis: "x",
          minimum: 930,
          maximum: 1005,
          direction: -1,
          pauseDuration: 0.15,
          pauseRemaining: 0,
          facingX: -1,
          facingY: 0,
        },
      ],
      hazards: [
        {
          id: "final-crane-sweep",
          type: "crane",
          label: "CRANE SWEEP",
          axis: "x",
          x: 420,
          y: 520,
          width: 78,
          height: 26,
          speed: 162,
          minimum: 380,
          maximum: 850,
          direction: 1,
        },
        {
          id: "reactor-piston",
          type: "piston",
          label: "REACTOR PISTON",
          axis: "y",
          x: 550,
          y: 300,
          width: 44,
          height: 62,
          speed: 112,
          minimum: 250,
          maximum: 370,
          direction: 1,
        },
        {
          id: "final-transfer-pallet",
          type: "moving-pallet",
          label: "TRANSFER PALLET",
          axis: "x",
          x: 910,
          y: 520,
          width: 74,
          height: 38,
          speed: 132,
          minimum: 880,
          maximum: 1040,
          direction: 1,
        },
      ],
    },
  };
  let currentLevel = 1;
  let STATIC_OBSTACLES = LEVEL_CONFIGS[1].obstacles;
  let MACHINES = LEVEL_CONFIGS[1].machines.map((machine) => ({
    ...machine,
    repairProgress: 0,
    repaired: false,
  }));
  let WORKERS = LEVEL_CONFIGS[1].workers.map((worker) => ({
    ...worker,
    walkingTime: 0,
  }));
  let HAZARDS = [];
  let SUPPLIES = [];
  let REPAIR_KITS = 0;
  let MAX_REPAIR_KITS = 0;
  let SCORE = 0;
  let LEVEL_START_SCORE = 0;
  let BEST_SCORE = 0;
  let HIGHEST_UNLOCKED_LEVEL = 1;
  let RESUME_LEVEL = 1;
  let RESUME_SCORE = 0;
  let EMERGENCY_COMPLETION_BONUS = 0;
  let resourceFeedbackTime = 0;
  let resourceFeedbackText = "";
  let PLAYER_HEALTH = 0;
  let MAX_PLAYER_HEALTH = 0;
  let EMERGENCY_TIME_REMAINING = 0;
  let PLAYER_DAMAGE_COOLDOWN = 0;
  let emergencyAlertTime = 0;
  let emergencyAlertText = "";
  let gameOver = false;
  let gameOverReason = "";
  let isPaused = false;
  let COLLISION_OBSTACLES = [...STATIC_OBSTACLES, ...MACHINES];
  const PLAYER_RADIUS = 15;
  const PLAYER_SPEED = 220;
  const REPAIR_INTERACTION_RANGE = 74;
  const REPAIR_DURATION_SECONDS = 3;
  const REPAIR_KIT_LEVELS = new Set([3, 5]);
  const SURVIVAL_LEVELS = new Set([4, 5]);
  const PRECISION_CYCLE_SECONDS = 1.8;
  const PRECISION_PERFECT_TOLERANCE = 0.055;
  const PRECISION_GOOD_TOLERANCE = 0.17;
  const PRECISION_PERFECT_PROGRESS = 0.34;
  const PRECISION_GOOD_PROGRESS = 0.22;
  const PRECISION_MISS_PENALTY = 0.1;
  const MOVEMENT_KEYS = new Set([
    "arrowup",
    "arrowdown",
    "arrowleft",
    "arrowright",
    "w",
    "a",
    "s",
    "d",
  ]);
  const heldKeys = new Set();
  let workerContactTime = 0;
  let hazardContactTime = 0;
  let repairTimingTime = 0;
  let levelComplete = false;
  let campaignVictory = false;
  const player = {
    x: 640,
    y: 330,
    facingX: 0,
    facingY: -1,
    walkingTime: 0,
  };
  const canvas = document.querySelector("#game-canvas");
  const context = canvas?.getContext("2d");
  const facilityLabel = document.querySelector(".frame-label-left");
  const levelLabel = document.querySelector(".frame-label-right");
  const pauseButton = document.querySelector("#pause-button");
  const restartButton = document.querySelector("#restart-button");

  if (!(canvas instanceof HTMLCanvasElement) || !context) {
    throw new Error("Unable to initialize the game canvas.");
  }
  if (!facilityLabel || !levelLabel) {
    throw new Error("Unable to initialize the game status labels.");
  }
  if (
    !(pauseButton instanceof HTMLButtonElement) ||
    !(restartButton instanceof HTMLButtonElement)
  ) {
    throw new Error("Unable to initialize the game controls.");
  }

  function drawFloor() {
    const gradient = context.createLinearGradient(0, 76, 0, 644);
    gradient.addColorStop(0, "#343d40");
    gradient.addColorStop(0.52, "#2c3538");
    gradient.addColorStop(1, "#252e31");
    context.fillStyle = gradient;
    context.fillRect(
      FLOOR_BOUNDS.x,
      FLOOR_BOUNDS.y,
      FLOOR_BOUNDS.width,
      FLOOR_BOUNDS.height
    );

    context.save();
    context.beginPath();
    context.rect(
      FLOOR_BOUNDS.x,
      FLOOR_BOUNDS.y,
      FLOOR_BOUNDS.width,
      FLOOR_BOUNDS.height
    );
    context.clip();

    context.strokeStyle = "rgba(196, 209, 207, 0.075)";
    context.lineWidth = 1;
    for (let x = FLOOR_BOUNDS.x; x <= 1210; x += 64) {
      context.beginPath();
      context.moveTo(x, FLOOR_BOUNDS.y);
      context.lineTo(x, 644);
      context.stroke();
    }
    for (let y = FLOOR_BOUNDS.y; y <= 644; y += 64) {
      context.beginPath();
      context.moveTo(FLOOR_BOUNDS.x, y);
      context.lineTo(1210, y);
      context.stroke();
    }

    const glow = context.createRadialGradient(
      LOGICAL_WIDTH / 2,
      360,
      80,
      LOGICAL_WIDTH / 2,
      360,
      620
    );
    glow.addColorStop(0, "rgba(111, 130, 126, 0.14)");
    glow.addColorStop(1, "rgba(13, 19, 24, 0.18)");
    context.fillStyle = glow;
    context.fillRect(
      FLOOR_BOUNDS.x,
      FLOOR_BOUNDS.y,
      FLOOR_BOUNDS.width,
      FLOOR_BOUNDS.height
    );

    context.fillStyle = "rgba(12, 18, 19, 0.14)";
    for (let x = 88; x < 1200; x += 64) {
      for (let y = 94; y < 630; y += 64) {
        context.fillRect(x, y, 2, 2);
      }
    }
    context.restore();

    context.strokeStyle = "rgba(193, 205, 200, 0.4)";
    context.lineWidth = 2;
    context.strokeRect(
      FLOOR_BOUNDS.x,
      FLOOR_BOUNDS.y,
      FLOOR_BOUNDS.width,
      FLOOR_BOUNDS.height
    );
  }

  function drawHazardStripe(x, y, width, height, stripeWidth) {
    context.save();
    context.beginPath();
    context.rect(x, y, width, height);
    context.clip();
    context.fillStyle = "#d39a2e";
    context.fillRect(x, y, width, height);
    context.strokeStyle = "rgba(22, 27, 28, 0.9)";
    context.lineWidth = stripeWidth;
    for (let offset = -height; offset < width + height; offset += stripeWidth * 2) {
      context.beginPath();
      context.moveTo(x + offset, y + height);
      context.lineTo(x + offset + height, y);
      context.stroke();
    }
    context.restore();
  }

  function drawWall(x, y, width, height, horizontal) {
    const gradient = context.createLinearGradient(
      horizontal ? 0 : x,
      horizontal ? y : 0,
      horizontal ? 0 : x + width,
      horizontal ? y + height : 0
    );
    gradient.addColorStop(0, "#596267");
    gradient.addColorStop(0.45, "#3d474c");
    gradient.addColorStop(1, "#252e33");
    context.fillStyle = gradient;
    context.fillRect(x, y, width, height);
    context.strokeStyle = "rgba(190, 202, 202, 0.22)";
    context.lineWidth = 2;
    context.strokeRect(x + 1, y + 1, width - 2, height - 2);

    if (horizontal) {
      context.fillStyle = "rgba(12, 17, 19, 0.26)";
      context.fillRect(x, y + height - 10, width, 5);
      for (let panelX = x + 24; panelX < x + width; panelX += 112) {
        context.strokeStyle = "rgba(196, 205, 204, 0.12)";
        context.lineWidth = 1;
        context.strokeRect(panelX, y + 10, 96, Math.max(12, height - 25));
      }
    } else {
      context.fillStyle = "rgba(12, 17, 19, 0.28)";
      context.fillRect(x + width - 9, y, 5, height);
      for (let panelY = y + 24; panelY < y + height; panelY += 112) {
        context.strokeStyle = "rgba(196, 205, 204, 0.12)";
        context.lineWidth = 1;
        context.strokeRect(x + 9, panelY, Math.max(12, width - 24), 96);
      }
    }
  }

  function drawStaticObstacle(obstacle) {
    const { x, y, width, height, type } = obstacle;
    context.fillStyle = "rgba(5, 9, 10, 0.4)";
    context.fillRect(x + 8, y + 10, width, height);

    const body = context.createLinearGradient(x, y, x + width, y + height);
    if (type === "column") {
      body.addColorStop(0, "#576267");
      body.addColorStop(1, "#303a3e");
    } else if (type === "rack") {
      body.addColorStop(0, "#465257");
      body.addColorStop(1, "#293337");
    } else {
      body.addColorStop(0, "#596365");
      body.addColorStop(1, "#343d40");
    }

    context.fillStyle = body;
    context.fillRect(x, y, width, height);
    context.strokeStyle = "#758084";
    context.lineWidth = 2;
    context.strokeRect(x + 1, y + 1, width - 2, height - 2);
    context.strokeStyle = "rgba(12, 18, 20, 0.72)";
    context.lineWidth = 3;
    context.strokeRect(x + 6, y + 6, width - 12, height - 12);

    if (type === "column") {
      drawHazardStripe(x + 7, y + 7, width - 14, 11, 5);
      context.fillStyle = "#20292d";
      context.fillRect(x + 13, y + 25, width - 26, height - 38);
      context.fillStyle = "rgba(171, 183, 181, 0.48)";
      context.fillRect(x + 18, y + 31, 4, height - 50);
      context.fillRect(x + width - 22, y + 31, 4, height - 50);
    } else if (type === "rack") {
      const shelfCount = Math.max(2, Math.floor(width / 52));
      context.fillStyle = "#1c262a";
      context.fillRect(x + 10, y + 12, width - 20, height - 24);
      context.fillStyle = "#6e7a7c";
      context.fillRect(x + 10, y + height * 0.48, width - 20, 5);
      context.fillRect(x + 10, y + height - 18, width - 20, 5);
      for (let index = 0; index < shelfCount; index += 1) {
        const shelfX = x + 17 + index * ((width - 34) / shelfCount);
        context.fillStyle = index % 2 === 0 ? "#a77731" : "#53656a";
        context.fillRect(shelfX, y + 20, 13, height - 45);
        context.fillStyle = "rgba(224, 231, 222, 0.22)";
        context.fillRect(shelfX + 2, y + 22, 2, height - 49);
      }
    } else {
      context.strokeStyle = "rgba(194, 203, 198, 0.52)";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(x + 13, y + 13);
      context.lineTo(x + width - 13, y + height - 13);
      context.moveTo(x + width - 13, y + 13);
      context.lineTo(x + 13, y + height - 13);
      context.stroke();
      context.fillStyle = "rgba(18, 25, 27, 0.42)";
      context.fillRect(x + width * 0.36, y + 9, width * 0.28, height - 18);
      context.strokeStyle = "rgba(207, 214, 208, 0.28)";
      context.lineWidth = 1;
      context.strokeRect(x + width * 0.36, y + 9, width * 0.28, height - 18);
    }

    context.fillStyle = "#aab5b4";
    for (const [boltX, boltY] of [
      [x + 8, y + 8],
      [x + width - 8, y + 8],
      [x + 8, y + height - 8],
      [x + width - 8, y + height - 8],
    ]) {
      context.beginPath();
      context.arc(boltX, boltY, 2, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawAisleMarkings() {
    context.save();
    context.setLineDash([18, 14]);
    context.strokeStyle = "rgba(230, 177, 69, 0.48)";
    context.lineWidth = 3;
    context.beginPath();
    if (currentLevel === 1) {
      context.moveTo(392, 260);
      context.lineTo(392, 530);
      context.moveTo(888, 260);
      context.lineTo(888, 530);
    } else if (currentLevel === 2) {
      context.moveTo(470, 266);
      context.lineTo(470, 498);
      context.moveTo(810, 266);
      context.lineTo(810, 498);
      context.moveTo(470, 382);
      context.lineTo(810, 382);
    } else if (currentLevel === 3) {
      for (const aisleX of [285, 500, 780, 995]) {
        context.moveTo(aisleX, 245);
        context.lineTo(aisleX, 525);
      }
      context.moveTo(285, 382);
      context.lineTo(995, 382);
    } else if (currentLevel === 4) {
      for (const aisleX of [300, 505, 775, 980]) {
        context.moveTo(aisleX, 250);
        context.lineTo(aisleX, 520);
      }
      context.moveTo(300, 382);
      context.lineTo(980, 382);
    } else {
      for (const aisleX of [280, 500, 780, 1000]) {
        context.moveTo(aisleX, 245);
        context.lineTo(aisleX, 530);
      }
      context.moveTo(280, 375);
      context.lineTo(1000, 375);
    }
    context.stroke();
    context.restore();

    context.fillStyle = "rgba(207, 218, 210, 0.36)";
    context.font = "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.16em";
    context.textAlign = "center";
    context.fillText(
      currentLevel === 1
        ? "SERVICE AISLE"
        : currentLevel === 2
          ? "CROSS-BAY WALKWAY"
          : currentLevel === 3
            ? "ASSEMBLY TRANSIT"
            : currentLevel === 4
              ? "EMERGENCY ROUTE"
              : "CROSS-PLANT ROUTE",
      640,
      currentLevel === 1 ? 310 : currentLevel === 2 ? 368 : 376
    );
    context.strokeStyle = "rgba(207, 218, 210, 0.25)";
    context.lineWidth = 1;
    context.beginPath();
    const aisleLabelY =
      currentLevel === 1 ? 322 : currentLevel === 2 ? 380 : 388;
    context.moveTo(540, aisleLabelY);
    context.lineTo(740, aisleLabelY);
    context.stroke();
  }

  function drawWorkerRoutes() {
    context.save();
    context.setLineDash([8, 12]);
    context.strokeStyle = "rgba(240, 94, 82, 0.22)";
    context.lineWidth = 2;
    for (const worker of WORKERS) {
      context.beginPath();
      if (worker.pattern === "waypoint-loop") {
        const [firstWaypoint, ...remainingWaypoints] = worker.waypoints;
        context.moveTo(firstWaypoint.x, firstWaypoint.y);
        for (const waypoint of remainingWaypoints) {
          context.lineTo(waypoint.x, waypoint.y);
        }
        context.closePath();
      } else if (worker.axis === "x") {
        context.moveTo(worker.minimum, worker.y);
        context.lineTo(worker.maximum, worker.y);
      } else {
        context.moveTo(worker.x, worker.minimum);
        context.lineTo(worker.x, worker.maximum);
      }
      context.stroke();
    }
    context.restore();

    context.fillStyle = "rgba(240, 126, 111, 0.58)";
    context.font = "700 9px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    WORKERS.forEach((worker, index) => {
      let labelX;
      let labelY;
      let label;
      if (worker.pattern === "waypoint-loop") {
        labelX = worker.waypoints[0].x;
        labelY = worker.waypoints[0].y - 14;
        label = `LOOP ${String.fromCharCode(65 + index)}`;
      } else if (worker.axis === "x") {
        labelX = worker.minimum;
        labelY = worker.y - 14;
        label = `PATROL ${String.fromCharCode(65 + index)}`;
      } else {
        labelX = worker.x + 14;
        labelY = worker.minimum + 11;
        label = `PATROL ${String.fromCharCode(65 + index)}`;
      }
      context.textAlign = "left";
      context.fillText(label, labelX, labelY);
    });
  }

  function drawWorker(worker) {
    const facingAngle = Math.atan2(worker.facingY, worker.facingX) + Math.PI / 2;
    const stride = Math.sin(worker.walkingTime * 13) * 1.5;

    context.save();
    context.translate(worker.x, worker.y);
    context.rotate(facingAngle);

    context.fillStyle = "rgba(5, 9, 10, 0.52)";
    context.beginPath();
    context.ellipse(1, 8, 14, 8, 0, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = "rgba(240, 94, 82, 0.8)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(0, 0, worker.radius + 3, 0, Math.PI * 2);
    context.stroke();

    context.fillStyle = "#18252b";
    context.fillRect(-6, 6 + stride, 5, 7);
    context.fillRect(1, 6 - stride, 5, 7);
    context.fillStyle = "#aab7b9";
    context.fillRect(-7, 11 + stride, 7, 3);
    context.fillRect(0, 11 - stride, 7, 3);

    context.fillStyle = "#25566a";
    context.fillRect(-11, -5, 5, 11);
    context.fillRect(6, -5, 5, 11);
    context.fillStyle = "#367d91";
    context.beginPath();
    context.moveTo(-7, -8);
    context.lineTo(7, -8);
    context.lineTo(9, 4);
    context.lineTo(6, 9);
    context.lineTo(-6, 9);
    context.lineTo(-9, 4);
    context.closePath();
    context.fill();
    context.strokeStyle = "#80b5b8";
    context.lineWidth = 1;
    context.stroke();

    context.fillStyle = "#f1d36d";
    context.fillRect(-7, -2, 14, 2);
    context.fillStyle = "#c5b958";
    context.beginPath();
    context.ellipse(0, -9, 8, 6, 0, Math.PI, Math.PI * 2);
    context.fill();
    context.fillRect(-9, -10, 18, 2);
    context.fillStyle = "#f05e52";
    context.beginPath();
    context.arc(0, -16, 3, 0, Math.PI * 2);
    context.fill();

    context.restore();
  }

  function drawWorkers() {
    for (const worker of WORKERS) {
      drawWorker(worker);
    }
  }

  function drawHazardRoutes() {
    for (const hazard of HAZARDS) {
      const vertical = hazard.axis === "y";
      context.save();
      context.setLineDash([10, 10]);
      context.strokeStyle = "rgba(240, 94, 82, 0.35)";
      context.lineWidth = 2;
      context.beginPath();
      if (vertical) {
        context.moveTo(hazard.x, hazard.minimum);
        context.lineTo(hazard.x, hazard.maximum);
      } else {
        context.moveTo(hazard.minimum, hazard.y);
        context.lineTo(hazard.maximum, hazard.y);
      }
      context.stroke();
      context.restore();

      context.fillStyle = "rgba(240, 126, 111, 0.72)";
      context.font = "700 9px Segoe UI, Arial, sans-serif";
      context.letterSpacing = "0.12em";
      context.textAlign = "center";
      context.fillText(
        `${hazard.label || "MOVING HAZARD"}  /  KEEP CLEAR`,
        vertical ? hazard.x : (hazard.minimum + hazard.maximum) / 2,
        vertical
          ? (hazard.minimum + hazard.maximum) / 2
          : hazard.y - hazard.height / 2 - 12
      );
    }
  }

  function drawDynamicHazard(hazard) {
    const x = hazard.x - hazard.width / 2;
    const y = hazard.y - hazard.height / 2;
    const glow = context.createRadialGradient(
      hazard.x,
      hazard.y,
      2,
      hazard.x,
      hazard.y,
      54
    );
    glow.addColorStop(0, "rgba(240, 94, 82, 0.2)");
    glow.addColorStop(1, "rgba(240, 94, 82, 0)");
    context.fillStyle = glow;
    context.fillRect(hazard.x - 54, hazard.y - 54, 108, 108);

    if (hazard.type === "piston") {
      context.fillStyle = "rgba(5, 9, 10, 0.58)";
      context.fillRect(x + 4, y + 5, hazard.width, hazard.height);
      context.fillStyle = "#374247";
      context.fillRect(x + 3, y, hazard.width - 6, hazard.height);
      context.strokeStyle = "#e7b248";
      context.lineWidth = 2;
      context.strokeRect(x + 1, y + 1, hazard.width - 2, hazard.height - 2);
      context.fillStyle = "#1c2528";
      context.fillRect(x + 8, y + 5, hazard.width - 16, hazard.height - 10);
      drawHazardStripe(
        x + 5,
        y + hazard.height * 0.38,
        hazard.width - 10,
        10,
        4
      );
      context.fillStyle = "#f05e52";
      context.beginPath();
      context.arc(hazard.x, y + hazard.height / 2, 4, 0, Math.PI * 2);
      context.fill();
      return;
    }

    if (hazard.type === "moving-pallet") {
      context.fillStyle = "rgba(5, 9, 10, 0.58)";
      context.fillRect(x + 4, y + 6, hazard.width, hazard.height);
      context.fillStyle = "#344145";
      context.fillRect(x, y, hazard.width, hazard.height);
      context.strokeStyle = "#e7b248";
      context.lineWidth = 2;
      context.strokeRect(x + 1, y + 1, hazard.width - 2, hazard.height - 2);
      context.strokeStyle = "rgba(204, 216, 212, 0.68)";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(x + 8, y + 6);
      context.lineTo(x + hazard.width - 8, y + hazard.height - 6);
      context.moveTo(x + hazard.width - 8, y + 6);
      context.lineTo(x + 8, y + hazard.height - 6);
      context.stroke();
      context.fillStyle = "#f05e52";
      for (const wheelX of [x + 12, x + hazard.width - 12]) {
        context.beginPath();
        context.arc(wheelX, y + hazard.height - 4, 4, 0, Math.PI * 2);
        context.fill();
      }
      return;
    }

    context.fillStyle = "rgba(5, 9, 10, 0.55)";
    context.fillRect(x + 4, y + 6, hazard.width, hazard.height);
    drawHazardStripe(x, y, hazard.width, hazard.height, 7);
    context.strokeStyle = "#e7b248";
    context.lineWidth = 2;
    context.strokeRect(x + 1, y + 1, hazard.width - 2, hazard.height - 2);

    context.fillStyle = "#242b2d";
    context.fillRect(hazard.x - 9, y + 3, 18, hazard.height - 6);
    context.fillStyle = "#f05e52";
    for (const lightX of [x + 7, x + hazard.width - 7]) {
      context.beginPath();
      context.arc(lightX, hazard.y, 3, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawDynamicHazards() {
    for (const hazard of HAZARDS) {
      drawDynamicHazard(hazard);
    }
  }

  function drawRepairMachine(machine) {
    const centerX = machine.x + machine.width / 2;
    const centerY = machine.y + machine.height / 2;
    const nearby = getNearbyMachine() === machine;
    const statusColor = machine.repaired
      ? "#62c9d2"
      : machine.temporarilyFailed || machine.priority === "CRITICAL"
        ? "#ffb52e"
        : "#f05e52";

    if (nearby && !machine.repaired) {
      context.save();
      context.setLineDash([5, 7]);
      context.strokeStyle = "rgba(255, 181, 46, 0.68)";
      context.lineWidth = 2;
      context.beginPath();
      context.arc(centerX, centerY, REPAIR_INTERACTION_RANGE, 0, Math.PI * 2);
      context.stroke();
      context.restore();
    }

    context.fillStyle = "rgba(5, 9, 10, 0.5)";
    context.fillRect(machine.x + 8, machine.y + 10, machine.width, machine.height);

    const housing = context.createLinearGradient(
      machine.x,
      machine.y,
      machine.x + machine.width,
      machine.y + machine.height
    );
    housing.addColorStop(0, "#347184");
    housing.addColorStop(0.5, "#245360");
    housing.addColorStop(1, "#183640");
    context.fillStyle = housing;
    context.fillRect(machine.x, machine.y, machine.width, machine.height);
    context.strokeStyle = "#83a3a6";
    context.lineWidth = 2;
    context.strokeRect(
      machine.x + 1,
      machine.y + 1,
      machine.width - 2,
      machine.height - 2
    );

    drawHazardStripe(machine.x + 5, machine.y + 5, machine.width - 10, 8, 4);
    context.fillStyle = "#101c21";
    context.fillRect(machine.x + 9, machine.y + 18, 40, 35);
    context.strokeStyle = "rgba(166, 198, 197, 0.55)";
    context.lineWidth = 1;
    context.strokeRect(machine.x + 9, machine.y + 18, 40, 35);

    context.fillStyle = machine.repaired
      ? "#13343a"
      : machine.temporarilyFailed
        ? "#45331c"
        : "#321f21";
    context.fillRect(machine.x + 14, machine.y + 23, 30, 20);
    context.fillStyle = statusColor;
    context.beginPath();
    context.arc(machine.x + 20, machine.y + 29, 3, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = machine.repaired ? "#a4e7e5" : "#ffcf70";
    context.font = machine.temporarilyFailed
      ? "700 9px Segoe UI, Arial, sans-serif"
      : "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.textAlign = "left";
    context.fillText(
      machine.repaired ? "OK" : machine.temporarilyFailed ? "HOT" : "FAULT",
      machine.x + 25,
      machine.y + 31
    );

    context.fillStyle = "#14262c";
    context.fillRect(machine.x + 55, machine.y + 18, 18, 35);
    context.fillStyle = "#9caeae";
    for (let ventY = machine.y + 22; ventY < machine.y + 49; ventY += 6) {
      context.fillRect(machine.x + 59, ventY, 10, 2);
    }
    context.fillStyle = "rgba(204, 224, 218, 0.62)";
    context.font = "600 9px Segoe UI, Arial, sans-serif";
    context.textAlign = "center";
    context.fillText(machine.shortLabel, centerX, machine.y + machine.height - 5);

    context.fillStyle = statusColor;
    context.beginPath();
    context.arc(machine.x + machine.width - 8, machine.y + 8, 3, 0, Math.PI * 2);
    context.fill();
  }

  function drawRepairHud() {
    const repairedCount = MACHINES.filter((machine) => machine.repaired).length;
    const nearbyMachine = getNearbyMachine();
    const panelX = 356;
    const panelY = MACHINES.length > 2 ? 76 : 85;
    const panelWidth = 568;
    const panelHeight =
      MACHINES.length > 3 ? 86 : MACHINES.length > 2 ? 72 : 57;
    const rowSpacing = MACHINES.length > 2 ? 14 : 17;

    context.fillStyle = "rgba(11, 18, 21, 0.9)";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.strokeStyle = "rgba(149, 171, 173, 0.42)";
    context.lineWidth = 1;
    context.strokeRect(
      panelX + 0.5,
      panelY + 0.5,
      panelWidth - 1,
      panelHeight - 1
    );
    context.fillStyle = levelComplete ? "#62c9d2" : "#ffb52e";
    context.fillRect(panelX, panelY, 3, panelHeight);

    context.textAlign = "left";
    context.fillStyle = "#dce4e3";
    context.font = "700 12px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.fillText(
      `LEVEL 0${currentLevel}  /  REPAIR OBJECTIVES`,
      panelX + 14,
      panelY + 14
    );
    context.textAlign = "center";
    context.fillStyle = SURVIVAL_LEVELS.has(currentLevel)
      ? "#ffcf70"
      : "#62c9d2";
    context.font = "700 9px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.06em";
    context.fillText(
      currentLevel === 5
        ? `TIME ${formatEmergencyTime()}  /  HP ${PLAYER_HEALTH}/${MAX_PLAYER_HEALTH}  /  KITS ${REPAIR_KITS}/${MAX_REPAIR_KITS}  /  RUN ${SCORE}`
        : REPAIR_KIT_LEVELS.has(currentLevel)
          ? `RUN ${SCORE}  /  KITS ${REPAIR_KITS}/${MAX_REPAIR_KITS}`
          : SURVIVAL_LEVELS.has(currentLevel)
            ? `TIME ${formatEmergencyTime()}  /  HP ${PLAYER_HEALTH}/${MAX_PLAYER_HEALTH}  /  RUN ${SCORE}`
            : `RUN ${SCORE}`,
      panelX + panelWidth / 2,
      panelY + 14
    );
    context.textAlign = "right";
    context.fillStyle = levelComplete ? "#62c9d2" : "#dce4e3";
    context.font = "700 11px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText(
      `${repairedCount} / ${MACHINES.length} REPAIRED`,
      panelX + panelWidth - 14,
      panelY + 14
    );

    MACHINES.forEach((machine, index) => {
      const rowY = panelY + 22 + index * rowSpacing;
      const isNearby = nearbyMachine === machine;
      context.textAlign = "left";
      context.fillStyle = machine.repaired
        ? "#62c9d2"
        : machine.priority === "CRITICAL"
          ? "#ffcf70"
          : "#c5d0d1";
      context.font = "700 9px Segoe UI, Arial, sans-serif";
      context.fillText(machine.name, panelX + 14, rowY + 8);

      const progressX = panelX + 190;
      const progressWidth = 190;
      context.fillStyle = "#263238";
      context.fillRect(progressX, rowY + 1, progressWidth, 6);
      context.fillStyle = machine.repaired ? "#62c9d2" : "#ffb52e";
      context.fillRect(
        progressX,
        rowY + 1,
        progressWidth * machine.repairProgress,
        6
      );

      context.fillStyle = "#96a5a7";
      context.font = "600 8px Segoe UI, Arial, sans-serif";
      context.textAlign = "left";
      context.fillText(
        `${Math.round(machine.repairProgress * 100)}%`,
        progressX + progressWidth + 8,
        rowY + 8
      );

      if (currentLevel === 2) {
        context.fillStyle = "#96a5a7";
        context.font = "700 8px Segoe UI, Arial, sans-serif";
        context.textAlign = "left";
        context.fillText(
          `ACC ${formatPrecisionAccuracy(machine)}`,
          progressX + progressWidth + 45,
          rowY + 8
        );
      }

      context.fillStyle = machine.repaired
        ? "#62c9d2"
        : machine.temporarilyFailed
          ? "#f08070"
          : SURVIVAL_LEVELS.has(currentLevel) && machine.failureDelaySeconds
            ? "#ffcf70"
            : isNearby
              ? REPAIR_KIT_LEVELS.has(currentLevel) &&
                !machine.repairStarted &&
                REPAIR_KITS === 0
                ? "#f08070"
                : currentLevel === 2 && machine.feedbackTime > 0
                  ? machine.lastFeedbackColor
                  : "#ffcf70"
              : "#f08070";
      context.font = "700 8px Segoe UI, Arial, sans-serif";
      context.textAlign = "right";
      context.fillText(
        machine.repaired
          ? "REPAIRED"
          : machine.temporarilyFailed
            ? `SURGE ${Math.ceil(machine.temporaryFailureRemaining)}s`
            : SURVIVAL_LEVELS.has(currentLevel) && machine.failureDelaySeconds
              ? `CRITICAL ${Math.ceil(machine.failureCountdown)}s`
              : isNearby
                ? currentLevel === 2
                  ? machine.feedbackTime > 0
                    ? machine.lastFeedback
                    : "TAP E"
                  : REPAIR_KIT_LEVELS.has(currentLevel) &&
                    !machine.repairStarted &&
                    REPAIR_KITS === 0
                    ? "NO KIT"
                    : "HOLD E"
                : "FAULT / APPROACH",
        panelX + panelWidth - 14,
        rowY + 8
      );
    });
  }

  function formatEmergencyTime() {
    const totalSeconds = Math.ceil(EMERGENCY_TIME_REMAINING);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function formatPrecisionAccuracy(machine) {
    if (machine.precisionAttempts === 0) {
      return "--";
    }

    return `${Math.round(
      (machine.precisionHits / machine.precisionAttempts) * 100
    )}%`;
  }

  function drawPrecisionGauge(machine) {
    if (currentLevel !== 2 || !machine || machine.repaired) {
      return;
    }

    const gaugeWidth = 132;
    const gaugeHeight = 29;
    const gaugeX = Math.max(
      8,
      Math.min(LOGICAL_WIDTH - gaugeWidth - 8, player.x - gaugeWidth / 2)
    );
    const gaugeY = Math.max(150, player.y - 54);
    const trackX = gaugeX + 9;
    const trackY = gaugeY + 19;
    const trackWidth = gaugeWidth - 18;
    const phase =
      (repairTimingTime % PRECISION_CYCLE_SECONDS) /
      PRECISION_CYCLE_SECONDS;
    const feedbackVisible = machine.feedbackTime > 0;

    context.fillStyle = "rgba(11, 18, 21, 0.94)";
    context.fillRect(gaugeX, gaugeY, gaugeWidth, gaugeHeight);
    context.strokeStyle = feedbackVisible
      ? machine.lastFeedbackColor
      : "rgba(149, 171, 173, 0.62)";
    context.lineWidth = 1;
    context.strokeRect(
      gaugeX + 0.5,
      gaugeY + 0.5,
      gaugeWidth - 1,
      gaugeHeight - 1
    );
    context.textAlign = "center";
    context.font = "700 8px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillStyle = feedbackVisible
      ? machine.lastFeedbackColor
      : "#dce4e3";
    context.fillText(
      feedbackVisible ? machine.lastFeedback : "PRESS E IN CYAN ZONE",
      gaugeX + gaugeWidth / 2,
      gaugeY + 11
    );

    context.fillStyle = "#263238";
    context.fillRect(trackX, trackY, trackWidth, 5);
    context.fillStyle = "rgba(98, 201, 210, 0.48)";
    context.fillRect(
      trackX + trackWidth * 0.33,
      trackY,
      trackWidth * 0.34,
      5
    );
    context.fillStyle = "rgba(98, 201, 210, 0.95)";
    context.fillRect(
      trackX +
        trackWidth * (0.5 - PRECISION_PERFECT_TOLERANCE),
      trackY,
      trackWidth * PRECISION_PERFECT_TOLERANCE * 2,
      5
    );
    context.fillStyle = "#dce4e3";
    context.fillRect(
      trackX + trackWidth * phase - 1,
      trackY - 2,
      2,
      9
    );
  }

  function drawSupplyPickups() {
    for (const supply of SUPPLIES) {
      if (supply.collected) {
        continue;
      }

      context.save();
      context.fillStyle = "rgba(98, 201, 210, 0.14)";
      context.beginPath();
      context.arc(supply.x, supply.y, 19, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#1d3035";
      context.fillRect(supply.x - 12, supply.y - 9, 24, 18);
      context.strokeStyle = "#62c9d2";
      context.lineWidth = 1.5;
      context.strokeRect(supply.x - 11.5, supply.y - 8.5, 23, 17);
      context.fillStyle = "#ffcf70";
      context.fillRect(supply.x - 1.5, supply.y - 6, 3, 12);
      context.fillRect(supply.x - 6, supply.y - 1.5, 12, 3);
      context.fillStyle = "#a9e3e3";
      context.font = "700 8px Segoe UI, Arial, sans-serif";
      context.letterSpacing = "0.08em";
      context.textAlign = "center";
      context.fillText("SPARE KIT", supply.x, supply.y + 25);
      context.restore();
    }
  }

  function drawResourceFeedback() {
    if (resourceFeedbackTime <= 0) {
      return;
    }

    const feedbackWidth = 144;
    const feedbackHeight = 24;
    const feedbackX = Math.max(
      8,
      Math.min(
        LOGICAL_WIDTH - feedbackWidth - 8,
        player.x - feedbackWidth / 2
      )
    );
    const feedbackY = Math.max(150, player.y - 56);
    context.fillStyle = "rgba(11, 18, 21, 0.94)";
    context.fillRect(feedbackX, feedbackY, feedbackWidth, feedbackHeight);
    context.strokeStyle =
      resourceFeedbackText === "NO REPAIR KITS" ? "#f08070" : "#62c9d2";
    context.lineWidth = 1;
    context.strokeRect(
      feedbackX + 0.5,
      feedbackY + 0.5,
      feedbackWidth - 1,
      feedbackHeight - 1
    );
    context.fillStyle =
      resourceFeedbackText === "NO REPAIR KITS" ? "#f08070" : "#a9e3e3";
    context.font = "700 9px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.textAlign = "center";
    context.fillText(
      resourceFeedbackText,
      feedbackX + feedbackWidth / 2,
      feedbackY + 15
    );
  }

  function drawFactoryEnvironment() {
    const background = context.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    background.addColorStop(0, "#182126");
    background.addColorStop(1, "#0e1519");
    context.fillStyle = background;
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    drawFloor();
    drawWall(38, 35, 1204, 42, true);
    drawWall(38, 643, 1204, 42, true);
    drawWall(38, 77, 32, 566, false);
    drawWall(1210, 77, 32, 566, false);

    drawHazardStripe(586, 644, 108, 8, 8);
    drawHazardStripe(62, 315, 8, 104, 8);
    drawHazardStripe(1210, 315, 8, 104, 8);

    drawAisleMarkings();
    drawWorkerRoutes();
    drawHazardRoutes();
    for (const obstacle of STATIC_OBSTACLES) {
      drawStaticObstacle(obstacle);
    }
    for (const machine of MACHINES) {
      drawRepairMachine(machine);
    }
    drawSupplyPickups();

    context.fillStyle = "rgba(218, 226, 218, 0.42)";
    context.font = "600 9px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.14em";
    context.textAlign = "left";
    context.fillText("FIXED STRUCTURES  /  KEEP CLEAR", 88, 625);
    context.textAlign = "right";
    context.fillText(
      currentLevel === 1
        ? "FLOOR ZONE 01"
        : currentLevel === 2
          ? "GENERATOR HALL / ZONE 02"
          : currentLevel === 3
            ? "ASSEMBLY ANNEX / ZONE 03"
            : currentLevel === 4
              ? "EMERGENCY BAY / ZONE 04"
              : "FINAL FACTORY / ZONE 05",
      1192,
      625
    );
  }

  function drawPlayer() {
    const facingAngle = Math.atan2(player.facingY, player.facingX) + Math.PI / 2;
    const stride = player.walkingTime > 0 ? Math.sin(player.walkingTime * 15) * 2 : 0;
    context.save();
    context.translate(player.x, player.y);
    context.rotate(facingAngle);

    context.fillStyle = "rgba(5, 9, 10, 0.56)";
    context.beginPath();
    context.ellipse(1, 10, 16, 10, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#182126";
    context.fillRect(-8, 8 + stride, 6, 8);
    context.fillRect(2, 8 - stride, 6, 8);
    context.fillStyle = "#abb7b7";
    context.fillRect(-9, 13 + stride, 8, 4);
    context.fillRect(1, 13 - stride, 8, 4);

    context.fillStyle = "#a74f24";
    context.fillRect(-13, -5, 6, 13);
    context.fillRect(7, -5, 6, 13);
    context.fillStyle = "#e4772d";
    context.beginPath();
    context.moveTo(-9, -9);
    context.lineTo(9, -9);
    context.lineTo(11, 5);
    context.lineTo(7, 11);
    context.lineTo(-7, 11);
    context.lineTo(-11, 5);
    context.closePath();
    context.fill();
    context.strokeStyle = "#ffb66c";
    context.lineWidth = 1.5;
    context.stroke();

    context.fillStyle = "#f4d36b";
    context.fillRect(-7, -4, 14, 3);
    context.fillStyle = "#d5e0dc";
    context.fillRect(-6, 2, 4, 5);
    context.fillRect(2, 2, 4, 5);

    context.fillStyle = "#f4bd3d";
    context.beginPath();
    context.ellipse(0, -10, 9, 7, 0, Math.PI, Math.PI * 2);
    context.fill();
    context.fillRect(-9, -11, 18, 3);
    context.fillStyle = "#c98d26";
    context.fillRect(-4, -15, 8, 2);
    context.fillStyle = "#73d9e0";
    context.fillRect(-2, -8, 4, 2);

    context.restore();
  }

  function getMovementVector() {
    const horizontal =
      Number(heldKeys.has("d") || heldKeys.has("arrowright")) -
      Number(heldKeys.has("a") || heldKeys.has("arrowleft"));
    const vertical =
      Number(heldKeys.has("s") || heldKeys.has("arrowdown")) -
      Number(heldKeys.has("w") || heldKeys.has("arrowup"));
    const magnitude = Math.hypot(horizontal, vertical);

    return magnitude === 0
      ? { x: 0, y: 0 }
      : { x: horizontal / magnitude, y: vertical / magnitude };
  }

  function getWorkerCollision(x, y) {
    return WORKERS.find((worker) => {
      const combinedRadius = PLAYER_RADIUS + worker.radius;
      const distanceX = x - worker.x;
      const distanceY = y - worker.y;
      return (
        distanceX * distanceX + distanceY * distanceY <
        combinedRadius * combinedRadius
      );
    });
  }

  function circleIntersectsRectangle(x, y, rectangle, radius) {
    const closestX = Math.max(
      rectangle.x,
      Math.min(x, rectangle.x + rectangle.width)
    );
    const closestY = Math.max(
      rectangle.y,
      Math.min(y, rectangle.y + rectangle.height)
    );
    const distanceX = x - closestX;
    const distanceY = y - closestY;
    return distanceX * distanceX + distanceY * distanceY < radius * radius;
  }

  function intersectsStaticObstacle(x, y) {
    return COLLISION_OBSTACLES.some((obstacle) =>
      circleIntersectsRectangle(x, y, obstacle, PLAYER_RADIUS)
    );
  }

  function getHazardCollision(x, y) {
    return HAZARDS.find((hazard) =>
      circleIntersectsRectangle(
        x,
        y,
        {
          x: hazard.x - hazard.width / 2,
          y: hazard.y - hazard.height / 2,
          width: hazard.width,
          height: hazard.height,
        },
        PLAYER_RADIUS
      )
    );
  }

  function canPlayerOccupy(x, y) {
    if (intersectsStaticObstacle(x, y)) {
      return false;
    }
    if (getHazardCollision(x, y)) {
      hazardContactTime = 0.7;
      applyEmergencyDamage();
      return false;
    }
    if (getWorkerCollision(x, y)) {
      workerContactTime = 0.7;
      applyEmergencyDamage();
      return false;
    }
    return true;
  }

  function workerPathIntersectsPlayer(x1, y1, x2, y2, workerRadius) {
    const pathX = x2 - x1;
    const pathY = y2 - y1;
    const pathLengthSquared = pathX * pathX + pathY * pathY;
    const progress =
      pathLengthSquared === 0
        ? 0
        : Math.max(
            0,
            Math.min(
              1,
              ((player.x - x1) * pathX + (player.y - y1) * pathY) /
                pathLengthSquared
            )
          );
    const closestX = x1 + progress * pathX;
    const closestY = y1 + progress * pathY;
    const distanceX = player.x - closestX;
    const distanceY = player.y - closestY;
    const combinedRadius = PLAYER_RADIUS + workerRadius;
    return (
      distanceX * distanceX + distanceY * distanceY <
      combinedRadius * combinedRadius
    );
  }

  function updateWorkerFacing(worker) {
    worker.facingX = worker.axis === "x" ? worker.direction : 0;
    worker.facingY = worker.axis === "y" ? worker.direction : 0;
  }

  function triggerEmergencyAlert(message) {
    emergencyAlertText = message;
    emergencyAlertTime = 1.4;
  }

  function applyEmergencyDamage() {
    if (
      !SURVIVAL_LEVELS.has(currentLevel) ||
      gameOver ||
      PLAYER_DAMAGE_COOLDOWN > 0
    ) {
      return;
    }

    PLAYER_HEALTH = Math.max(0, PLAYER_HEALTH - 1);
    PLAYER_DAMAGE_COOLDOWN = 1.25;
    triggerEmergencyAlert("IMPACT DETECTED  /  HEALTH -1");
    if (PLAYER_HEALTH === 0) {
      finishGame("OPERATOR HEALTH DEPLETED");
    }
  }

  function finishGame(reason) {
    gameOver = true;
    gameOverReason = reason;
    isPaused = false;
    syncGameControls();
    levelLabel.textContent = `BUILD 19.00  /  LEVEL 0${currentLevel} FAILED`;
    recordBestScore();
  }

  function updateEmergencySystem(deltaSeconds) {
    if (!SURVIVAL_LEVELS.has(currentLevel)) {
      return;
    }

    PLAYER_DAMAGE_COOLDOWN = Math.max(
      0,
      PLAYER_DAMAGE_COOLDOWN - deltaSeconds
    );
    emergencyAlertTime = Math.max(0, emergencyAlertTime - deltaSeconds);
    EMERGENCY_TIME_REMAINING = Math.max(
      0,
      EMERGENCY_TIME_REMAINING - deltaSeconds
    );
    if (EMERGENCY_TIME_REMAINING === 0) {
      finishGame("EMERGENCY COUNTDOWN EXPIRED");
      return;
    }

    for (const machine of MACHINES) {
      if (machine.temporarilyFailed) {
        machine.temporaryFailureRemaining = Math.max(
          0,
          machine.temporaryFailureRemaining - deltaSeconds
        );
        if (machine.temporaryFailureRemaining === 0) {
          machine.temporarilyFailed = false;
          triggerEmergencyAlert(
            machine.recoveryAlertText || "BOILER PRESSURE STABLE"
          );
        }
        continue;
      }

      if (
        machine.failureDelaySeconds &&
        !machine.failureTriggered &&
        !machine.repaired
      ) {
        machine.failureCountdown = Math.max(
          0,
          machine.failureCountdown - deltaSeconds
        );
        if (machine.failureCountdown === 0) {
          machine.failureTriggered = true;
          machine.temporarilyFailed = true;
          machine.temporaryFailureRemaining = 7;
          machine.repairProgress = Math.max(0, machine.repairProgress - 0.25);
          triggerEmergencyAlert(
            machine.surgeAlertText || "BOILER SURGE  /  REPAIR PAUSED"
          );
        }
      }
    }
  }

  function updateWaypointWorker(worker, deltaSeconds) {
    const target = worker.waypoints[worker.waypointIndex];
    const differenceX = target.x - worker.x;
    const differenceY = target.y - worker.y;
    const distance = Math.hypot(differenceX, differenceY);
    if (distance === 0) {
      worker.waypointIndex =
        (worker.waypointIndex + 1) % worker.waypoints.length;
      return;
    }

    const movementX = differenceX / distance;
    const movementY = differenceY / distance;
    const step = Math.min(worker.speed * deltaSeconds, distance);
    const nextX = worker.x + movementX * step;
    const nextY = worker.y + movementY * step;
    if (
      workerPathIntersectsPlayer(
        worker.x,
        worker.y,
        nextX,
        nextY,
        worker.radius
      )
    ) {
      workerContactTime = 0.7;
      applyEmergencyDamage();
      return;
    }

    worker.x = nextX;
    worker.y = nextY;
    worker.facingX = movementX;
    worker.facingY = movementY;
    worker.walkingTime += deltaSeconds;
    if (step === distance) {
      worker.waypointIndex =
        (worker.waypointIndex + 1) % worker.waypoints.length;
    }
  }

  function updateLinearWorker(worker, deltaSeconds) {
    if (worker.pauseRemaining > 0) {
      worker.pauseRemaining = Math.max(
        0,
        worker.pauseRemaining - deltaSeconds
      );
      return;
    }

    const nextX =
      worker.axis === "x"
        ? worker.x + worker.direction * worker.speed * deltaSeconds
        : worker.x;
    const nextY =
      worker.axis === "y"
        ? worker.y + worker.direction * worker.speed * deltaSeconds
        : worker.y;
    const nextPosition = worker.axis === "x" ? nextX : nextY;
    if (nextPosition < worker.minimum || nextPosition > worker.maximum) {
      worker.direction *= -1;
      worker.pauseRemaining = worker.pauseDuration || 0;
      updateWorkerFacing(worker);
      return;
    }

    if (
      workerPathIntersectsPlayer(
        worker.x,
        worker.y,
        nextX,
        nextY,
        worker.radius
      )
    ) {
      worker.direction *= -1;
      worker.pauseRemaining = worker.pauseDuration || 0;
      updateWorkerFacing(worker);
      workerContactTime = 0.7;
      applyEmergencyDamage();
      return;
    }

    worker.x = nextX;
    worker.y = nextY;
    worker.walkingTime += deltaSeconds;
    updateWorkerFacing(worker);
  }

  function updateWorkers(deltaSeconds) {
    workerContactTime = Math.max(0, workerContactTime - deltaSeconds);

    for (const worker of WORKERS) {
      if (worker.pattern === "waypoint-loop") {
        updateWaypointWorker(worker, deltaSeconds);
      } else {
        updateLinearWorker(worker, deltaSeconds);
      }
    }
  }

  function updateHazards(deltaSeconds) {
    hazardContactTime = Math.max(0, hazardContactTime - deltaSeconds);

    for (const hazard of HAZARDS) {
      const vertical = hazard.axis === "y";
      const position = vertical ? hazard.y : hazard.x;
      const nextPosition =
        position + hazard.direction * hazard.speed * deltaSeconds;
      if (nextPosition < hazard.minimum || nextPosition > hazard.maximum) {
        hazard.direction *= -1;
        continue;
      }

      const nextX = vertical ? hazard.x : nextPosition;
      const nextY = vertical ? nextPosition : hazard.y;
      const nextBounds = {
        x: nextX - hazard.width / 2,
        y: nextY - hazard.height / 2,
        width: hazard.width,
        height: hazard.height,
      };
      if (circleIntersectsRectangle(player.x, player.y, nextBounds, PLAYER_RADIUS)) {
        hazard.direction *= -1;
        hazardContactTime = 0.7;
        applyEmergencyDamage();
        continue;
      }

      hazard.x = nextX;
      hazard.y = nextY;
    }
  }

  function collectRepairSupplies() {
    if (!REPAIR_KIT_LEVELS.has(currentLevel)) {
      return;
    }

    for (const supply of SUPPLIES) {
      if (
        supply.collected ||
        Math.hypot(player.x - supply.x, player.y - supply.y) > 24
      ) {
        continue;
      }

      const addedKits = Math.min(
        supply.amount,
        MAX_REPAIR_KITS - REPAIR_KITS
      );
      if (addedKits === 0) {
        resourceFeedbackText = "KITS FULL";
        resourceFeedbackTime = 1;
        continue;
      }

      supply.collected = true;
      REPAIR_KITS += addedKits;
      SCORE += 50 * addedKits;
      resourceFeedbackText = `SUPPLY +${addedKits}  /  +${50 * addedKits} SCORE`;
      resourceFeedbackTime = 1.2;
    }
  }

  function updatePlayer(deltaSeconds) {
    if (currentLevel === 2) {
      repairTimingTime += deltaSeconds;
      for (const machine of MACHINES) {
        machine.feedbackTime = Math.max(
          0,
          (machine.feedbackTime || 0) - deltaSeconds
        );
      }
    }
    resourceFeedbackTime = Math.max(0, resourceFeedbackTime - deltaSeconds);

    const movement = getMovementVector();
    if (movement.x === 0 && movement.y === 0) {
      player.walkingTime = 0;
    } else {
      player.facingX = movement.x;
      player.facingY = movement.y;
      player.walkingTime += deltaSeconds;
      const nextX = Math.max(
        FLOOR_BOUNDS.x + PLAYER_RADIUS,
        Math.min(
          FLOOR_BOUNDS.x + FLOOR_BOUNDS.width - PLAYER_RADIUS,
          player.x + movement.x * PLAYER_SPEED * deltaSeconds
        )
      );
      if (canPlayerOccupy(nextX, player.y)) {
        player.x = nextX;
      }

      const nextY = Math.max(
        FLOOR_BOUNDS.y + PLAYER_RADIUS,
        Math.min(
          FLOOR_BOUNDS.y + FLOOR_BOUNDS.height - PLAYER_RADIUS,
          player.y + movement.y * PLAYER_SPEED * deltaSeconds
        )
      );
      if (canPlayerOccupy(player.x, nextY)) {
        player.y = nextY;
      }
    }

    collectRepairSupplies();
    const machine = getNearbyMachine();
    if (
      currentLevel !== 2 &&
      machine &&
      !machine.temporarilyFailed &&
      heldKeys.has("e") &&
      !machine.repaired
    ) {
      if (REPAIR_KIT_LEVELS.has(currentLevel) && !machine.repairStarted) {
        if (REPAIR_KITS === 0) {
          resourceFeedbackText = "NO REPAIR KITS";
          resourceFeedbackTime = 0.2;
        } else {
          REPAIR_KITS -= 1;
          machine.repairStarted = true;
          resourceFeedbackText = "REPAIR KIT USED";
          resourceFeedbackTime = 0.8;
        }
      }
      if (!REPAIR_KIT_LEVELS.has(currentLevel) || machine.repairStarted) {
        const wasRepaired = machine.repaired;
        machine.repairProgress = Math.min(
          1,
          machine.repairProgress + deltaSeconds / REPAIR_DURATION_SECONDS
        );
        machine.repaired = machine.repairProgress === 1;
        if (machine.repaired && !wasRepaired) {
          SCORE += 100;
        }
      }
    }
    if (
      !gameOver &&
      !levelComplete &&
      MACHINES.every((target) => target.repaired)
    ) {
      if (REPAIR_KIT_LEVELS.has(currentLevel)) {
        SCORE += REPAIR_KITS * 25;
      }
      if (SURVIVAL_LEVELS.has(currentLevel)) {
        const timeBonus = Math.floor(EMERGENCY_TIME_REMAINING) * 5;
        const healthBonus = PLAYER_HEALTH * 100;
        EMERGENCY_COMPLETION_BONUS = timeBonus + healthBonus;
        SCORE += EMERGENCY_COMPLETION_BONUS;
      }
      levelComplete = true;
      if (currentLevel < MAX_LEVEL) {
        HIGHEST_UNLOCKED_LEVEL = Math.max(
          HIGHEST_UNLOCKED_LEVEL,
          currentLevel + 1
        );
        RESUME_LEVEL = currentLevel + 1;
      } else {
        campaignVictory = true;
        RESUME_LEVEL = currentLevel;
      }
      RESUME_SCORE = campaignVictory ? LEVEL_START_SCORE : SCORE;
      BEST_SCORE = Math.max(BEST_SCORE, SCORE);
      saveCampaignProgress();
      levelLabel.textContent = `BUILD 19.00  /  LEVEL 0${currentLevel} COMPLETE`;
      syncGameControls();
    }
  }

  function attemptPrecisionRepair() {
    const machine = getNearbyMachine();
    if (!machine || machine.repaired) {
      return;
    }

    const phase =
      (repairTimingTime % PRECISION_CYCLE_SECONDS) /
      PRECISION_CYCLE_SECONDS;
    const timingError = Math.abs(phase - 0.5);
    machine.precisionAttempts += 1;
    machine.feedbackTime = 0.9;

    if (timingError <= PRECISION_PERFECT_TOLERANCE) {
      machine.precisionHits += 1;
      SCORE += 25;
      machine.repairProgress = Math.min(
        1,
        machine.repairProgress + PRECISION_PERFECT_PROGRESS
      );
      machine.lastFeedback = "PERFECT +34%";
      machine.lastFeedbackColor = "#62c9d2";
    } else if (timingError <= PRECISION_GOOD_TOLERANCE) {
      machine.precisionHits += 1;
      SCORE += 10;
      machine.repairProgress = Math.min(
        1,
        machine.repairProgress + PRECISION_GOOD_PROGRESS
      );
      machine.lastFeedback = "GOOD +22%";
      machine.lastFeedbackColor = "#ffcf70";
    } else {
      machine.repairProgress = Math.max(
        0,
        machine.repairProgress - PRECISION_MISS_PENALTY
      );
      machine.lastFeedback = "MISS -10%";
      machine.lastFeedbackColor = "#f08070";
    }

    if (machine.repairProgress === 1 && !machine.repaired) {
      machine.repaired = true;
      SCORE += 100;
    }
  }

  function drawWorkerContactAlert() {
    if (
      workerContactTime === 0 &&
      hazardContactTime === 0 &&
      emergencyAlertTime === 0
    ) {
      return;
    }

    const emergencyAlert = emergencyAlertTime > 0;
    const alertWidth = emergencyAlert ? 216 : 154;
    const alertHeight = 24;
    const alertX = Math.max(
      12,
      Math.min(LOGICAL_WIDTH - alertWidth - 12, player.x - alertWidth / 2)
    );
    const alertY = Math.max(148, player.y - 48);
    const hazardContact = hazardContactTime > 0;
    context.fillStyle = "rgba(46, 20, 20, 0.94)";
    context.fillRect(alertX, alertY, alertWidth, alertHeight);
    context.strokeStyle = emergencyAlert ? "#ffb52e" : "#f05e52";
    context.lineWidth = 1;
    context.strokeRect(
      alertX + 0.5,
      alertY + 0.5,
      alertWidth - 1,
      alertHeight - 1
    );
    context.fillStyle = emergencyAlert ? "#ffcf70" : "#ffb5a8";
    context.font = "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.textAlign = "center";
    context.fillText(
      emergencyAlert
        ? emergencyAlertText
        : hazardContact
          ? "MOVING HAZARD  /  KEEP CLEAR"
          : "WORKER CONTACT  /  KEEP CLEAR",
      alertX + alertWidth / 2,
      alertY + 15
    );
  }

  function drawTutorialMessage() {
    if (levelComplete || gameOver || isPaused) {
      return;
    }

    const panelX = 82;
    const panelY = 562;
    const panelWidth = 340;
    const panelHeight = 54;
    context.fillStyle = "rgba(11, 18, 21, 0.88)";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.strokeStyle = "rgba(149, 171, 173, 0.38)";
    context.lineWidth = 1;
    context.strokeRect(
      panelX + 0.5,
      panelY + 0.5,
      panelWidth - 1,
      panelHeight - 1
    );
    context.fillStyle = "#ffb52e";
    context.font = "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.textAlign = "left";
    context.fillText(
      currentLevel === 1
        ? "SHIFT BRIEFING  /  LEVEL 01"
        : currentLevel === 2
          ? "CROSS-BAY BRIEFING  /  LEVEL 02"
          : currentLevel === 3
            ? "ASSEMBLY BRIEFING  /  LEVEL 03"
            : currentLevel === 4
              ? "EMERGENCY BRIEFING  /  LEVEL 04"
              : "FINAL CRISIS BRIEFING  /  LEVEL 05",
      panelX + 10,
      panelY + 15
    );
    context.fillStyle = "#c4cecf";
    context.font = "600 9px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.02em";
    context.fillText(
      currentLevel === 1
        ? "Repair both targets. Hold E nearby; keep clear of patrols."
        : currentLevel === 2
          ? "Tap E in the cyan timing zone. Misses reduce repair progress."
          : currentLevel === 3
            ? "Each repair uses a kit. Collect spare crates to replenish and score."
            : currentLevel === 4
              ? "Boiler first. Surges pause repairs; time and HP add score."
              : "Four repairs. Start with two kits; find caches and dodge hazards.",
      panelX + 10,
      panelY + 34
    );
  }

  function drawLevelCompleteOverlay() {
    if (!levelComplete || campaignVictory) {
      return;
    }

    const panelX = 365;
    const panelY = 252;
    const panelWidth = 550;
    const panelHeight = 216;
    context.fillStyle = "rgba(5, 9, 12, 0.7)";
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.fillStyle = "rgba(15, 25, 30, 0.97)";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.strokeStyle = "#ffb52e";
    context.lineWidth = 2;
    context.strokeRect(panelX, panelY, panelWidth, panelHeight);

    context.textAlign = "center";
    context.fillStyle = "#62c9d2";
    context.font = "700 14px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.2em";
    context.fillText(
      `LEVEL 0${currentLevel}  /  COMPLETE`,
      LOGICAL_WIDTH / 2,
      panelY + 45
    );
    context.fillStyle = "#edf1ef";
    context.font = "800 34px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.06em";
    context.fillText("SHIFT SECURED", LOGICAL_WIDTH / 2, panelY + 102);
    context.fillStyle = "#aab7b9";
    context.font = "500 14px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.04em";
    const completionSummary =
      currentLevel === 1
        ? "Both damaged machines have been restored."
        : currentLevel === 2
          ? "Both cross-bay repair targets have been restored."
          : currentLevel === 3
            ? "All three assembly line systems are back online."
            : currentLevel === 4
              ? "Boiler, coolant and power systems restored."
              : "All four final factory systems are back online.";
    context.fillText(
      currentLevel < MAX_LEVEL
        ? `${completionSummary}  LEVEL 0${currentLevel + 1} UNLOCKED.`
        : completionSummary,
      LOGICAL_WIDTH / 2,
      panelY + 137
    );
    context.fillStyle = "#ffcf70";
    context.font = "700 11px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText(
      currentLevel === 5
        ? `RUN ${SCORE}  /  BONUS +${EMERGENCY_COMPLETION_BONUS}  /  ${formatEmergencyTime()} LEFT  /  HP ${PLAYER_HEALTH}  /  KITS ${REPAIR_KITS}`
        : currentLevel === 4
          ? `RUN ${SCORE}  /  BONUS +${EMERGENCY_COMPLETION_BONUS}  /  ${formatEmergencyTime()} LEFT  /  HP ${PLAYER_HEALTH}`
          : REPAIR_KIT_LEVELS.has(currentLevel)
            ? `RUN ${SCORE}  /  BEST ${BEST_SCORE}  /  KITS LEFT ${REPAIR_KITS}`
            : `RUN ${SCORE}  /  BEST ${BEST_SCORE}`,
      LOGICAL_WIDTH / 2,
      panelY + 164
    );
    if (currentLevel === 2) {
      const accuracySummary = MACHINES.map(
        (machine) =>
          `${machine.shortLabel} ACC ${formatPrecisionAccuracy(machine)}`
      ).join("   /   ");
      context.fillStyle = "#62c9d2";
      context.font = "700 11px Segoe UI, Arial, sans-serif";
      context.letterSpacing = "0.08em";
      context.fillText(
        accuracySummary,
        LOGICAL_WIDTH / 2,
        panelY + 180
      );
    }
    context.fillStyle = "#ffcf70";
    context.font = "700 12px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.fillText(
      currentLevel === 1
        ? "PRESS N FOR LEVEL 02  /  R TO REPLAY"
        : currentLevel === 2
          ? "PRESS N FOR LEVEL 03  /  R TO REPLAY"
          : currentLevel === 3
            ? "PRESS N FOR LEVEL 04  /  R TO REPLAY"
            : "PRESS N FOR NEXT LEVEL  /  R TO REPLAY",
      LOGICAL_WIDTH / 2,
      panelY + (currentLevel === 2 ? 202 : 188)
    );
  }

  function drawVictoryOverlay() {
    if (!campaignVictory) {
      return;
    }

    const panelX = 365;
    const panelY = 252;
    const panelWidth = 550;
    const panelHeight = 216;
    context.fillStyle = "rgba(5, 9, 12, 0.74)";
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.fillStyle = "rgba(15, 25, 30, 0.98)";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.strokeStyle = "#ffcf70";
    context.lineWidth = 2;
    context.strokeRect(panelX, panelY, panelWidth, panelHeight);

    context.textAlign = "center";
    context.fillStyle = "#ffcf70";
    context.font = "700 14px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.2em";
    context.fillText("CAMPAIGN COMPLETE  /  5 OF 5 LEVELS", LOGICAL_WIDTH / 2, panelY + 45);
    context.fillStyle = "#edf1ef";
    context.font = "800 34px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.06em";
    context.fillText("FACTORY SECURED", LOGICAL_WIDTH / 2, panelY + 102);
    context.fillStyle = "#aab7b9";
    context.font = "500 14px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.04em";
    context.fillText("All five factory sectors are restored.", LOGICAL_WIDTH / 2, panelY + 137);
    context.fillStyle = "#ffcf70";
    context.font = "700 11px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText(
      `FINAL RUN SCORE ${SCORE}  /  BEST SCORE ${BEST_SCORE}`,
      LOGICAL_WIDTH / 2,
      panelY + 164
    );
    context.font = "700 12px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.fillText(
      "PRESS N FOR NEW CAMPAIGN  /  R TO REPLAY LEVEL 05",
      LOGICAL_WIDTH / 2,
      panelY + 188
    );
  }

  function drawPausedOverlay() {
    if (!isPaused) {
      return;
    }

    const panelX = 390;
    const panelY = 270;
    const panelWidth = 500;
    const panelHeight = 180;
    context.fillStyle = "rgba(5, 9, 12, 0.72)";
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.fillStyle = "rgba(15, 25, 30, 0.98)";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.strokeStyle = "#62c9d2";
    context.lineWidth = 2;
    context.strokeRect(panelX, panelY, panelWidth, panelHeight);

    context.textAlign = "center";
    context.fillStyle = "#62c9d2";
    context.font = "700 13px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.2em";
    context.fillText("SHIFT PAUSED", LOGICAL_WIDTH / 2, panelY + 45);
    context.fillStyle = "#edf1ef";
    context.font = "700 12px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText(
      "P OR ESC  /  RESUME",
      LOGICAL_WIDTH / 2,
      panelY + 91
    );
    context.fillStyle = "#aab7b9";
    context.font = "600 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.06em";
    context.fillText(
      "R RESTARTS THIS LEVEL  /  OR USE THE RESTART CONTROL",
      LOGICAL_WIDTH / 2,
      panelY + 125
    );
    context.fillStyle = "#ffcf70";
    context.font = "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText(
      `RUN SCORE ${SCORE}  /  BEST ${BEST_SCORE}`,
      LOGICAL_WIDTH / 2,
      panelY + 153
    );
  }

  function drawGameOverOverlay() {
    if (!gameOver) {
      return;
    }

    const panelX = 365;
    const panelY = 252;
    const panelWidth = 550;
    const panelHeight = 216;
    context.fillStyle = "rgba(12, 4, 5, 0.76)";
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.fillStyle = "rgba(25, 16, 19, 0.98)";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.strokeStyle = "#f05e52";
    context.lineWidth = 2;
    context.strokeRect(panelX, panelY, panelWidth, panelHeight);

    context.textAlign = "center";
    context.fillStyle = "#ff9b8d";
    context.font = "700 14px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.2em";
    context.fillText(
      `LEVEL 0${currentLevel}  /  FAILED`,
      LOGICAL_WIDTH / 2,
      panelY + 45
    );
    context.fillStyle = "#edf1ef";
    context.font = "800 34px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.06em";
    context.fillText("SHIFT LOST", LOGICAL_WIDTH / 2, panelY + 102);
    context.fillStyle = "#c5b8b8";
    context.font = "600 14px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.04em";
    context.fillText(gameOverReason, LOGICAL_WIDTH / 2, panelY + 137);
    context.fillStyle = "#ffcf70";
    context.font = "700 11px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText(
      `RUN SCORE ${SCORE}  /  BEST ${BEST_SCORE}`,
      LOGICAL_WIDTH / 2,
      panelY + 164
    );
    context.font = "700 12px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.fillText(
      `PRESS R TO RESTART LEVEL 0${currentLevel}`,
      LOGICAL_WIDTH / 2,
      panelY + 188
    );
  }

  function drawScene() {
    drawFactoryEnvironment();
    drawWorkers();
    drawDynamicHazards();
    drawRepairHud();
    drawTutorialMessage();
    drawPlayer();
    drawPrecisionGauge(getNearbyMachine());
    drawResourceFeedback();
    drawWorkerContactAlert();
    drawLevelCompleteOverlay();
    drawVictoryOverlay();
    drawPausedOverlay();
    drawGameOverOverlay();
  }

  function readCampaignProgress() {
    let serializedProgress;
    try {
      serializedProgress = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    } catch (error) {
      console.error("Unable to read saved campaign progress.", error);
      return {
        highestUnlockedLevel: 1,
        resumeLevel: 1,
        resumeScore: 0,
        bestScore: 0,
      };
    }

    if (serializedProgress === null) {
      return {
        highestUnlockedLevel: 1,
        resumeLevel: 1,
        resumeScore: 0,
        bestScore: 0,
      };
    }

    let progress;
    try {
      progress = JSON.parse(serializedProgress);
    } catch (error) {
      console.error("Saved campaign progress is not valid JSON.", error);
      return {
        highestUnlockedLevel: 1,
        resumeLevel: 1,
        resumeScore: 0,
        bestScore: 0,
      };
    }

    if (
      progress === null ||
      typeof progress !== "object" ||
      !Number.isInteger(progress.highestUnlockedLevel) ||
      progress.highestUnlockedLevel < 1 ||
      progress.highestUnlockedLevel > MAX_LEVEL ||
      !Number.isInteger(progress.resumeLevel) ||
      progress.resumeLevel < 1 ||
      progress.resumeLevel > progress.highestUnlockedLevel ||
      !Number.isSafeInteger(progress.resumeScore) ||
      progress.resumeScore < 0 ||
      !Number.isSafeInteger(progress.bestScore) ||
      progress.bestScore < 0
    ) {
      console.error("Saved campaign progress has invalid values.");
      return {
        highestUnlockedLevel: 1,
        resumeLevel: 1,
        resumeScore: 0,
        bestScore: 0,
      };
    }

    return {
      highestUnlockedLevel: progress.highestUnlockedLevel,
      resumeLevel: progress.resumeLevel,
      resumeScore: progress.resumeScore,
      bestScore: progress.bestScore,
    };
  }

  function saveCampaignProgress() {
    try {
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify({
          highestUnlockedLevel: HIGHEST_UNLOCKED_LEVEL,
          resumeLevel: RESUME_LEVEL,
          resumeScore: RESUME_SCORE,
          bestScore: BEST_SCORE,
        })
      );
    } catch (error) {
      console.error("Unable to save campaign progress.", error);
    }
  }

  function recordBestScore() {
    if (SCORE > BEST_SCORE) {
      BEST_SCORE = SCORE;
      saveCampaignProgress();
    }
  }

  function syncGameControls() {
    pauseButton.disabled = levelComplete || gameOver;
    pauseButton.textContent = isPaused ? "RESUME" : "PAUSE";
    pauseButton.setAttribute("aria-label", isPaused ? "Resume game" : "Pause game");
    pauseButton.setAttribute("aria-pressed", String(isPaused));
  }

  function togglePause() {
    if (levelComplete || gameOver) {
      return;
    }

    isPaused = !isPaused;
    heldKeys.clear();
    syncGameControls();
    drawScene();
  }

  function loadLevel(level) {
    const config = LEVEL_CONFIGS[level];
    if (!config) {
      throw new RangeError(`Unknown level: ${level}`);
    }

    currentLevel = level;
    RESUME_LEVEL = level;
    RESUME_SCORE = SCORE;
    STATIC_OBSTACLES = config.obstacles;
    MACHINES = config.machines.map((machine) => ({
      ...machine,
      repairProgress: 0,
      repaired: false,
      repairStarted: false,
      precisionAttempts: 0,
      precisionHits: 0,
      feedbackTime: 0,
      lastFeedback: "",
      lastFeedbackColor: "#dce4e3",
      failureCountdown: machine.failureDelaySeconds || 0,
      failureTriggered: false,
      temporarilyFailed: false,
      temporaryFailureRemaining: 0,
    }));
    WORKERS = config.workers.map((worker) => ({
      ...worker,
      walkingTime: 0,
    }));
    HAZARDS = config.hazards.map((hazard) => ({ ...hazard }));
    SUPPLIES = (config.supplies || []).map((supply) => ({
      ...supply,
      collected: false,
    }));
    REPAIR_KITS = config.startingRepairKits || 0;
    MAX_REPAIR_KITS = config.maximumRepairKits || 0;
    MAX_PLAYER_HEALTH = config.playerHealth || 0;
    PLAYER_HEALTH = MAX_PLAYER_HEALTH;
    EMERGENCY_TIME_REMAINING = config.timeLimitSeconds || 0;
    EMERGENCY_COMPLETION_BONUS = 0;
    PLAYER_DAMAGE_COOLDOWN = 0;
    emergencyAlertTime = 0;
    emergencyAlertText = "";
    gameOver = false;
    gameOverReason = "";
    isPaused = false;
    campaignVictory = false;
    COLLISION_OBSTACLES = [...STATIC_OBSTACLES, ...MACHINES];

    player.x = config.spawn.x;
    player.y = config.spawn.y;
    player.facingX = 0;
    player.facingY = -1;
    player.walkingTime = 0;
    heldKeys.clear();
    workerContactTime = 0;
    hazardContactTime = 0;
    repairTimingTime = 0;
    resourceFeedbackTime = 0;
    resourceFeedbackText = "";
    levelComplete = false;
    LEVEL_START_SCORE = SCORE;
    facilityLabel.textContent = `FACILITY 04  /  ${config.name}`;
    levelLabel.textContent = `BUILD 19.00  /  LEVEL 0${currentLevel} ACTIVE`;
    syncGameControls();
    saveCampaignProgress();
  }

  function restartLevel() {
    SCORE = LEVEL_START_SCORE;
    loadLevel(currentLevel);
  }

  function startNewCampaign() {
    SCORE = 0;
    loadLevel(1);
  }

  function getNearbyMachine() {
    return (
      MACHINES.find((machine) => {
        if (machine.repaired || machine.temporarilyFailed) {
          return false;
        }
        const machineCenterX = machine.x + machine.width / 2;
        const machineCenterY = machine.y + machine.height / 2;
        return (
          Math.hypot(player.x - machineCenterX, player.y - machineCenterY) <=
          REPAIR_INTERACTION_RANGE
        );
      }) ?? null
    );
  }

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();
    if (levelComplete && key === "n") {
      event.preventDefault();
      if (campaignVictory) {
        startNewCampaign();
      } else if (currentLevel < MAX_LEVEL) {
        loadLevel(currentLevel + 1);
      }
      return;
    }
    if (key === "r") {
      event.preventDefault();
      restartLevel();
      return;
    }
    if (key === "p" || key === "escape") {
      if (!levelComplete && !gameOver) {
        event.preventDefault();
        togglePause();
      }
      return;
    }
    if (levelComplete || gameOver || isPaused) {
      return;
    }
    if (key === "e" && currentLevel === 2) {
      event.preventDefault();
      if (!event.repeat) {
        attemptPrecisionRepair();
      }
      return;
    }
    if (MOVEMENT_KEYS.has(key) || key === "e") {
      event.preventDefault();
      heldKeys.add(key);
    }
  }

  function handleKeyUp(event) {
    heldKeys.delete(event.key.toLowerCase());
  }

  function renderFrame(timestamp, previousTimestamp) {
    const deltaSeconds = Math.min((timestamp - previousTimestamp) / 1000, 0.05);
    if (!levelComplete && !gameOver && !isPaused) {
      updateEmergencySystem(deltaSeconds);
      if (!gameOver) {
        updateWorkers(deltaSeconds);
      }
      if (!gameOver) {
        updateHazards(deltaSeconds);
      }
      if (!gameOver) {
        updatePlayer(deltaSeconds);
      }
    }
    drawScene();
    requestAnimationFrame((nextTimestamp) =>
      renderFrame(nextTimestamp, timestamp)
    );
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(
      canvas.width / LOGICAL_WIDTH,
      0,
      0,
      canvas.height / LOGICAL_HEIGHT,
      0,
      0
    );
    drawScene();
  }

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", () => {
    heldKeys.clear();
    if (!levelComplete && !gameOver) {
      isPaused = true;
      syncGameControls();
      drawScene();
    }
  });
  pauseButton.addEventListener("click", togglePause);
  restartButton.addEventListener("click", restartLevel);
  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas);
  window.addEventListener("beforeunload", () => resizeObserver.disconnect(), {
    once: true,
  });
  const savedProgress = readCampaignProgress();
  HIGHEST_UNLOCKED_LEVEL = savedProgress.highestUnlockedLevel;
  RESUME_LEVEL = savedProgress.resumeLevel;
  RESUME_SCORE = savedProgress.resumeScore;
  BEST_SCORE = savedProgress.bestScore;
  SCORE = RESUME_SCORE;
  loadLevel(RESUME_LEVEL);
  if (new URLSearchParams(window.location.search).get("phaseTest") === "20") {
    function testState() {
      return {
        level: currentLevel,
        score: SCORE,
        bestScore: BEST_SCORE,
        highestUnlockedLevel: HIGHEST_UNLOCKED_LEVEL,
        resumeLevel: RESUME_LEVEL,
        resumeScore: RESUME_SCORE,
        kits: REPAIR_KITS,
        health: PLAYER_HEALTH,
        maxHealth: MAX_PLAYER_HEALTH,
        timeRemaining: EMERGENCY_TIME_REMAINING,
        complete: levelComplete,
        victory: campaignVictory,
        gameOver,
        paused: isPaused,
        gameOverReason,
        player: { x: player.x, y: player.y },
        machines: MACHINES.map((machine) => ({
          id: machine.id,
          x: machine.x,
          y: machine.y,
          width: machine.width,
          height: machine.height,
          repaired: machine.repaired,
          progress: machine.repairProgress,
          repairStarted: machine.repairStarted,
          approachClear: !intersectsStaticObstacle(
            machine.x + machine.width / 2,
            machine.y + machine.height + PLAYER_RADIUS + 2
          ),
          temporarilyFailed: machine.temporarilyFailed,
          failureCountdown: machine.failureCountdown,
          precisionAttempts: machine.precisionAttempts,
          precisionHits: machine.precisionHits,
          lastFeedback: machine.lastFeedback,
        })),
        workers: WORKERS.map((worker) => ({
          id: worker.id,
          x: worker.x,
          y: worker.y,
        })),
        hazards: HAZARDS.map((hazard) => ({
          id: hazard.id,
          x: hazard.x,
          y: hazard.y,
          direction: hazard.direction,
        })),
        supplies: SUPPLIES.map((supply) => ({
          id: supply.id,
          collected: supply.collected,
        })),
        blockedObstacleCount: STATIC_OBSTACLES.filter((obstacle) =>
          !canPlayerOccupy(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2)
        ).length,
        spawnIsWalkable: canPlayerOccupy(
          LEVEL_CONFIGS[currentLevel].spawn.x,
          LEVEL_CONFIGS[currentLevel].spawn.y
        ),
      };
    }

    function advanceTestWorld(seconds) {
      const stepCount = Math.ceil(seconds / 0.05);
      for (let index = 0; index < stepCount; index += 1) {
        if (levelComplete || gameOver || isPaused) {
          break;
        }
        const deltaSeconds = Math.min(0.05, seconds - index * 0.05);
        updateEmergencySystem(deltaSeconds);
        if (!gameOver) {
          updateWorkers(deltaSeconds);
        }
        if (!gameOver) {
          updateHazards(deltaSeconds);
        }
        if (!gameOver) {
          updatePlayer(deltaSeconds);
        }
      }
    }

    function testReachableTargets() {
      const step = 10;
      const spawn = LEVEL_CONFIGS[currentLevel].spawn;
      const visited = new Set([`${spawn.x},${spawn.y}`]);
      const queue = [{ x: spawn.x, y: spawn.y }];
      const directions = [
        { x: step, y: 0 },
        { x: -step, y: 0 },
        { x: 0, y: step },
        { x: 0, y: -step },
      ];

      for (let cursor = 0; cursor < queue.length; cursor += 1) {
        const current = queue[cursor];
        for (const direction of directions) {
          const x = current.x + direction.x;
          const y = current.y + direction.y;
          const key = `${x},${y}`;
          if (
            x < FLOOR_BOUNDS.x + PLAYER_RADIUS ||
            x > FLOOR_BOUNDS.x + FLOOR_BOUNDS.width - PLAYER_RADIUS ||
            y < FLOOR_BOUNDS.y + PLAYER_RADIUS ||
            y > FLOOR_BOUNDS.y + FLOOR_BOUNDS.height - PLAYER_RADIUS ||
            visited.has(key) ||
            intersectsStaticObstacle(x, y)
          ) {
            continue;
          }
          visited.add(key);
          queue.push({ x, y });
        }
      }

      return MACHINES.map((machine) => {
        const centerX = machine.x + machine.width / 2;
        const centerY = machine.y + machine.height / 2;
        return {
          id: machine.id,
          reachable: queue.some(
            (point) =>
              Math.hypot(point.x - centerX, point.y - centerY) <=
              REPAIR_INTERACTION_RANGE
          ),
        };
      });
    }

    window.__shiftProtocolTest = {
      state: testState,
      reachableTargets: testReachableTargets,
      loadLevel,
      setPlayer(x, y) {
        player.x = x;
        player.y = y;
      },
      canPlayerOccupy,
      stepWorkers: updateWorkers,
      stepHazards: updateHazards,
      stepEmergency: updateEmergencySystem,
      collideWithWorker() {
        player.x = WORKERS[0].x;
        player.y = WORKERS[0].y;
        updateWorkers(0.05);
        return testState();
      },
      collideWithHazard() {
        player.x = HAZARDS[0].x;
        player.y = HAZARDS[0].y;
        updateHazards(0.05);
        return testState();
      },
      repair(machineId, seconds = 3.1) {
        const machine = MACHINES.find((target) => target.id === machineId);
        if (!machine) {
          throw new RangeError(`Unknown machine: ${machineId}`);
        }
        player.x = machine.x + machine.width / 2;
        player.y = machine.y + machine.height + PLAYER_RADIUS + 2;
        heldKeys.add("e");
        advanceTestWorld(seconds);
        heldKeys.delete("e");
        return testState();
      },
      precisionHit(machineId, phase = 0.5) {
        const machine = MACHINES.find((target) => target.id === machineId);
        if (!machine) {
          throw new RangeError(`Unknown machine: ${machineId}`);
        }
        player.x = machine.x + machine.width / 2;
        player.y = machine.y + machine.height + PLAYER_RADIUS + 2;
        repairTimingTime = phase * PRECISION_CYCLE_SECONDS;
        attemptPrecisionRepair();
        return testState();
      },
      collectSupply(index) {
        const supply = SUPPLIES[index];
        if (!supply) {
          throw new RangeError(`Unknown supply: ${index}`);
        }
        player.x = supply.x;
        player.y = supply.y;
        collectRepairSupplies();
        return testState();
      },
      advance: advanceTestWorld,
    };
  }
  resizeCanvas();
  requestAnimationFrame((timestamp) => renderFrame(timestamp, timestamp));
})();
