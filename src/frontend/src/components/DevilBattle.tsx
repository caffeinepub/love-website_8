import { useCallback, useEffect, useRef } from "react";

interface Character {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  vx: number;
  vy: number;
  attackCooldown: number;
  invincible: number;
  width: number;
  height: number;
}

interface Enemy {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  vx: number;
  vy: number;
  id: number;
}

interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  owner: "sherry" | "merin";
  id: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface GameState {
  mode: "splash" | "playing" | "gameOver" | "victory";
  sherry: Character;
  merin: Character;
  enemies: Enemy[];
  projectiles: Projectile[];
  particles: Particle[];
  floatingTexts: FloatingText[];
  wave: number;
  score: number;
  enemiesInWave: number;
  enemiesDefeated: number;
  waveAnnounce: number;
  keys: Set<string>;
  nextId: number;
  spawnTimer: number;
  combo: number;
  comboTimer: number;
  shakeFrames: number;
  shakeIntensity: number;
  flashFrames: number;
  flashColor: string;
  frameCount: number;
}

const W = 800;
const H = 450;
const GROUND = 380;
const PLAYER_SPEED = 3;
const ENEMY_SPEED = 1.5;
const PROJ_SPEED = 6;
const MAX_WAVES = 5;
const KILL_COLORS = ["#FF0088", "#FFFF00", "#00FFCC", "#FF4400", "#AA00FF"];

function createGame(): GameState {
  return {
    mode: "splash",
    sherry: {
      x: 280,
      y: GROUND - 44,
      hp: 100,
      maxHp: 100,
      vx: 0,
      vy: 0,
      attackCooldown: 0,
      invincible: 0,
      width: 16,
      height: 44,
    },
    merin: {
      x: 440,
      y: GROUND - 44,
      hp: 100,
      maxHp: 100,
      vx: 0,
      vy: 0,
      attackCooldown: 0,
      invincible: 0,
      width: 16,
      height: 44,
    },
    enemies: [],
    projectiles: [],
    particles: [],
    floatingTexts: [],
    wave: 1,
    score: 0,
    enemiesInWave: 3,
    enemiesDefeated: 0,
    waveAnnounce: 180,
    keys: new Set<string>(),
    nextId: 0,
    spawnTimer: 60,
    combo: 0,
    comboTimer: 0,
    shakeFrames: 0,
    shakeIntensity: 0,
    flashFrames: 0,
    flashColor: "#FF0000",
    frameCount: 0,
  };
}

