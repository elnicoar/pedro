export const APP_VERSION = '0.0.18';

export const SUITS = ['♥', '♦', '♣', '♠'];
export const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
export const RED_SUITS = ['♥', '♦'];
export const POSITIONS = [['A1', 'B1'], ['A2', 'B2']];

export function isRedCard(card) {
  return Boolean(card) && RED_SUITS.includes(card.slice(-1));
}

export function getRank(card) {
  return card ? card.slice(0, -1) : '';
}

export function getRankValue(rank) {
  if (rank === 'A') return 1;
  if (rank === 'J') return 11;
  if (rank === 'Q') return 12;
  if (rank === 'K') return 13;
  return parseInt(rank, 10);
}

export function getCardValue(card) {
  const rank = getRank(card);
  const suit = card.slice(-1);
  if (rank === 'Q' && suit === '♠') return 0;
  return getRankValue(rank);
}

export function cardsMatchRank(cardA, cardB) {
  if (!cardA || !cardB) return false;
  return getRankValue(getRank(cardA)) === getRankValue(getRank(cardB));
}

export function createDeck(playerCount = 2) {
  const deckCount = playerCount >= 5 ? 2 : 1;
  const cards = [];
  for (let d = 0; d < deckCount; d += 1) {
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        cards.push(`${rank}${suit}`);
      }
    }
  }
  return shuffle(cards);
}

export function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function refillDeckFromDiscard(deck, discard) {
  if (discard.length <= 1) {
    return { deck: [...deck], discard: [...discard] };
  }
  const nextDiscard = [...discard];
  const top = nextDiscard.pop();
  const nextDeck = shuffle(nextDiscard);
  return { deck: nextDeck, discard: [top] };
}

export function calculateHandScore(hand) {
  return hand.reduce((sum, item) => (item && item.card ? sum + getCardValue(item.card) : sum), 0);
}

export function scoreHandEnd(players, cantorIdx) {
  const rawScores = players.map((p) => calculateHandScore(p.hand));
  const adjusted = [...rawScores];
  const otherScores = rawScores.filter((_, i) => i !== cantorIdx);
  const minOther = otherScores.length ? Math.min(...otherScores) : Infinity;
  const cantorRaw = rawScores[cantorIdx];
  const remainingCards = players[cantorIdx].hand.filter((item) => item && item.card).length;

  let detail = `${cantorRaw}`;
  if (remainingCards === 0) {
    adjusted[cantorIdx] = -30;
    detail += ' → -30';
  } else if (cantorRaw < minOther) {
    adjusted[cantorIdx] = -10;
    detail += ' → -10';
  } else {
    adjusted[cantorIdx] = cantorRaw + 30;
    detail += ` +30 = ${adjusted[cantorIdx]}`;
  }

  const details = players.map((_, i) => (i === cantorIdx ? detail : `${rawScores[i]}`));
  return { raw: rawScores, adjusted, cantor: cantorIdx, details };
}

export function applyPenaltyCard(players, playerIdx, card) {
  const target = players[playerIdx];
  if (!target || !card) return false;
  const emptyIdx = target.hand.findIndex((item) => !item || !item.card);
  const slotIdx = emptyIdx !== -1 ? emptyIdx : target.hand.length;
  target.hand[slotIdx] = { card, viewed: false, known: null };
  for (let i = 0; i < players.length; i += 1) {
    if (!Array.isArray(players[i].memory[playerIdx])) {
      players[i].memory[playerIdx] = [];
    }
    players[i].memory[playerIdx][slotIdx] = null;
  }
  return true;
}

export function swapCardsBlind(players, actorIdx, ownIdx, targetIdx, targetCardIdx) {
  const actor = players[actorIdx];
  const target = players[targetIdx];
  if (!actor || !target) return null;
  const ownCardObj = actor.hand[ownIdx];
  const targetCardObj = target.hand[targetCardIdx];
  if (!ownCardObj || !targetCardObj) return null;

  const ownCard = ownCardObj.card;
  const targetCard = targetCardObj.card;

  ownCardObj.card = targetCard;
  targetCardObj.card = ownCard;

  actor.memory[actorIdx][ownIdx] = null;
  actor.memory[targetIdx][targetCardIdx] = null;
  target.memory[targetIdx][targetCardIdx] = null;
  target.memory[actorIdx][ownIdx] = null;

  for (let i = 0; i < players.length; i += 1) {
    if (i !== actorIdx) players[i].memory[actorIdx][ownIdx] = null;
    if (i !== targetIdx) players[i].memory[targetIdx][targetCardIdx] = null;
  }

  return { ownCard, targetCard };
}
