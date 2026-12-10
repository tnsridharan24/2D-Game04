(() => {
  "use strict";

  const LOGICAL_WIDTH = 1280;
  const LOGICAL_HEIGHT = 720;
  const FLOOR_BOUNDS = { x: 70, y: 76, width: 1140, height: 568 };
  const STATIC_OBSTACLES = [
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
  ];
  const MACHINES = [
    {
      id: "press-01",
      x: 690,
      y: 300,
      width: 82,
      height: 70,
      repairProgress: 0,
      repaired: false,
    },
  ];
  const WORKERS = [
    {
      id: "aisle-worker",
      x: 560,
      y: 286,
      radius: 12,
      speed: 54,
      axis: "x",
      minimum: 135,
      maximum: 625,
      direction: 1,
      walkingTime: 0,
    },
    {
      id: "inspection-worker",
      x: 970,
      y: 282,
      radius: 12,
      speed: 48,
      axis: "y",
      minimum: 264,
      maximum: 326,
      direction: 1,
      walkingTime: 0,
    },
  ];
  const COLLISION_OBSTACLES = [...STATIC_OBSTACLES, ...MACHINES];
  const PLAYER_RADIUS = 15;
  const PLAYER_SPEED = 220;
  const REPAIR_INTERACTION_RANGE = 74;
  const REPAIR_DURATION_SECONDS = 3;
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
  const player = {
    x: 640,
    y: 330,
    facingX: 0,
    facingY: -1,
    walkingTime: 0,
  };
  const canvas = document.querySelector("#game-canvas");
  const context = canvas?.getContext("2d");

  if (!(canvas instanceof HTMLCanvasElement) || !context) {
    throw new Error("Unable to initialize the game canvas.");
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
    context.moveTo(392, 260);
    context.lineTo(392, 530);
    context.moveTo(888, 260);
    context.lineTo(888, 530);
    context.stroke();
    context.restore();

    context.fillStyle = "rgba(207, 218, 210, 0.36)";
    context.font = "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.16em";
    context.textAlign = "center";
    context.fillText("SERVICE AISLE", 640, 310);
    context.strokeStyle = "rgba(207, 218, 210, 0.25)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(540, 322);
    context.lineTo(740, 322);
    context.stroke();
  }

  function drawWorkerRoutes() {
    context.save();
    context.setLineDash([8, 12]);
    context.strokeStyle = "rgba(240, 94, 82, 0.22)";
    context.lineWidth = 2;
    for (const worker of WORKERS) {
      context.beginPath();
      if (worker.axis === "x") {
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
    context.textAlign = "left";
    context.fillText("PATROL A", 145, 270);
    context.fillText("PATROL B", 984, 275);
  }

  function drawWorker(worker) {
    const facingAngle =
      worker.axis === "x"
        ? (worker.direction > 0 ? Math.PI : -Math.PI) / 2
        : worker.direction > 0
          ? Math.PI
          : 0;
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

  function drawRepairMachine(machine) {
    const centerX = machine.x + machine.width / 2;
    const centerY = machine.y + machine.height / 2;
    const nearby = getNearbyMachine() === machine;
    const statusColor = machine.repaired ? "#62c9d2" : "#f05e52";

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

    context.fillStyle = machine.repaired ? "#13343a" : "#321f21";
    context.fillRect(machine.x + 14, machine.y + 23, 30, 20);
    context.fillStyle = statusColor;
    context.beginPath();
    context.arc(machine.x + 20, machine.y + 29, 3, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = machine.repaired ? "#a4e7e5" : "#ff9a85";
    context.font = "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.textAlign = "left";
    context.fillText(
      machine.repaired ? "OK" : "FAULT",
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
    context.fillText("P-01", centerX, machine.y + machine.height - 5);

    context.fillStyle = statusColor;
    context.beginPath();
    context.arc(machine.x + machine.width - 8, machine.y + 8, 3, 0, Math.PI * 2);
    context.fill();
  }

  function drawRepairHud() {
    const machine = MACHINES[0];
    const nearby = getNearbyMachine() === machine;
    const panelX = 428;
    const panelY = 91;
    const panelWidth = 424;

    context.fillStyle = "rgba(11, 18, 21, 0.9)";
    context.fillRect(panelX, panelY, panelWidth, 43);
    context.strokeStyle = "rgba(149, 171, 173, 0.42)";
    context.lineWidth = 1;
    context.strokeRect(panelX + 0.5, panelY + 0.5, panelWidth - 1, 42);
    context.fillStyle = machine.repaired ? "#62c9d2" : "#ffb52e";
    context.fillRect(panelX, panelY, 3, 43);

    context.textAlign = "left";
    context.fillStyle = "#dce4e3";
    context.font = "700 16px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.fillText("PNEUMATIC PRESS  /  TARGET 01", panelX + 14, panelY + 15);

    context.textAlign = "right";
    context.fillStyle = machine.repaired
      ? "#62c9d2"
      : nearby
        ? "#ffcf70"
        : "#f08070";
    context.font = "700 13px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText(
      machine.repaired
        ? "REPAIRED"
        : nearby
          ? "HOLD E TO REPAIR"
          : "FAULT  /  APPROACH",
      panelX + panelWidth - 14,
      panelY + 15
    );

    const progressX = panelX + 14;
    const progressY = panelY + 25;
    const progressWidth = panelWidth - 28;
    context.fillStyle = "#263238";
    context.fillRect(progressX, progressY, progressWidth, 8);
    context.fillStyle = machine.repaired ? "#62c9d2" : "#ffb52e";
    context.fillRect(
      progressX,
      progressY,
      progressWidth * machine.repairProgress,
      8
    );
    context.fillStyle = "#96a5a7";
    context.font = "600 10px Segoe UI, Arial, sans-serif";
    context.textAlign = "right";
    context.letterSpacing = "0.08em";
    context.fillText(
      `${Math.round(machine.repairProgress * 100)}%`,
      panelX + panelWidth - 14,
      panelY + 39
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
    for (const obstacle of STATIC_OBSTACLES) {
      drawStaticObstacle(obstacle);
    }
    for (const machine of MACHINES) {
      drawRepairMachine(machine);
    }

    context.fillStyle = "rgba(218, 226, 218, 0.42)";
    context.font = "600 9px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.14em";
    context.textAlign = "left";
    context.fillText("FIXED STRUCTURES  /  KEEP CLEAR", 88, 625);
    context.textAlign = "right";
    context.fillText("FLOOR ZONE 01", 1192, 625);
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

  function intersectsStaticObstacle(x, y) {
    return COLLISION_OBSTACLES.some((obstacle) => {
      const closestX = Math.max(
        obstacle.x,
        Math.min(x, obstacle.x + obstacle.width)
      );
      const closestY = Math.max(
        obstacle.y,
        Math.min(y, obstacle.y + obstacle.height)
      );
      const distanceX = x - closestX;
      const distanceY = y - closestY;
      return (
        distanceX * distanceX + distanceY * distanceY <
        PLAYER_RADIUS * PLAYER_RADIUS
      );
    });
  }

  function canPlayerOccupy(x, y) {
    if (intersectsStaticObstacle(x, y)) {
      return false;
    }
    if (getWorkerCollision(x, y)) {
      workerContactTime = 0.7;
      return false;
    }
    return true;
  }

  function updateWorkers(deltaSeconds) {
    workerContactTime = Math.max(0, workerContactTime - deltaSeconds);

    for (const worker of WORKERS) {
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
        continue;
      }

      const distanceX = player.x - nextX;
      const distanceY = player.y - nextY;
      const combinedRadius = PLAYER_RADIUS + worker.radius;
      if (
        distanceX * distanceX + distanceY * distanceY <
        combinedRadius * combinedRadius
      ) {
        worker.direction *= -1;
        workerContactTime = 0.7;
        continue;
      }

      worker.x = nextX;
      worker.y = nextY;
      worker.walkingTime += deltaSeconds;
    }
  }

  function updatePlayer(deltaSeconds) {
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

    const machine = getNearbyMachine();
    if (machine && heldKeys.has("e") && !machine.repaired) {
      machine.repairProgress = Math.min(
        1,
        machine.repairProgress + deltaSeconds / REPAIR_DURATION_SECONDS
      );
      machine.repaired = machine.repairProgress === 1;
    }
  }

  function drawWorkerContactAlert() {
    if (workerContactTime === 0) {
      return;
    }

    const alertWidth = 154;
    const alertHeight = 24;
    const alertX = Math.max(
      12,
      Math.min(LOGICAL_WIDTH - alertWidth - 12, player.x - alertWidth / 2)
    );
    const alertY = Math.max(148, player.y - 48);
    context.fillStyle = "rgba(46, 20, 20, 0.94)";
    context.fillRect(alertX, alertY, alertWidth, alertHeight);
    context.strokeStyle = "#f05e52";
    context.lineWidth = 1;
    context.strokeRect(
      alertX + 0.5,
      alertY + 0.5,
      alertWidth - 1,
      alertHeight - 1
    );
    context.fillStyle = "#ffb5a8";
    context.font = "700 10px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.12em";
    context.textAlign = "center";
    context.fillText(
      "WORKER CONTACT  /  KEEP CLEAR",
      alertX + alertWidth / 2,
      alertY + 15
    );
  }

  function drawScene() {
    drawFactoryEnvironment();
    drawWorkers();
    drawRepairHud();
    drawPlayer();
    drawWorkerContactAlert();
  }

  function getNearbyMachine() {
    return (
      MACHINES.find((machine) => {
        if (machine.repaired) {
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
    updateWorkers(deltaSeconds);
    updatePlayer(deltaSeconds);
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
  window.addEventListener("blur", () => heldKeys.clear());
  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas);
  window.addEventListener("beforeunload", () => resizeObserver.disconnect(), {
    once: true,
  });
  resizeCanvas();
  requestAnimationFrame((timestamp) => renderFrame(timestamp, timestamp));
})();