function drawCharacter(
  ctx: CanvasRenderingContext2D,
  c: Character,
  isSherry: boolean,
  _label: string,
) {
  const color = isSherry ? "#F08FB1" : "#7BB8F0";
  const hairColor = isSherry ? "#E05090" : "#4A6FA5";
  const legColor = isSherry ? "#E07090" : "#5A90C0";
  const glowColor = isSherry ? "#FF44AA" : "#44AAFF";
  const flash = c.invincible > 0 && Math.floor(c.invincible / 4) % 2 === 0;
  if (flash) return;

  const x = Math.round(c.x);
  const y = Math.round(c.y);

  ctx.shadowBlur = 8;
  ctx.shadowColor = glowColor;

  // Hair
  ctx.fillStyle = hairColor;
  ctx.fillRect(x - 9, y, isSherry ? 18 : 14, 7);

  // Head
  ctx.fillStyle = "#FDBCB4";
  ctx.fillRect(x - 8, y + 7, 16, 14);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#5B3B49";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x - 8, y + 7, 16, 14);

  // Eyes
  ctx.fillStyle = "#3B1F2A";
  ctx.fillRect(x - 4, y + 12, 3, 3);
  ctx.fillRect(x + 2, y + 12, 3, 3);

  // Body
  ctx.shadowBlur = 6;
  ctx.shadowColor = glowColor;
  ctx.fillStyle = color;
  ctx.fillRect(x - 8, y + 21, 16, 16);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#5B3B49";
  ctx.strokeRect(x - 8, y + 21, 16, 16);

  // Legs
  ctx.fillStyle = legColor;
  ctx.fillRect(x - 7, y + 37, 6, 10);
  ctx.fillRect(x + 1, y + 37, 6, 10);
  ctx.strokeStyle = "#5B3B49";
  ctx.strokeRect(x - 7, y + 37, 6, 10);
  ctx.strokeRect(x + 1, y + 37, 6, 10);

  // Weapon
  if (isSherry) {
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#CBB3FF";
    ctx.fillStyle = "#CBB3FF";
    ctx.fillRect(x + 8, y + 15, 3, 20);
    ctx.fillStyle = "#F08FB1";
    ctx.beginPath();
    ctx.arc(x + 9.5, y + 13, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else {
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#88CCFF";
    ctx.fillStyle = "#C0C0C0";
    ctx.fillRect(x - 14, y + 20, 20, 4);
    ctx.fillStyle = "#F3C19A";
    ctx.fillRect(x - 18, y + 18, 6, 8);
    ctx.shadowBlur = 0;
  }
}

function drawEnemy(
  ctx: CanvasRenderingContext2D,
  e: Enemy,
  frameCount: number,
) {
  const x = Math.round(e.x);
  const bob = Math.sin(frameCount * 0.1 + e.id) * 3;
  const y = Math.round(e.y + bob);

  // Neon aura
  ctx.shadowBlur = 12;
  ctx.shadowColor = "#FF2200";

  ctx.fillStyle = "#8B0000";
  ctx.fillRect(x - 5, y - 6, 4, 8);
  ctx.fillRect(x + 1, y - 6, 4, 8);

  ctx.fillStyle = "#E05050";
  ctx.fillRect(x - 7, y, 14, 18);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#3B1F2A";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x - 7, y, 14, 18);

  ctx.fillStyle = "#FFD700";
  ctx.fillRect(x - 4, y + 4, 3, 3);
  ctx.fillRect(x + 1, y + 4, 3, 3);

  ctx.fillStyle = "#C03030";
  ctx.fillRect(x - 6, y + 18, 5, 8);
  ctx.fillRect(x + 1, y + 18, 5, 8);

  const barW = 28;
  const barH = 4;
  const bx = x - barW / 2;
  const by = y - 12;
  ctx.fillStyle = "#3B1F2A";
  ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
  ctx.fillStyle = "#E05050";
  ctx.fillRect(bx, by, barW, barH);

  ctx.shadowBlur = 6;
  ctx.shadowColor = "#FF2200";
  ctx.fillStyle = "#FF6060";
  ctx.fillRect(bx, by, Math.max(0, (e.hp / e.maxHp) * barW), barH);
  ctx.shadowBlur = 0;
}

const CLOUD_PARAMS: [number, number, number, number][] = [
  [100, 60, 80, 30],
  [300, 40, 100, 35],
  [600, 70, 120, 40],
  [720, 45, 70, 25],
];

function drawBackground(ctx: CanvasRenderingContext2D) {
  // Dark fantasy sky
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
  sky.addColorStop(0, "#1A0040");
  sky.addColorStop(0.5, "#3D0060");
  sky.addColorStop(1, "#8B0040");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, GROUND);

  // Purple-tinted clouds
  ctx.fillStyle = "rgba(160, 80, 200, 0.15)";
  for (const [cx, cy, cw, ch] of CLOUD_PARAMS) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw / 2, ch / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Darker hills
  ctx.fillStyle = "#1A3020";
  ctx.beginPath();
  ctx.moveTo(0, GROUND);
  ctx.bezierCurveTo(100, GROUND - 60, 200, GROUND - 40, 300, GROUND);
  ctx.bezierCurveTo(400, GROUND - 70, 500, GROUND - 50, 600, GROUND);
  ctx.bezierCurveTo(700, GROUND - 55, 750, GROUND - 30, W, GROUND);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.fill();

  const ground = ctx.createLinearGradient(0, GROUND, 0, H);
  ground.addColorStop(0, "#1A3020");
  ground.addColorStop(1, "#0D1A10");
  ctx.fillStyle = ground;
  ctx.fillRect(0, GROUND, W, H - GROUND);

  // Neon green ground line
  ctx.shadowBlur = 6;
  ctx.shadowColor = "#00FF88";
  ctx.strokeStyle = "#00FF44";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, GROUND);
  ctx.lineTo(W, GROUND);
  ctx.stroke();
  ctx.shadowBlur = 0;
}

