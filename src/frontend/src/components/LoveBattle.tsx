import { useCallback, useEffect, useReducer, useRef } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type CardType = "attack" | "defense" | "heal" | "special";
type Phase =
  | "start"
  | "playerTurn"
  | "animating"
  | "enemyTurn"
  | "waveComplete"
  | "victory"
  | "gameOver";

interface Card {
  id: string;
  name: string;
  flavor: string;
  type: CardType;
  minDmg: number;
  maxDmg: number;
  effect?: string;
  emoji: string;
}

interface FloatingText {
  id: number;
  text: string;
  color: string;
  target: "enemy" | "sherry" | "merin";
}

interface BattleState {
  phase: Phase;
  wave: number;
  score: number;
  sherryhp: number;
  merinhp: number;
  enemyhp: number;
  enemyMaxHp: number;
  enemyName: string;
  shielded: boolean;
  stunned: boolean;
  combo: number;
  log: string[];
  hand: Card[];
  animatingCard: string | null;
  floatingTexts: FloatingText[];
  enemyHit: boolean;
  playerHit: "sherry" | "merin" | null;
  showStunned: boolean;
  showCritical: boolean;
}

type Action =
  | { type: "START_GAME" }
  | { type: "PLAY_CARD"; card: Card }
  | {
      type: "RESOLVE_PLAYER";
      card: Card;
      dmg: number;
      heal: number;
      isCritical: boolean;
      stunned: boolean;
      floatId: number;
    }
  | {
      type: "ENEMY_ATTACK";
      dmg: number;
      target: "sherry" | "merin";
      moveName: string;
      bothTargets: boolean;
      floatId: number;
    }
  | { type: "END_TURN" }
  | { type: "NEXT_WAVE" }
  | { type: "RESET" }
  | { type: "CLEAR_ANIM" }
  | { type: "ADD_FLOAT"; ft: FloatingText }
  | { type: "REMOVE_FLOAT"; id: number };

// ─── Data ─────────────────────────────────────────────────────────────────────

const WAVES = [
  { name: "Doubt Demon", hp: 80, emoji: "👿" },
  { name: "Fear Fiend", hp: 120, emoji: "😈" },
  { name: "Distance Devil", hp: 160, emoji: "👹" },
  { name: "Heartbreak Horror", hp: 220, emoji: "💀" },
  { name: "The Dark Lord", hp: 300, emoji: "🦹" },
];

const ALL_CARDS: Card[] = [
  {
    id: "love-shield",
    name: "Love Shield",
    flavor: "Our love is our armor.",
    type: "defense",
    minDmg: 0,
    maxDmg: 0,
    effect: "shield",
    emoji: "🛡️",
  },
  {
    id: "heart-blast",
    name: "Heart Blast",
    flavor: "Sherry fires a heart straight at you!",
    type: "attack",
    minDmg: 25,
    maxDmg: 35,
    emoji: "💗",
  },
  {
    id: "sword-of-merin",
    name: "Sword of Merin",
    flavor: "Merin swings with all his might!",
    type: "attack",
    minDmg: 30,
    maxDmg: 45,
    effect: "crit20",
    emoji: "⚔️",
  },
  {
    id: "couples-combo",
    name: "Couple's Combo",
    flavor: "Together, nothing can stop them!",
    type: "attack",
    minDmg: 50,
    maxDmg: 70,
    emoji: "💑",
  },
  {
    id: "sweet-whisper",
    name: "Sweet Whisper",
    flavor: "A gentle word heals all wounds.",
    type: "heal",
    minDmg: 0,
    maxDmg: 0,
    effect: "heal20",
    emoji: "💚",
  },
  {
    id: "logic-strike",
    name: "Logic Strike",
    flavor: "Love backed by reason is unstoppable.",
    type: "attack",
    minDmg: 20,
    maxDmg: 30,
    effect: "pierce",
    emoji: "🧠",
  },
  {
    id: "hinge-luck",
    name: "Hinge Luck",
    flavor: "It all started with a swipe...",
    type: "special",
    minDmg: 5,
    maxDmg: 60,
    effect: "random",
    emoji: "🎲",
  },
  {
    id: "march-magic",
    name: "March Magic",
    flavor: "March 13th — the day love was declared!",
    type: "attack",
    minDmg: 35,
    maxDmg: 50,
    emoji: "🗓️",
  },
  {
    id: "birthday-surprise",
    name: "Birthday Surprise",
    flavor: "Happy birthday Sherry! The best date ever!",
    type: "special",
    minDmg: 40,
    maxDmg: 55,
    effect: "stun",
    emoji: "🎂",
  },
  {
    id: "unbreakable-bond",
    name: "Unbreakable Bond",
    flavor: "Nothing can break what they have.",
    type: "special",
    minDmg: 20,
    maxDmg: 20,
    effect: "healboth15",
    emoji: "💎",
  },
];

