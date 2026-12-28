# CyberEST : Modèle Pédagogique / Learning Engine Model

No neural network is used. CyberEST combines three transparent, inspectable, client-side educational algorithms persisted locally via `localStorage` / `IndexedDB`.

## 1. Spaced Repetition — `ts-fsrs`
Every question/concept card holds an FSRS memory state (`due`, `stability`, `difficulty`, `elapsed_days`, `scheduled_days`, `reps`, `lapses`, `state`).

After the player answers **before seeing the explanation**, the answer outcome + self-reported **confidence** (`1 = Guessed`, `2 = Unsure`, `3 = Confident`) maps to an FSRS `Rating`:
- Wrong answer → `Rating.Again` (short re-queue interval, boosts review urgency)
- Correct + Guessed / Low confidence → `Rating.Hard`
- Correct + Unsure / Medium confidence → `Rating.Good`
- Correct + Confident / High confidence → `Rating.Easy`

Cards with `due <= now` populate the **Review Due** queue and are prioritized in mixed review sessions.

## 2. Bayesian Knowledge Tracing (BKT) per Concept
Each of the 8 core cybersecurity domains maintains a latent mastery probability $P(L_t) \in [0, 1]$ with interpretable parameters:
- Prior knowledge: $P(L_0) = 0.25$
- Transition (learning rate per attempt): $P(T) = 0.18$
- Guess probability: $P(G) = 0.20$ (reduced when player indicates high confidence)
- Slip probability: $P(S) = 0.10$

When the player responds with correctness $o_t \in \{0, 1\}$:
- If $o_t = 1$ (correct):
  $$P(L_t \mid o_t = 1) = \frac{P(L_t)(1 - P(S))}{P(L_t)(1 - P(S)) + (1 - P(L_t))P(G)}$$
- If $o_t = 0$ (incorrect):
  $$P(L_t \mid o_t = 0) = \frac{P(L_t)P(S)}{P(L_t)P(S) + (1 - P(L_t))(1 - P(G))}$$

Posterior update after learning opportunity:
$$P(L_{t+1}) = P(L_t \mid o_t) + (1 - P(L_t \mid o_t)) \cdot P(T)$$

A concept is considered **Mastered** when $P(L) \ge 0.85$ and **Confused / At Risk** when the player has ≥ 2 attempts and either $P(L) < 0.50$ or high-confidence errors occur.

## 3. Elo-Style Adaptive Difficulty Matching
The player carries a scalar skill rating $R_p$ (initial `1000`). Each question carries a difficulty rating $R_q$ (`850` Easy, `1000` Medium, `1200` Hard).

Expected probability of success:
$$E = \frac{1}{1 + 10^{(R_q - R_p) / 400}}$$

After outcome $S \in \{0, 1\}$ with $K = 28$:
$$R_p' = R_p + K \cdot (S - E)$$

In adaptive review and exam modes, CyberEST favors questions whose $R_q$ sits near $R_p$ while mixing overdue FSRS cards.

## 4. Measured Dashboard Metrics
The Dashboard renders **only real measured session data**:
- Total active play/study time (seconds tracked in-session)
- Overall accuracy (`correct / total`)
- Current & best streak (consecutive correct answers)
- Per-island BKT mastery Radar SVG chart
- High-confidence error alerts ("blind spots")
- Recommended next mission (lowest mastery unlocked island or overdue FSRS queue)