function drawHUD(ctx: CanvasRenderingContext2D, gs: GameState) {
  // Sherry HP
  ctx.fillStyle = "rgba(20, 0, 30, 0.85)";
  ctx.fillRect(10, 10, 160, 40);
  ctx.strokeStyle = "#FF44AA";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(10, 10, 160, 40);
  ctx.font = "bold 11px monospace";
  ctx.fillStyle = "#FF88CC";
  ctx.fillText("\u2665 Sherry", 16, 26);
  ctx.fillStyle = "#2A0010";
  ctx.fillRect(16, 30, 148, 12);
  ctx.shadowBlur = 8;
  ctx.shadowColor = "#FF44AA";
  ctx.fillStyle = "#F08FB1";
  ctx.fillRect(16, 30, Math.max(0, (gs.sherry.hp / gs.sherry.maxHp) * 148), 12);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#FF44AA";
  ctx.strokeRect(16, 30, 148, 12);

  // Merin HP
  ctx.fillStyle = "rgba(0, 10, 30, 0.85)";
  ctx.fillRect(W - 170, 10, 160, 40);
  ctx.strokeStyle = "#44AAFF";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(W - 170, 10, 160, 40);
  ctx.font = "bold 11px monospace";
  ctx.fillStyle = "#88CCFF";
  ctx.fillText("\u2665 Merin", W - 164, 26);
  ctx.fillStyle = "#001020";
  ctx.fillRect(W - 164, 30, 148, 12);
  ctx.shadowBlur = 8;
  ctx.shadowColor = "#44AAFF";
  ctx.fillStyle = "#7BB8F0";
  ctx.fillRect(
    W - 164,
    30,
    Math.max(0, (gs.merin.hp / gs.merin.maxHp) * 148),
    12,
  );
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#44AAFF";
  ctx.strokeRect(W - 164, 30, 148, 12);

  // Wave / Score
  ctx.fillStyle = "rgba(10, 0, 25, 0.85)";
  ctx.fillRect(W / 2 - 90, 10, 180, 40);
  ctx.strokeStyle = "#CBB3FF";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(W / 2 - 90, 10, 180, 40);
  ctx.font = "bold 12px monospace";
  ctx.shadowBlur = 6;
  ctx.shadowColor = "#CBB3FF";
  ctx.fillStyle = "#CBB3FF";
  ctx.textAlign = "center";
  ctx.fillText(`Wave ${gs.wave} / ${MAX_WAVES}`, W / 2, 28);
  ctx.fillText(`Score: ${gs.score}`, W / 2, 44);
  ctx.shadowBlur = 0;
  ctx.textAlign = "left";

  // Combo display
  if (gs.combo >= 2 && gs.comboTimer > 0) {
    const comboAlpha = Math.min(1, gs.comboTimer / 30);
    ctx.globalAlpha = comboAlpha;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#FFFF00";
    ctx.fillStyle = "#FFD700";
    ctx.font = `bold ${16 + gs.combo * 2}px monospace`;
    ctx.textAlign = "center";
    ctx.fillText(`x${gs.combo} COMBO!`, W / 2, 80);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
  }
}