const ENEMY_MOVES = [
  { name: "Temptation", minDmg: 18, maxDmg: 25, wave: 1 },
  { name: "Dark Whisper", minDmg: 28, maxDmg: 38, wave: 1 },
  { name: "Infernal Blast", minDmg: 40, maxDmg: 55, wave: 3 },
  { name: "Soul Drain", minDmg: 20, maxDmg: 20, wave: 4, both: true },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const rng = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const dealHand = (): Card[] => {
  const shuffled = [...ALL_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5);
};

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

const cardBorder: Record<CardType, string> = {
  attack: "#FF2244",
  defense: "#2244FF",
  heal: "#00DD66",
  special: "#FFD700",
};

const cardGlow: Record<CardType, string> = {
  attack: "rgba(255,34,68,0.4)",
  defense: "rgba(34,68,255,0.4)",
  heal: "rgba(0,221,102,0.4)",
  special: "rgba(255,215,0,0.4)",
};

// ─── Reducer ──────────────────────────────────────────────────────────────────

const INIT_STATE: BattleState = {
  phase: "start",
  wave: 0,
  score: 0,
  sherryhp: 100,
  merinhp: 100,
  enemyhp: WAVES[0].hp,
  enemyMaxHp: WAVES[0].hp,
  enemyName: WAVES[0].name,
  shielded: false,
  stunned: false,
  combo: 0,
  log: ["The battle begins! Choose your card wisely."],
  hand: dealHand(),
  animatingCard: null,
  floatingTexts: [],
  enemyHit: false,
  playerHit: null,
  showStunned: false,
  showCritical: false,
};

function reducer(state: BattleState, action: Action): BattleState {
  switch (action.type) {
    case "START_GAME":
      return { ...INIT_STATE, phase: "playerTurn", hand: dealHand() };

    case "PLAY_CARD":
      return { ...state, phase: "animating", animatingCard: action.card.id };

    case "RESOLVE_PLAYER": {
      const { card, dmg, isCritical, stunned } = action;
      let newEnemyHp = state.enemyhp;
      let newSherryHp = state.sherryhp;
      let newMerinHp = state.merinhp;
      let newShielded = state.shielded;
      let newCombo = state.combo;
      const newLog = [...state.log];

      if (card.effect === "shield") {
        newShielded = true;
        newCombo = 0;
        newLog.push("🛡️ Love Shield activated! Next enemy hit reduced by 50%.");
      } else if (card.effect === "heal20") {
        const healTarget = state.sherryhp <= state.merinhp ? "Sherry" : "Merin";
        if (healTarget === "Sherry")
          newSherryHp = clamp(newSherryHp + 20, 0, 100);
        else newMerinHp = clamp(newMerinHp + 20, 0, 100);
        newCombo = 0;
        newLog.push(`💚 Sweet Whisper heals ${healTarget} for 20 HP!`);
      } else if (card.effect === "healboth15") {
        newSherryHp = clamp(newSherryHp + 15, 0, 100);
        newMerinHp = clamp(newMerinHp + 15, 0, 100);
        newEnemyHp -= dmg;
        newCombo++;
        newLog.push(
          `💎 Unbreakable Bond! Healed 15 each, dealt ${dmg} damage!`,
        );
      } else if (card.effect === "random") {
        newEnemyHp -= dmg;
        newCombo++;
        if (dmg >= 50) {
          newLog.push(`🎲 Hinge Luck! Lucky swipe — dealt ${dmg} damage!`);
        } else {
          newLog.push(`🎲 Hinge Luck! Unlucky... only ${dmg} damage.`);
        }
      } else {
        const comboDmg = Math.floor(dmg * (1 + newCombo * 0.05));
        newEnemyHp -= comboDmg;
        newCombo++;
        if (isCritical) {
          newLog.push(
            `💥 CRITICAL! ${card.name} deals ${comboDmg} damage! (${newCombo > 1 ? `Combo x${newCombo}!` : ""})`,
          );
        } else {
          newLog.push(
            `${card.emoji} ${card.name} deals ${comboDmg} damage!${newCombo > 1 ? ` Combo x${newCombo}!` : ""}`,
          );
        }
        if (stunned) newLog.push("⚡ Enemy is STUNNED! Skips next attack!");
      }

      newEnemyHp = Math.max(0, newEnemyHp);
      const newHand = dealHand();

      // Check victory
      if (newEnemyHp <= 0) {
        if (state.wave >= 4) {
          return {
            ...state,
            sherryhp: newSherryHp,
            merinhp: newMerinHp,
            enemyhp: 0,
            shielded: newShielded,
            stunned,
            combo: newCombo,
            log: [...newLog, "🎉 ALL DEVILS DEFEATED! LOVE WINS!"],
            hand: newHand,
            animatingCard: null,
            phase: "victory",
            score: state.score + 500,
            showCritical: isCritical,
          };
        }
        return {
          ...state,
          sherryhp: newSherryHp,
          merinhp: newMerinHp,
          enemyhp: 0,
          shielded: newShielded,
          stunned,
          combo: newCombo,
          log: [...newLog, `✅ ${state.enemyName} defeated!`],
          hand: newHand,
          animatingCard: null,
          phase: "waveComplete",
          score: state.score + 100 * (state.wave + 1),
          showCritical: isCritical,
        };
      }

      return {
        ...state,
        sherryhp: newSherryHp,
        merinhp: newMerinHp,
        enemyhp: newEnemyHp,
        shielded: newShielded,
        stunned,
        combo: newCombo,
        log: newLog.slice(-5),
        hand: newHand,
        animatingCard: null,
        phase: stunned ? "playerTurn" : "enemyTurn",
        showCritical: isCritical,
      };
    }

    case "ENEMY_ATTACK": {
      const { dmg, target, moveName, bothTargets } = action;
      let newSherryHp = state.sherryhp;
      let newMerinHp = state.merinhp;
      let actualDmg = dmg;

      if (state.shielded) {
        actualDmg = Math.floor(dmg / 2);
      }

      if (bothTargets) {
        newSherryHp = clamp(newSherryHp - actualDmg, 0, 100);
        newMerinHp = clamp(newMerinHp - actualDmg, 0, 100);
      } else {
        if (target === "sherry")
          newSherryHp = clamp(newSherryHp - actualDmg, 0, 100);
        else newMerinHp = clamp(newMerinHp - actualDmg, 0, 100);
      }

      const shieldMsg = state.shielded ? " (Shield blocked half!)" : "";
      const logMsg = bothTargets
        ? `💀 ${state.enemyName} uses ${moveName}! Both take ${actualDmg} dmg!${shieldMsg}`
        : `💀 ${state.enemyName} uses ${moveName}! ${target === "sherry" ? "Sherry" : "Merin"} takes ${actualDmg} dmg!${shieldMsg}`;

      const isGameOver = newSherryHp <= 0 && newMerinHp <= 0;

      return {
        ...state,
        sherryhp: newSherryHp,
        merinhp: newMerinHp,
        shielded: false,
        enemyHit: false,
        playerHit: bothTargets ? "sherry" : target,
        log: [...state.log, logMsg].slice(-5),
        phase: isGameOver ? "gameOver" : "playerTurn",
      };
    }

    case "NEXT_WAVE": {
      const nextWave = state.wave + 1;
      const devil = WAVES[nextWave];
      return {
        ...state,
        wave: nextWave,
        enemyhp: devil.hp,
        enemyMaxHp: devil.hp,
        enemyName: devil.name,
        sherryhp: clamp(state.sherryhp + 10, 0, 100),
        merinhp: clamp(state.merinhp + 10, 0, 100),
        shielded: false,
        stunned: false,
        combo: 0,
        log: [`⚔️ Wave ${nextWave + 1} — ${devil.name} appears!`],
        hand: dealHand(),
        phase: "playerTurn",
        enemyHit: false,
        playerHit: null,
        showStunned: false,
        showCritical: false,
      };
    }

    case "RESET":
      return { ...INIT_STATE, hand: dealHand() };

    case "CLEAR_ANIM":
      return {
        ...state,
        enemyHit: false,
        playerHit: null,
        showStunned: false,
        showCritical: false,
      };

    case "ADD_FLOAT":
      return { ...state, floatingTexts: [...state.floatingTexts, action.ft] };

    case "REMOVE_FLOAT":
      return {
        ...state,
        floatingTexts: state.floatingTexts.filter((f) => f.id !== action.id),
      };

    default:
      return state;
  }
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function LoveBattle() {
  const [state, dispatch] = useReducer(reducer, INIT_STATE);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const floatIdRef = useRef(0);

  const addTimeout = useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timeoutsRef.current.push(t);
    return t;
  }, []);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  const spawnFloat = useCallback(
    (text: string, color: string, target: FloatingText["target"]) => {
      const id = ++floatIdRef.current;
      dispatch({ type: "ADD_FLOAT", ft: { id, text, color, target } });
      addTimeout(() => dispatch({ type: "REMOVE_FLOAT", id }), 1200);
    },
    [addTimeout],
  );

  const playCard = useCallback(
    (card: Card) => {
      if (state.phase !== "playerTurn") return;
      dispatch({ type: "PLAY_CARD", card });

      addTimeout(() => {
        let dmg = 0;
        let heal = 0;
        let isCritical = false;
        let stun = false;

        if (card.effect === "crit20") {
          dmg = rng(card.minDmg, card.maxDmg);
          if (Math.random() < 0.2) {
            dmg *= 2;
            isCritical = true;
          }
        } else if (card.effect === "random") {
          dmg = Math.random() < 0.5 ? 60 : 5;
        } else if (card.effect === "stun") {
          dmg = rng(card.minDmg, card.maxDmg);
          stun = true;
        } else if (card.effect === "healboth15") {
          dmg = rng(card.minDmg, card.maxDmg);
          heal = 15;
        } else if (card.type !== "defense" && card.type !== "heal") {
          dmg = rng(card.minDmg, card.maxDmg);
        }

        // Combo multiplier for offensive cards
        if (card.type === "attack" || card.effect === "healboth15") {
          const comboDmg = Math.floor(dmg * (1 + state.combo * 0.05));
          if (comboDmg > 0)
            spawnFloat(
              `-${comboDmg}`,
              isCritical ? "#FFD700" : "#FF4466",
              "enemy",
            );
          if (isCritical) spawnFloat("CRITICAL! 💥", "#FFD700", "enemy");
        }

        if (card.effect === "heal20") {
          const t = state.sherryhp <= state.merinhp ? "sherry" : "merin";
          spawnFloat("+20", "#00DD66", t);
        }
        if (card.effect === "healboth15") {
          spawnFloat("+15", "#00DD66", "sherry");
          spawnFloat("+15", "#00DD66", "merin");
        }
        if (card.effect === "shield") {
          spawnFloat("SHIELD! 🛡️", "#4488FF", "sherry");
        }
        if (stun) spawnFloat("STUNNED! ⚡", "#FFDD00", "enemy");

        dispatch({
          type: "RESOLVE_PLAYER",
          card,
          dmg,
          heal,
          isCritical,
          stunned: stun,
          floatId: floatIdRef.current,
        });
      }, 600);
    },
    [
      state.phase,
      state.combo,
      state.sherryhp,
      state.merinhp,
      spawnFloat,
      addTimeout,
    ],
  );

  // Enemy attack phase
  useEffect(() => {
    if (state.phase !== "enemyTurn") return;

    const t = addTimeout(() => {
      const availableMoves = ENEMY_MOVES.filter(
        (m) => m.wave <= state.wave + 1,
      );
      const move =
        availableMoves[Math.floor(Math.random() * availableMoves.length)];
      const dmg = rng(move.minDmg, move.maxDmg);
      const target: "sherry" | "merin" =
        Math.random() < 0.5 ? "sherry" : "merin";
      const bothTargets = !!(move as typeof move & { both?: boolean }).both;

      // Floating damage
      if (bothTargets) {
        spawnFloat(
          `-${state.shielded ? Math.floor(dmg / 2) : dmg}`,
          "#FF2244",
          "sherry",
        );
        spawnFloat(
          `-${state.shielded ? Math.floor(dmg / 2) : dmg}`,
          "#FF2244",
          "merin",
        );
      } else {
        spawnFloat(
          `-${state.shielded ? Math.floor(dmg / 2) : dmg}`,
          "#FF2244",
          target,
        );
      }

      dispatch({
        type: "ENEMY_ATTACK",
        dmg,
        target,
        moveName: move.name,
        bothTargets,
        floatId: floatIdRef.current,
      });
    }, 800);

    return () => clearTimeout(t);
  }, [state.phase, state.wave, state.shielded, spawnFloat, addTimeout]);

  const hpPct = (hp: number) => `${clamp((hp / 100) * 100, 0, 100)}%`;
  const enemyHpPct = `${clamp((state.enemyhp / state.enemyMaxHp) * 100, 0, 100)}%`;
  const currentDevil = WAVES[state.wave];

  // ─── Render: Start Screen ─────────────────────────────────────────────────
  if (state.phase === "start") {
    return (
      <section
        id="battle"
        className="relative min-h-screen flex items-center justify-center px-4 py-16"
        style={{
          background: "linear-gradient(180deg, #0D0020 0%, #1A0040 100%)",
        }}
      >
        <div
          className="max-w-lg w-full text-center p-10 rounded-3xl"
          style={{
            background: "rgba(13,8,32,0.95)",
            border: "2px solid #CBB3FF",
            boxShadow:
              "0 0 40px rgba(203,179,255,0.3), inset 0 0 40px rgba(13,0,32,0.8)",
          }}
        >
          <div
            className="text-6xl mb-4"
            style={{ filter: "drop-shadow(0 0 12px #FF2244)" }}
          >
            ⚔️
          </div>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{
              fontFamily: "'Fredoka One', cursive",
              color: "#FF88CC",
              textShadow: "0 0 20px #FF44AA, 0 0 40px #FF2244",
            }}
          >
            Battle the Devils
          </h2>
          <p
            className="text-lg mb-3"
            style={{ color: "#CBB3FF", fontFamily: "monospace" }}
          >
            The devils threaten our love.
          </p>
          <p className="text-base mb-8" style={{ color: "#A080C0" }}>
            Choose your cards each turn to fight through 5 waves of darkness.
            Sherry and Merin fight together!
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8 text-sm">
            {[
              { icon: "⚔️", label: "Attack cards deal damage" },
              { icon: "🛡️", label: "Defense cards block hits" },
              { icon: "💚", label: "Heal cards restore HP" },
              { icon: "⭐", label: "Special cards do the unexpected" },
            ].map((h) => (
              <div
                key={h.label}
                className="flex items-center gap-2 p-2 rounded-lg text-left"
                style={{
                  background: "rgba(203,179,255,0.08)",
                  color: "#CBB3FF",
                }}
              >
                <span>{h.icon}</span>
                <span>{h.label}</span>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: "START_GAME" })}
            className="px-10 py-4 text-xl font-bold rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FF2244, #CC0033)",
              color: "white",
              border: "2px solid #FF4466",
              boxShadow: "0 0 20px rgba(255,34,68,0.5), 0 4px 0 #880022",
              fontFamily: "'Fredoka One', cursive",
            }}
            data-ocid="battle.primary_button"
          >
            ▶ BEGIN BATTLE
          </button>
        </div>
      </section>
    );
  }

  // ─── Render: Victory ──────────────────────────────────────────────────────
  if (state.phase === "victory") {
    return (
      <section
        id="battle"
        className="relative min-h-screen flex items-center justify-center px-4 py-16"
        style={{
          background: "linear-gradient(180deg, #0A001A 0%, #1A0010 100%)",
        }}
      >
        <div
          className="max-w-lg w-full text-center p-10 rounded-3xl"
          style={{
            background: "rgba(30,15,0,0.95)",
            border: "2px solid #FFD700",
            boxShadow:
              "0 0 60px rgba(255,215,0,0.4), inset 0 0 40px rgba(20,10,0,0.8)",
          }}
        >
          <div className="text-6xl mb-2">❤️</div>
          <h2
            className="victory-text text-5xl mb-4"
            style={{
              fontFamily: "'Fredoka One', cursive",
              color: "#FFD700",
            }}
          >
            LOVE WINS!
          </h2>
          <p
            className="text-xl mb-2"
            style={{ color: "#FFDD88", fontFamily: "monospace" }}
          >
            You defeated all 5 waves!
          </p>
          <p className="text-base mb-6" style={{ color: "#FFB040" }}>
            True love is unstoppable. Sherry &amp; Merin, forever! 💕
          </p>
          <div
            className="text-3xl font-bold mb-8"
            style={{
              color: "#FFD700",
              fontFamily: "'Fredoka One', cursive",
              textShadow: "0 0 15px #FFD700",
            }}
          >
            Final Score: {state.score.toLocaleString()}
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: "RESET" })}
            className="px-10 py-4 text-xl font-bold rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FFD700, #FF8800)",
              color: "#1A0000",
              border: "2px solid #FFD700",
              boxShadow: "0 0 20px rgba(255,215,0,0.5), 0 4px 0 #AA5500",
              fontFamily: "'Fredoka One', cursive",
            }}
            data-ocid="battle.secondary_button"
          >
            ▶ Play Again
          </button>
        </div>
      </section>
    );
  }

  // ─── Render: Game Over ────────────────────────────────────────────────────
  if (state.phase === "gameOver") {
    return (
      <section
        id="battle"
        className="relative min-h-screen flex items-center justify-center px-4 py-16"
        style={{
          background: "linear-gradient(180deg, #1A0000 0%, #0A0000 100%)",
          boxShadow: "inset 0 0 80px rgba(255,0,0,0.2)",
        }}
      >
        <div
          className="max-w-lg w-full text-center p-10 rounded-3xl"
          style={{
            background: "rgba(20,0,0,0.97)",
            border: "2px solid #FF2244",
            boxShadow: "0 0 60px rgba(255,34,68,0.4)",
          }}
        >
          <div className="text-6xl mb-2">💔</div>
          <h2
            className="text-5xl mb-4"
            style={{
              fontFamily: "'Fredoka One', cursive",
              color: "#FF4466",
              textShadow: "0 0 20px #FF2244",
            }}
          >
            Defeated...
          </h2>
          <p className="text-base mb-6" style={{ color: "#FF8888" }}>
            The devils overpowered them... but love never truly dies.
          </p>
          <div
            className="text-2xl font-bold mb-8"
            style={{ color: "#FF6666", fontFamily: "'Fredoka One', cursive" }}
          >
            Score: {state.score.toLocaleString()}
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: "RESET" })}
            className="px-10 py-4 text-xl font-bold rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FF2244, #CC0033)",
              color: "white",
              border: "2px solid #FF4466",
              boxShadow: "0 0 20px rgba(255,34,68,0.5), 0 4px 0 #880022",
              fontFamily: "'Fredoka One', cursive",
            }}
            data-ocid="battle.primary_button"
          >
            ▶ Try Again
          </button>
        </div>
      </section>
    );
  }

  // ─── Render: Wave Complete ────────────────────────────────────────────────
  if (state.phase === "waveComplete") {
    const nextDevil = WAVES[state.wave + 1];
    return (
      <section
        id="battle"
        className="relative min-h-screen flex items-center justify-center px-4 py-16"
        style={{
          background: "linear-gradient(180deg, #0D0020 0%, #001A10 100%)",
        }}
      >
        <div
          className="max-w-lg w-full text-center p-10 rounded-3xl"
          style={{
            background: "rgba(0,20,10,0.95)",
            border: "2px solid #00FF88",
            boxShadow: "0 0 50px rgba(0,255,136,0.3)",
          }}
        >
          <div className="text-5xl mb-2">{currentDevil.emoji}</div>
          <h2
            className="text-4xl mb-3"
            style={{
              fontFamily: "'Fredoka One', cursive",
              color: "#00FF88",
              textShadow: "0 0 20px #00FF88",
            }}
          >
            Wave {state.wave + 1} Complete! ⚔️
          </h2>
          <p
            className="text-lg mb-2"
            style={{ color: "#88FFCC", fontFamily: "monospace" }}
          >
            Score: {state.score.toLocaleString()}
          </p>
          <p className="text-sm mb-2" style={{ color: "#80D0A0" }}>
            +10 HP bonus for each player!
          </p>
          {nextDevil && (
            <div
              className="my-6 p-4 rounded-xl"
              style={{
                background: "rgba(255,34,68,0.1)",
                border: "1px solid #FF224440",
              }}
            >
              <p className="text-sm mb-1" style={{ color: "#FF8888" }}>
                Next Enemy:
              </p>
              <p
                className="text-2xl"
                style={{
                  fontFamily: "'Fredoka One', cursive",
                  color: "#FF4466",
                }}
              >
                {nextDevil.emoji} {nextDevil.name}
              </p>
              <p className="text-sm mt-1" style={{ color: "#FF8888" }}>
                {nextDevil.hp} HP
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => dispatch({ type: "NEXT_WAVE" })}
            className="px-10 py-4 text-xl font-bold rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #00FF88, #00CC66)",
              color: "#001A0A",
              border: "2px solid #00FF88",
              boxShadow: "0 0 20px rgba(0,255,136,0.4), 0 4px 0 #006633",
              fontFamily: "'Fredoka One', cursive",
            }}
            data-ocid="battle.primary_button"
          >
            Continue →
          </button>
        </div>
      </section>
    );
  }

  // ─── Render: Main Battle ───────────────────────────────────────────────────
  const isAnimating =
    state.phase === "animating" || state.phase === "enemyTurn";

  return (
    <section
      id="battle"
      className="relative min-h-screen flex flex-col px-4 py-8"
      style={{
        background:
          "linear-gradient(180deg, #0D0020 0%, #1A0040 50%, #0D0020 100%)",
      }}
    >
      {/* Header */}
      <div className="max-w-3xl mx-auto w-full mb-4">
        <div className="flex items-center justify-between">
          <div
            style={{
              fontFamily: "'Fredoka One', cursive",
              color: "#CBB3FF",
              fontSize: 22,
            }}
          >
            ⚔️ Battle the Devils
          </div>
          <div className="flex items-center gap-4">
            <div
              className="text-sm"
              style={{ color: "#FFD700", fontFamily: "monospace" }}
            >
              Score: {state.score.toLocaleString()}
            </div>
            <div
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{
                background: "rgba(255,34,68,0.15)",
                color: "#FF6688",
                border: "1px solid #FF224440",
                fontFamily: "monospace",
              }}
            >
              WAVE {state.wave + 1}/5
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto w-full flex flex-col gap-4 flex-1">
        {/* ── Enemy Panel ── */}
        <div
          className="relative rounded-2xl p-5"
          style={{
            background: "linear-gradient(135deg, #1A0005 0%, #2D0010 100%)",
            border: "2px solid #FF224440",
            boxShadow: "0 0 20px rgba(255,34,68,0.15)",
          }}
        >
          {/* Floating texts over enemy */}
          {state.floatingTexts
            .filter((f) => f.target === "enemy")
            .map((f) => (
              <div
                key={f.id}
                className="float-damage absolute pointer-events-none font-bold text-xl z-20"
                style={{
                  color: f.color,
                  textShadow: `0 0 10px ${f.color}`,
                  top: "10px",
                  right: "20px",
                  fontFamily: "monospace",
                }}
              >
                {f.text}
              </div>
            ))}

          <div className="flex items-center gap-4 mb-3">
            <div
              className="text-5xl"
              style={{ filter: "drop-shadow(0 0 12px #FF2244)" }}
            >
              {currentDevil.emoji}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xl"
                  style={{
                    fontFamily: "'Fredoka One', cursive",
                    color: "#FF6688",
                  }}
                >
                  {state.enemyName}
                </span>
                {state.stunned && (
                  <span
                    className="px-2 py-0.5 rounded text-xs font-bold"
                    style={{
                      background: "#FFDD0020",
                      color: "#FFDD00",
                      border: "1px solid #FFDD00",
                      fontFamily: "monospace",
                    }}
                  >
                    ⚡ STUNNED
                  </span>
                )}
              </div>
              {/* Enemy HP Bar */}
              <div className="relative">
                <div
                  className="w-full rounded-full h-5 overflow-hidden"
                  style={{
                    background: "rgba(255,34,68,0.15)",
                    border: "1px solid #FF224440",
                  }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: enemyHpPct,
                      background: "linear-gradient(90deg, #FF0022, #FF4466)",
                      boxShadow: "0 0 10px #FF2244, 0 0 20px #FF224460",
                    }}
                  />
                </div>
                <div
                  className="absolute inset-0 flex items-center justify-center text-xs font-bold"
                  style={{
                    color: "white",
                    fontFamily: "monospace",
                    textShadow: "0 0 4px #000",
                  }}
                >
                  {Math.max(0, state.enemyhp)} / {state.enemyMaxHp}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Battle Log ── */}
        <div
          className="rounded-xl p-4"
          style={{
            background: "rgba(5,0,15,0.85)",
            border: "1px solid rgba(203,179,255,0.2)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            className="text-xs mb-2"
            style={{ color: "#6040A0", fontFamily: "monospace" }}
          >
            — BATTLE LOG —
          </div>
          <div className="flex flex-col gap-1" style={{ minHeight: 64 }}>
            {state.log.slice(-3).map((line, i) => (
              <div
                key={`${i}-${line.slice(0, 10)}`}
                className="text-sm"
                style={{
                  fontFamily: "monospace",
                  color:
                    i === state.log.slice(-3).length - 1
                      ? "#00FFCC"
                      : "#A080C0",
                  opacity: 0.5 + i * 0.25,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* ── Player Section ── */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: "linear-gradient(135deg, #0A001A 0%, #150030 100%)",
            border: "2px solid rgba(203,179,255,0.2)",
            boxShadow: "0 0 20px rgba(203,179,255,0.1)",
          }}
        >
          <div className="grid grid-cols-2 gap-4">
            {/* Sherry */}
            <div className="relative">
              {state.floatingTexts
                .filter((f) => f.target === "sherry")
                .map((f) => (
                  <div
                    key={f.id}
                    className="float-damage absolute pointer-events-none font-bold text-lg z-20"
                    style={{
                      color: f.color,
                      textShadow: `0 0 8px ${f.color}`,
                      top: "-8px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      fontFamily: "monospace",
                    }}
                  >
                    {f.text}
                  </div>
                ))}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">👩</span>
                <span
                  className="font-bold"
                  style={{
                    fontFamily: "'Fredoka One', cursive",
                    color: "#FF88CC",
                  }}
                >
                  Sherry
                </span>
                {state.shielded && (
                  <span className="text-sm" title="Love Shield active">
                    🛡️
                  </span>
                )}
              </div>
              <div
                className="w-full rounded-full h-4 overflow-hidden relative"
                style={{
                  background: "rgba(255,136,204,0.15)",
                  border: "1px solid rgba(255,136,204,0.3)",
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: hpPct(state.sherryhp),
                    background: "linear-gradient(90deg, #FF44AA, #FF88CC)",
                    boxShadow: "0 0 8px #FF44AA",
                  }}
                />
              </div>
              <div
                className="text-xs mt-1 text-center"
                style={{ color: "#FF88CC", fontFamily: "monospace" }}
              >
                {Math.max(0, state.sherryhp)}/100
              </div>
            </div>

            {/* Merin */}
            <div className="relative">
              {state.floatingTexts
                .filter((f) => f.target === "merin")
                .map((f) => (
                  <div
                    key={f.id}
                    className="float-damage absolute pointer-events-none font-bold text-lg z-20"
                    style={{
                      color: f.color,
                      textShadow: `0 0 8px ${f.color}`,
                      top: "-8px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      fontFamily: "monospace",
                    }}
                  >
                    {f.text}
                  </div>
                ))}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">👨</span>
                <span
                  className="font-bold"
                  style={{
                    fontFamily: "'Fredoka One', cursive",
                    color: "#88CCFF",
                  }}
                >
                  Merin
                </span>
              </div>
              <div
                className="w-full rounded-full h-4 overflow-hidden relative"
                style={{
                  background: "rgba(136,204,255,0.15)",
                  border: "1px solid rgba(136,204,255,0.3)",
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: hpPct(state.merinhp),
                    background: "linear-gradient(90deg, #4488FF, #88CCFF)",
                    boxShadow: "0 0 8px #4488FF",
                  }}
                />
              </div>
              <div
                className="text-xs mt-1 text-center"
                style={{ color: "#88CCFF", fontFamily: "monospace" }}
              >
                {Math.max(0, state.merinhp)}/100
              </div>
            </div>
          </div>

          {/* Status badges */}
          <div className="flex gap-2 mt-3 flex-wrap">
            {state.combo > 1 && (
              <span
                className="px-2 py-0.5 rounded text-xs font-bold"
                style={{
                  background: "rgba(255,215,0,0.15)",
                  color: "#FFD700",
                  border: "1px solid #FFD70040",
                  fontFamily: "monospace",
                }}
              >
                🔥 COMBO x{state.combo} (+{(state.combo * 5).toFixed(0)}% dmg)
              </span>
            )}
            {state.shielded && (
              <span
                className="px-2 py-0.5 rounded text-xs font-bold"
                style={{
                  background: "rgba(68,136,255,0.15)",
                  color: "#4488FF",
                  border: "1px solid #4488FF40",
                  fontFamily: "monospace",
                }}
              >
                🛡️ SHIELDED (50% block)
              </span>
            )}
          </div>
        </div>

        {/* ── Card Hand ── */}
        <div>
          <div
            className="text-xs mb-3 text-center"
            style={{
              color: isAnimating ? "#6040A0" : "#A080C0",
              fontFamily: "monospace",
            }}
          >
            {isAnimating ? "— RESOLVING... —" : "— CHOOSE YOUR CARD —"}
          </div>
          <div className="grid grid-cols-5 gap-2" data-ocid="battle.card.panel">
            {state.hand.map((card) => {
              const isPlaying = state.animatingCard === card.id;
              const border = cardBorder[card.type];
              const glow = cardGlow[card.type];
              return (
                <button
                  key={card.id}
                  type="button"
                  disabled={isAnimating}
                  onClick={() => playCard(card)}
                  className={`relative flex flex-col items-center p-2 rounded-xl text-center transition-all duration-200 ${
                    isAnimating
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:-translate-y-2 hover:scale-105 cursor-pointer"
                  } ${isPlaying ? "card-playing" : ""}`}
                  style={{
                    background: "#0D0820",
                    border: `2px solid ${border}`,
                    boxShadow: isPlaying
                      ? `0 0 25px ${border}, 0 0 50px ${glow}`
                      : `0 0 8px ${glow}`,
                    minHeight: 120,
                    outline: "none",
                  }}
                  data-ocid={"battle.card.button"}
                >
                  <div
                    className="text-2xl mb-1"
                    style={{ filter: `drop-shadow(0 0 6px ${border})` }}
                  >
                    {card.emoji}
                  </div>
                  <div
                    className="text-xs font-bold leading-tight mb-1"
                    style={{
                      fontFamily: "'Fredoka One', cursive",
                      color: border,
                      textShadow: `0 0 6px ${border}`,
                      fontSize: 11,
                    }}
                  >
                    {card.name}
                  </div>
                  <div
                    className="text-xs leading-tight"
                    style={{
                      color: "#7060A0",
                      fontFamily: "monospace",
                      fontSize: 9,
                    }}
                  >
                    {card.type === "attack" ||
                    (card.type === "special" && card.minDmg > 0)
                      ? card.effect === "random"
                        ? "5 or 60 dmg"
                        : `${card.minDmg}-${card.maxDmg} dmg`
                      : card.type === "defense"
                        ? "Block 50%"
                        : card.effect === "healboth15"
                          ? "+15 hp each"
                          : "+20 hp"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Phase indicator */}
        {state.phase === "playerTurn" && (
          <div
            className="text-center text-xs py-2"
            style={{
              color: "#00FFCC",
              fontFamily: "monospace",
              textShadow: "0 0 8px #00FFCC",
            }}
          >
            YOUR TURN — PICK A CARD
          </div>
        )}
        {state.phase === "enemyTurn" && (
          <div
            className="text-center text-xs py-2"
            style={{
              color: "#FF4466",
              fontFamily: "monospace",
              textShadow: "0 0 8px #FF4466",
            }}
          >
            ENEMY ATTACKING...
          </div>
        )}
        {state.phase === "animating" && (
          <div
            className="text-center text-xs py-2"
            style={{
              color: "#FFD700",
              fontFamily: "monospace",
              textShadow: "0 0 8px #FFD700",
            }}
          >
            ATTACKING...
          </div>
        )}
      </div>
    </section>
  );
}
