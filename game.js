(() => {
  "use strict";

  const LOGICAL_WIDTH = 1280;
  const LOGICAL_HEIGHT = 720;
  const canvas = document.querySelector("#game-canvas");
  const context = canvas?.getContext("2d");

  if (!(canvas instanceof HTMLCanvasElement) || !context) {
    throw new Error("Unable to initialize the game canvas.");
  }

  function drawFoundation() {
    const gradient = context.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    gradient.addColorStop(0, "#172129");
    gradient.addColorStop(1, "#10171d");
    context.fillStyle = gradient;
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    context.strokeStyle = "rgba(132, 155, 164, 0.035)";
    context.lineWidth = 1;
    for (let x = 0; x <= LOGICAL_WIDTH; x += 48) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, LOGICAL_HEIGHT);
      context.stroke();
    }
    for (let y = 0; y <= LOGICAL_HEIGHT; y += 48) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(LOGICAL_WIDTH, y);
      context.stroke();
    }

    const glow = context.createRadialGradient(
      LOGICAL_WIDTH / 2,
      LOGICAL_HEIGHT / 2,
      20,
      LOGICAL_WIDTH / 2,
      LOGICAL_HEIGHT / 2,
      510
    );
    glow.addColorStop(0, "rgba(48, 71, 79, 0.2)");
    glow.addColorStop(1, "rgba(13, 19, 24, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    context.textAlign = "center";
    context.fillStyle = "#ffb52e";
    context.font = "700 14px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.24em";
    context.fillText("INDUSTRIAL REPAIR SIMULATION", LOGICAL_WIDTH / 2, 315);

    context.fillStyle = "#e7ecee";
    context.font = "800 54px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.08em";
    context.fillText("SHIFT PROTOCOL", LOGICAL_WIDTH / 2, 378);

    context.fillStyle = "#9aa7ad";
    context.font = "500 15px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.04em";
    context.fillText("GAME SYSTEMS INITIALIZED", LOGICAL_WIDTH / 2, 418);

    context.fillStyle = "#66747b";
    context.font = "600 11px Segoe UI, Arial, sans-serif";
    context.letterSpacing = "0.16em";
    context.fillText("PROJECT FOUNDATION  /  PHASE 01", LOGICAL_WIDTH / 2, 664);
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
    drawFoundation();
  }

  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas);
  window.addEventListener("beforeunload", () => resizeObserver.disconnect(), {
    once: true,
  });
  resizeCanvas();
})();