function drawFloatingTexts(
  ctx: CanvasRenderingContext2D,
  floatingTexts: FloatingText[],
) {
  for (const ft of floatingTexts) {
    const alpha = ft.life / ft.maxLife;
    ctx.globalAlpha = alpha;
    ctx.shadowBlur = 8;
    ctx.shadowColor = ft.color;
    ctx.fillStyle = ft.color;
    ctx.font = `bold ${ft.size}px monospace`;
    ctx.textAlign = "center";
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
  ctx.textAlign = "left";
}

function drawScanlines(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = "#000";
  for (let scanY = 0; scanY < H; scanY += 3) {
    ctx.fillRect(0, scanY, W, 1);
  }
  ctx.restore();
}

export default function DevilBattle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gsRef = useRef<GameState>(createGame());
  const rafRef = useRef<number>(0);

  const spawnEnemy = useCallback((gs: GameState) => {
    const fromLeft = Math.random() < 0.5;
    const x = fromLeft ? -20 : W + 20;
    const y = GROUND - 26;
    gs.enemies.push({
      x,
      y,
      hp: 30,
      maxHp: 30,
      vx: fromLeft ? ENEMY_SPEED : -ENEMY_SPEED,
      vy: 0,
      id: gs.nextId++,
    });
  }, []);

  const addKillParticles = useCallback(
    (gs: GameState, x: number, y: number) => {
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        gs.particles.push({
          x,
          y,
          vx: Math.cos(angle) * (2 + Math.random() * 3),
          vy: Math.sin(angle) * (2 + Math.random() * 3) - 1,
          life: 40,
          maxLife: 40,
          color: KILL_COLORS[i % KILL_COLORS.length],
        });
      }
    },
    [],
  );

  const addParticles = useCallback((gs: GameState, x: number, y: number) => {
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      gs.particles.push({
        x,
        y,
        vx: Math.cos(angle) * (2 + Math.random() * 2),
        vy: Math.sin(angle) * (2 + Math.random() * 2) - 1,
        life: 30,
        maxLife: 30,
        color: Math.random() < 0.5 ? "#F08FB1" : "#CBB3FF",
      });
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const handleKey = (e: KeyboardEvent) => {
      const gs = gsRef.current;
      if (e.type === "keydown") {
        gs.keys.add(e.key.toLowerCase());
        if (e.key === "Enter") {
          if (
            gs.mode === "splash" ||
            gs.mode === "gameOver" ||
            gs.mode === "victory"
          ) {
            gsRef.current = createGame();
            gsRef.current.mode = "playing";
            gsRef.current.waveAnnounce = 120;
            gsRef.current.shakeFrames = 20;
            gsRef.current.shakeIntensity = 5;
          }
        }
        if (e.key.toLowerCase() === "z" && gs.mode === "playing") {
          if (gs.sherry.attackCooldown <= 0 && gs.sherry.hp > 0) {
            gs.sherry.attackCooldown = 25;
            gs.projectiles.push({
              x: gs.sherry.x + 10,
              y: gs.sherry.y + 20,
              vx: PROJ_SPEED,
              vy: 0,
              owner: "sherry",
              id: gs.nextId++,
            });
            gs.projectiles.push({
              x: gs.sherry.x - 10,
              y: gs.sherry.y + 20,
              vx: -PROJ_SPEED,
              vy: 0,
              owner: "sherry",
              id: gs.nextId++,
            });
          }
        }
        if (e.key.toLowerCase() === "x" && gs.mode === "playing") {
          if (gs.merin.attackCooldown <= 0 && gs.merin.hp > 0) {
            gs.merin.attackCooldown = 20;
            gs.enemies = gs.enemies.filter((en) => {
              const dx = en.x - gs.merin.x;
              const dy = en.y - gs.merin.y;
              if (Math.abs(dx) < 60 && Math.abs(dy) < 40) {
                en.hp -= 50;
                addKillParticles(gs, en.x, en.y);
                if (en.hp <= 0) {
                  gs.score += 100;
                  gs.enemiesDefeated++;
                  gs.combo++;
                  gs.comboTimer = 180;
                  // Critical hit text
                  gs.floatingTexts.push({
                    x: en.x,
                    y: en.y - 20,
                    text: "CRITICAL HIT! 💥",
                    life: 60,
                    maxLife: 60,
                    color: "#FFD700",
                    size: 18,
                  });
                  if (gs.combo >= 2) {
                    gs.floatingTexts.push({
                      x: en.x,
                      y: en.y - 45,
                      text: `x${gs.combo} COMBO!`,
                      life: 60,
                      maxLife: 60,
                      color: "#FFFF00",
                      size: 14,
                    });
                  }
                  return false;
                }
                addParticles(gs, en.x, en.y);
              }
              return true;
            });
          }
        }
        e.preventDefault();
      } else {
        gs.keys.delete(e.key.toLowerCase());
      }
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("keyup", handleKey);

    const loop = () => {
      const gs = gsRef.current;
      gs.frameCount++;

      ctx.clearRect(0, 0, W, H);

      // --- SPLASH SCREEN ---
      if (gs.mode === "splash") {
        const splashBg = ctx.createLinearGradient(0, 0, 0, H);
        splashBg.addColorStop(0, "#0D0020");
        splashBg.addColorStop(1, "#1A0040");
        ctx.fillStyle = splashBg;
        ctx.fillRect(0, 0, W, H);

        // Animated stars
        for (let i = 0; i < 30; i++) {
          const sx = (i * 83 + gs.frameCount * 0.2) % W;
          const sy = (i * 47 + 20) % (H - 40);
          const bright = 0.4 + Math.sin(gs.frameCount * 0.05 + i) * 0.3;
          ctx.globalAlpha = bright;
          ctx.fillStyle =
            i % 3 === 0 ? "#00FFCC" : i % 2 === 0 ? "#FF44FF" : "#FFFFFF";
          ctx.fillRect(sx, sy, 2, 2);
          ctx.globalAlpha = 1;
        }

        ctx.textAlign = "center";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#FF44FF";
        ctx.fillStyle = "#FF88CC";
        ctx.font = "bold 32px sans-serif";
        ctx.fillText("⚔️ Sherry & Merin vs The Devils! ♥", W / 2, 160);
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00FFCC";
        ctx.fillStyle = "#00FFCC";
        ctx.font = "bold 18px monospace";
        ctx.fillText("Press ENTER to Start", W / 2, 220);
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#CBB3FF";
        ctx.font = "14px monospace";
        ctx.fillText(
          "Arrow Keys: Move Sherry  |  WASD: Move Merin",
          W / 2,
          280,
        );
        ctx.fillText(
          "Z: Sherry shoots hearts  |  X: Merin swings sword",
          W / 2,
          305,
        );
        ctx.textAlign = "left";
        drawScanlines(ctx);
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      // --- PLAYING ---
      if (gs.mode === "playing") {
        if (gs.waveAnnounce > 0) gs.waveAnnounce--;

        // Combo timer decay
        if (gs.comboTimer > 0) {
          gs.comboTimer--;
          if (gs.comboTimer === 0) gs.combo = 0;
        }

        if (gs.sherry.hp > 0) {
          gs.sherry.vx = 0;
          if (gs.keys.has("arrowleft")) gs.sherry.vx = -PLAYER_SPEED;
          if (gs.keys.has("arrowright")) gs.sherry.vx = PLAYER_SPEED;
          if (gs.keys.has("arrowup")) gs.sherry.vy = -PLAYER_SPEED;
          if (gs.keys.has("arrowdown")) gs.sherry.vy = PLAYER_SPEED;
          else if (!gs.keys.has("arrowup")) gs.sherry.vy = 0;
          gs.sherry.x = Math.max(
            20,
            Math.min(W - 20, gs.sherry.x + gs.sherry.vx),
          );
          gs.sherry.y = Math.max(
            GROUND - 80,
            Math.min(GROUND - 44, gs.sherry.y + gs.sherry.vy),
          );
          if (gs.sherry.attackCooldown > 0) gs.sherry.attackCooldown--;
          if (gs.sherry.invincible > 0) gs.sherry.invincible--;
        }

        if (gs.merin.hp > 0) {
          gs.merin.vx = 0;
          if (gs.keys.has("a")) gs.merin.vx = -PLAYER_SPEED;
          if (gs.keys.has("d")) gs.merin.vx = PLAYER_SPEED;
          if (gs.keys.has("w")) gs.merin.vy = -PLAYER_SPEED;
          if (gs.keys.has("s")) gs.merin.vy = PLAYER_SPEED;
          else if (!gs.keys.has("w")) gs.merin.vy = 0;
          gs.merin.x = Math.max(20, Math.min(W - 20, gs.merin.x + gs.merin.vx));
          gs.merin.y = Math.max(
            GROUND - 80,
            Math.min(GROUND - 44, gs.merin.y + gs.merin.vy),
          );
          if (gs.merin.attackCooldown > 0) gs.merin.attackCooldown--;
          if (gs.merin.invincible > 0) gs.merin.invincible--;
        }

        if (gs.waveAnnounce <= 0) {
          const totalForWave = gs.wave * 3;
          const alreadySpawned = gs.enemiesDefeated + gs.enemies.length;
          if (alreadySpawned < totalForWave) {
            gs.spawnTimer--;
            if (gs.spawnTimer <= 0) {
              spawnEnemy(gs);
              gs.spawnTimer = Math.max(30, 90 - gs.wave * 10);
            }
          }
        }

        for (const en of gs.enemies) {
          const targets = [gs.sherry, gs.merin].filter((p) => p.hp > 0);
          if (targets.length === 0) break;
          let nearest = targets[0];
          for (const t of targets) {
            if (Math.abs(t.x - en.x) < Math.abs(nearest.x - en.x)) nearest = t;
          }
          const dx = nearest.x - en.x;
          en.vx = dx > 0 ? ENEMY_SPEED : -ENEMY_SPEED;
          en.x += en.vx;

          for (const p of [gs.sherry, gs.merin]) {
            if (p.hp <= 0 || p.invincible > 0) continue;
            if (Math.abs(en.x - p.x) < 20 && Math.abs(en.y - p.y) < 30) {
              p.hp = Math.max(0, p.hp - 8);
              p.invincible = 60;
              addParticles(gs, p.x, p.y);
              // Hit shake
              gs.shakeFrames = 12;
              gs.shakeIntensity = 4;
            }
          }
        }

        gs.projectiles = gs.projectiles.filter((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20 || p.x > W + 20) return false;

          let hit = false;
          gs.enemies = gs.enemies.filter((en) => {
            if (hit) return true;
            if (Math.abs(en.x - p.x) < 20 && Math.abs(en.y - p.y) < 20) {
              en.hp -= 35;
              addKillParticles(gs, en.x, en.y);
              if (en.hp <= 0) {
                gs.score += 100;
                gs.enemiesDefeated++;
                gs.combo++;
                gs.comboTimer = 180;
                if (gs.combo >= 2) {
                  gs.floatingTexts.push({
                    x: en.x,
                    y: en.y - 30,
                    text: `x${gs.combo} COMBO!`,
                    life: 60,
                    maxLife: 60,
                    color: "#FFFF00",
                    size: 14,
                  });
                }
                return false;
              }
              hit = true;
            }
            return true;
          });
          return !hit;
        });

        gs.particles = gs.particles.filter((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.2;
          p.life--;
          return p.life > 0;
        });

        // Update floating texts
        gs.floatingTexts = gs.floatingTexts.filter((ft) => {
          ft.y -= 1;
          ft.life--;
          return ft.life > 0;
        });

        const totalForWave = gs.wave * 3;
        if (gs.enemiesDefeated >= totalForWave && gs.enemies.length === 0) {
          if (gs.wave >= MAX_WAVES) {
            gs.mode = "victory";
            gs.flashFrames = 30;
            gs.flashColor = "#FFD700";
          } else {
            gs.wave++;
            gs.enemiesDefeated = 0;
            gs.enemies = [];
            gs.projectiles = [];
            gs.spawnTimer = 90;
            gs.waveAnnounce = 150;
            gs.shakeFrames = 20;
            gs.shakeIntensity = 5;
          }
        }

        if (gs.sherry.hp <= 0 && gs.merin.hp <= 0) {
          gs.mode = "gameOver";
          gs.flashFrames = 30;
          gs.flashColor = "#FF0000";
        }
      }

      // --- Compute shake offset ---
      let shakeX = 0;
      let shakeY = 0;
      if (gs.shakeFrames > 0) {
        shakeX = (Math.random() - 0.5) * gs.shakeIntensity * 2;
        shakeY = (Math.random() - 0.5) * gs.shakeIntensity * 2;
        gs.shakeFrames--;
      }

      // --- DRAW WORLD (with shake) ---
      ctx.save();
      ctx.translate(shakeX, shakeY);

      drawBackground(ctx);

      for (const p of gs.particles) {
        const alpha = p.life / p.maxLife;
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.font = "14px monospace";
        ctx.textAlign = "center";
        ctx.fillText("♥", p.x, p.y);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }
      ctx.textAlign = "left";

      // Glowing projectiles
      for (const p of gs.projectiles) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = p.owner === "sherry" ? "#FF44FF" : "#44AAFF";
        ctx.fillStyle = p.owner === "sherry" ? "#FF88CC" : "#88CCFF";
        ctx.font = "20px monospace";
        ctx.textAlign = "center";
        ctx.fillText("♥", p.x, p.y);
        ctx.shadowBlur = 0;
        ctx.textAlign = "left";
      }

      for (const en of gs.enemies) {
        drawEnemy(ctx, en, gs.frameCount);
      }

      if (gs.sherry.hp > 0) drawCharacter(ctx, gs.sherry, true, "Sherry");
      if (gs.merin.hp > 0) drawCharacter(ctx, gs.merin, false, "Merin");

      // Floating texts inside world
      drawFloatingTexts(ctx, gs.floatingTexts);

      ctx.restore();

      // --- HUD (no shake) ---
      if (gs.mode === "playing") {
        drawHUD(ctx, gs);

        if (gs.waveAnnounce > 0) {
          const alpha = Math.min(1, gs.waveAnnounce / 40);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = "rgba(10, 0, 30, 0.85)";
          ctx.fillRect(W / 2 - 160, H / 2 - 45, 320, 80);
          ctx.shadowBlur = 15;
          ctx.shadowColor = "#FF44FF";
          ctx.fillStyle = "#FF88CC";
          ctx.font = "bold 28px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`⚔️ Wave ${gs.wave}!`, W / 2, H / 2 + 5);
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
          ctx.textAlign = "left";
        }
      }

      // Screen flash
      if (gs.flashFrames > 0) {
        ctx.globalAlpha = (gs.flashFrames / 30) * 0.5;
        ctx.fillStyle = gs.flashColor;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
        gs.flashFrames--;
      }

      if (gs.mode === "gameOver") {
        drawHUD(ctx, gs);
        ctx.fillStyle = "rgba(20, 0, 0, 0.85)";
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#FF2200";
        ctx.fillStyle = "#FF4444";
        ctx.font = "bold 48px sans-serif";
        ctx.fillText("💔 Game Over!", W / 2, H / 2 - 40);
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#FFFFFF";
        ctx.fillStyle = "#F7EFE7";
        ctx.font = "bold 20px monospace";
        ctx.fillText(`Final Score: ${gs.score}`, W / 2, H / 2 + 10);
        ctx.shadowBlur = 6;
        ctx.shadowColor = "#CBB3FF";
        ctx.fillStyle = "#CBB3FF";
        ctx.font = "16px monospace";
        ctx.fillText("Press ENTER to try again", W / 2, H / 2 + 50);
        ctx.shadowBlur = 0;
        ctx.textAlign = "left";
      }

      if (gs.mode === "victory") {
        drawHUD(ctx, gs);
        ctx.fillStyle = "rgba(10, 10, 0, 0.8)";
        ctx.fillRect(0, 0, W, H);
        // Spinning stars
        const starAngle = gs.frameCount * 0.04;
        const starRadius = 80;
        for (let s = 0; s < 8; s++) {
          const angle = starAngle + (s / 8) * Math.PI * 2;
          const sx = W / 2 + Math.cos(angle) * starRadius;
          const sy = H / 2 - 40 + Math.sin(angle) * starRadius * 0.5;
          ctx.font = "20px monospace";
          ctx.textAlign = "center";
          ctx.fillText("⭐", sx, sy);
        }
        ctx.textAlign = "center";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#FFD700";
        ctx.fillStyle = "#F3C19A";
        ctx.font = "bold 42px sans-serif";
        ctx.fillText("♥ Love Conquers All! ♥", W / 2, H / 2 - 50);
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#FF88CC";
        ctx.fillStyle = "#F08FB1";
        ctx.font = "bold 24px monospace";
        ctx.fillText("Sherry & Merin WIN!", W / 2, H / 2);
        ctx.shadowBlur = 6;
        ctx.shadowColor = "#FFFFFF";
        ctx.fillStyle = "#F7EFE7";
        ctx.font = "bold 18px monospace";
        ctx.fillText(`Score: ${gs.score}`, W / 2, H / 2 + 45);
        ctx.shadowBlur = 6;
        ctx.shadowColor = "#CBB3FF";
        ctx.fillStyle = "#CBB3FF";
        ctx.font = "14px monospace";
        ctx.fillText("Press ENTER to play again", W / 2, H / 2 + 80);
        ctx.shadowBlur = 0;
        ctx.textAlign = "left";
      }

      // CRT scanlines — always on top
      drawScanlines(ctx);

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("keyup", handleKey);
    };
  }, [spawnEnemy, addParticles, addKillParticles]);

  const handleTouch = useCallback((key: string, pressed: boolean) => {
    const gs = gsRef.current;
    if (pressed) {
      gs.keys.add(key);
      if (
        key === "enter" &&
        (gs.mode === "splash" ||
          gs.mode === "gameOver" ||
          gs.mode === "victory")
      ) {
        gsRef.current = createGame();
        gsRef.current.mode = "playing";
        gsRef.current.waveAnnounce = 120;
        gsRef.current.shakeFrames = 20;
        gsRef.current.shakeIntensity = 5;
      }
    } else {
      gs.keys.delete(key);
    }
  }, []);

  return (
    <section
      id="battle"
      className="py-20 px-6"
      style={{
        background: "linear-gradient(180deg, #0D0020 0%, #1A0040 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{
              fontFamily: "'Fredoka One', cursive",
              color: "#CBB3FF",
              textShadow:
                "0 0 20px rgba(203,179,255,0.8), 0 0 40px rgba(203,179,255,0.4)",
            }}
          >
            ⚔️ Battle the Devils
          </h2>
          <p style={{ color: "#A080C0" }} className="text-lg">
            Fight for your love! Sherry and Merin vs the forces of evil
          </p>
        </div>

        <div
          className="rounded-2xl overflow-hidden"
          style={{
            border: "2px solid #6600AA",
            boxShadow:
              "0 0 30px rgba(150,50,255,0.5), 0 0 60px rgba(150,50,255,0.2)",
          }}
        >
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              maxHeight: 450,
            }}
          />
        </div>

        <div
          className="mt-6 rounded-2xl p-5 grid grid-cols-2 gap-4 text-sm"
          style={{
            background: "rgba(20,0,40,0.8)",
            border: "1px solid rgba(203,179,255,0.3)",
            boxShadow: "0 0 20px rgba(150,50,255,0.2)",
          }}
        >
          <div>
            <div
              className="font-bold mb-2"
              style={{
                fontFamily: "'Fredoka One', cursive",
                color: "#FF88CC",
                textShadow: "0 0 8px #FF44AA",
              }}
            >
              ♥ Sherry (Pink)
            </div>
            <div style={{ color: "#C090A0" }}>Arrow Keys — Move</div>
            <div style={{ color: "#C090A0" }}>Z — Shoot Love Hearts</div>
          </div>
          <div>
            <div
              className="font-bold mb-2"
              style={{
                fontFamily: "'Fredoka One', cursive",
                color: "#88CCFF",
                textShadow: "0 0 8px #44AAFF",
              }}
            >
              ♥ Merin (Blue)
            </div>
            <div style={{ color: "#90A0C0" }}>WASD — Move</div>
            <div style={{ color: "#90A0C0" }}>X — Sword Swing</div>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="mt-6 md:hidden">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div
                className="text-sm font-bold mb-2"
                style={{
                  color: "#FF88CC",
                  fontFamily: "'Fredoka One', cursive",
                }}
              >
                Sherry
              </div>
              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  className="w-12 h-12 rounded-lg text-lg font-bold"
                  style={{
                    background: "rgba(240,143,177,0.2)",
                    border: "1px solid #FF44AA",
                    color: "#FF88CC",
                  }}
                  onTouchStart={() => handleTouch("arrowup", true)}
                  onTouchEnd={() => handleTouch("arrowup", false)}
                >
                  ↑
                </button>
                <div className="flex gap-1">
                  <button
                    type="button"
                    className="w-12 h-12 rounded-lg text-lg font-bold"
                    style={{
                      background: "rgba(240,143,177,0.2)",
                      border: "1px solid #FF44AA",
                      color: "#FF88CC",
                    }}
                    onTouchStart={() => handleTouch("arrowleft", true)}
                    onTouchEnd={() => handleTouch("arrowleft", false)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="w-12 h-12 rounded-lg text-lg font-bold"
                    style={{
                      background: "rgba(240,143,177,0.2)",
                      border: "1px solid #FF44AA",
                      color: "#FF88CC",
                    }}
                    onTouchStart={() => handleTouch("arrowdown", true)}
                    onTouchEnd={() => handleTouch("arrowdown", false)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="w-12 h-12 rounded-lg text-lg font-bold"
                    style={{
                      background: "rgba(240,143,177,0.2)",
                      border: "1px solid #FF44AA",
                      color: "#FF88CC",
                    }}
                    onTouchStart={() => handleTouch("arrowright", true)}
                    onTouchEnd={() => handleTouch("arrowright", false)}
                  >
                    →
                  </button>
                </div>
                <button
                  type="button"
                  className="w-24 h-10 rounded-lg text-sm font-bold mt-1"
                  style={{
                    background: "rgba(203,179,255,0.2)",
                    border: "1px solid #9966FF",
                    color: "#CBB3FF",
                  }}
                  onTouchStart={() => handleTouch("z", true)}
                  onTouchEnd={() => handleTouch("z", false)}
                >
                  ♥ Attack
                </button>
              </div>
            </div>
            <div className="text-center">
              <div
                className="text-sm font-bold mb-2"
                style={{
                  color: "#88CCFF",
                  fontFamily: "'Fredoka One', cursive",
                }}
              >
                Merin
              </div>
              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  className="w-12 h-12 rounded-lg text-lg font-bold"
                  style={{
                    background: "rgba(123,184,240,0.2)",
                    border: "1px solid #44AAFF",
                    color: "#88CCFF",
                  }}
                  onTouchStart={() => handleTouch("w", true)}
                  onTouchEnd={() => handleTouch("w", false)}
                >
                  ↑
                </button>
                <div className="flex gap-1">
                  <button
                    type="button"
                    className="w-12 h-12 rounded-lg text-lg font-bold"
                    style={{
                      background: "rgba(123,184,240,0.2)",
                      border: "1px solid #44AAFF",
                      color: "#88CCFF",
                    }}
                    onTouchStart={() => handleTouch("a", true)}
                    onTouchEnd={() => handleTouch("a", false)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="w-12 h-12 rounded-lg text-lg font-bold"
                    style={{
                      background: "rgba(123,184,240,0.2)",
                      border: "1px solid #44AAFF",
                      color: "#88CCFF",
                    }}
                    onTouchStart={() => handleTouch("s", true)}
                    onTouchEnd={() => handleTouch("s", false)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="w-12 h-12 rounded-lg text-lg font-bold"
                    style={{
                      background: "rgba(123,184,240,0.2)",
                      border: "1px solid #44AAFF",
                      color: "#88CCFF",
                    }}
                    onTouchStart={() => handleTouch("d", true)}
                    onTouchEnd={() => handleTouch("d", false)}
                  >
                    →
                  </button>
                </div>
                <button
                  type="button"
                  className="w-24 h-10 rounded-lg text-sm font-bold mt-1"
                  style={{
                    background: "rgba(243,193,154,0.2)",
                    border: "1px solid #F3A060",
                    color: "#F3C19A",
                  }}
                  onTouchStart={() => handleTouch("x", true)}
                  onTouchEnd={() => handleTouch("x", false)}
                >
                  ⚔️ Sword
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="w-full mt-4 py-3 rounded-full text-lg font-bold"
            style={{
              background: "rgba(0,255,136,0.15)",
              border: "2px solid #00FF88",
              fontFamily: "'Fredoka One', cursive",
              color: "#00FF88",
              boxShadow: "0 0 15px rgba(0,255,136,0.4)",
            }}
            onTouchStart={() => handleTouch("enter", true)}
            onTouchEnd={() => handleTouch("enter", false)}
          >
            ▶ Start / Restart
          </button>
        </div>
      </div>
    </section>
  );
}
