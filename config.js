// DexFeeCheck — single place to change the referral link and code.
// Replace both values below; every CTA button and the copyable code field update automatically.
const AXIOM_REFERRAL_URL = "https://axiom.trade/";
const AXIOM_REFERRAL_CODE = "PENDING_CODE";

// Official Axiom figures (see sources in index.html).
const AXIOM_BASE_FEE_PCT = 1;        // Standard fee, docs: "Axiom's Fee: $10,000 x 1% = $100"
const AXIOM_REFERRAL_DISCOUNT_PCT = 10; // "users who sign up using a referral link receive a 10% discount on trading fees"

// Optional Quadratic Funding (Gitcoin / Giveth / Sui QF) round integration.
// Leave empty ("") to keep the QF amplification banner hidden.
const QF_ROUND_URL = "";
const QF_ROUND_LABEL = "";

// 10-chain voluntary open-source maintenance addresses (Save-to-Tip).
const SUPPORT_CHAINS = [
  { id: "sui", label: "SUI", address: "0x711ec17bc04d82d6b9da72922647c71772973de42a84c9c89ebf6f08fa582557" },
  { id: "evm", label: "ETH / EVM (Base, Arb, OP, BNB)", address: "0xa22BbF67c85264e2606E133315858f9567DEfF8D" },
  { id: "sol", label: "SOL", address: "27f9r4obVczWnFMiUxq34jMN5eve5CuNTWYhY7EyCQsR" },
  { id: "ton", label: "TON", address: "UQBimKw2uQPOZYXFYHNL6pcT3NwtUiBKrsQCPayIhPoArNlV" },
  { id: "btc", label: "BTC", address: "bc1qundf3kjswctgmhz9k2tdggmu4xgx60hsjrxap4" },
  { id: "tron", label: "USDT (TRC-20)", address: "TQTtLjSknfuu9Esd2bzYTgXMkNJH8FKWdg" },
  { id: "apt", label: "APT", address: "0x8153e3b24171a17a8dce96b11e11d95328cc4ec193595b3865f31cc91b93422c" },
  { id: "atom", label: "ATOM", address: "cosmos156ga4ygep3tsle8kd3rezk7r8r0uzpma3tpt3u" },
  { id: "near", label: "NEAR", address: "099388ec47e5c114dc1d8203e7edf5de59db2d2aa3a3ad6514bac06574e33b7e" },
  { id: "ltc", label: "LTC", address: "ltc1q36gg8k4t2arwpz307p4pkqhkdnudgfw6hlkfru" }
];
