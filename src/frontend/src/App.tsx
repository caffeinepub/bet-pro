import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import {
  ChevronRight,
  CircleDollarSign,
  Loader2,
  LogOut,
  TrendingUp,
  Trophy,
  Wallet,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ── Types ──────────────────────────────────────────────────────────────────
interface Match {
  id: number;
  team1: string;
  team2: string;
  competition: string;
  sport: "cricket" | "football" | "casino";
  odds1: number;
  odds2: number;
  live: boolean;
  score?: string;
}

interface BetSlip {
  matchId: number;
  teamChoice: "team1" | "team2";
  teamName: string;
  odds: number;
  amount: string;
}

type NavItem = "all" | "cricket" | "football" | "casino";

// ── Static match data ──────────────────────────────────────────────────────
const MATCHES: Match[] = [
  {
    id: 1,
    team1: "India",
    team2: "Pakistan",
    competition: "Asia Cup 2026",
    sport: "cricket",
    odds1: 1.8,
    odds2: 2.15,
    live: true,
    score: "IND 187/4 (32.2 ov)",
  },
  {
    id: 2,
    team1: "Australia",
    team2: "England",
    competition: "The Ashes",
    sport: "cricket",
    odds1: 1.65,
    odds2: 2.4,
    live: true,
    score: "AUS 245/8 (48 ov)",
  },
  {
    id: 3,
    team1: "Sri Lanka",
    team2: "New Zealand",
    competition: "ICC World Cup",
    sport: "cricket",
    odds1: 2.3,
    odds2: 1.7,
    live: false,
  },
  {
    id: 4,
    team1: "Real Madrid",
    team2: "Barcelona",
    competition: "La Liga",
    sport: "football",
    odds1: 2.1,
    odds2: 1.9,
    live: true,
    score: "2 - 1 (67')",
  },
  {
    id: 5,
    team1: "Manchester City",
    team2: "Liverpool",
    competition: "Premier League",
    sport: "football",
    odds1: 1.75,
    odds2: 2.2,
    live: true,
    score: "0 - 0 (23')",
  },
  {
    id: 6,
    team1: "Bayern Munich",
    team2: "PSG",
    competition: "UEFA Champions League",
    sport: "football",
    odds1: 1.55,
    odds2: 2.6,
    live: false,
  },
  {
    id: 7,
    team1: "Blackjack Pro",
    team2: "High Roller Table",
    competition: "Casino Live",
    sport: "casino",
    odds1: 1.95,
    odds2: 1.95,
    live: true,
  },
  {
    id: 8,
    team1: "Roulette Classic",
    team2: "Lightning Roulette",
    competition: "Live Casino",
    sport: "casino",
    odds1: 2.0,
    odds2: 2.0,
    live: true,
  },
];

const NAV_ITEMS: { key: NavItem; label: string; emoji: string }[] = [
  { key: "all", label: "All Sports", emoji: "🏆" },
  { key: "cricket", label: "Cricket", emoji: "🏏" },
  { key: "football", label: "Football", emoji: "⚽" },
  { key: "casino", label: "Casino", emoji: "🎰" },
];

// ── Login Modal ────────────────────────────────────────────────────────────
function LoginModal({
  onLogin,
}: {
  onLogin: (username: string, wallet: number) => void;
}) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (username.length < 4) {
      setError("Username must be at least 4 characters.");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    setLoading(true);
    // Simulate async call
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    const wallet = mode === "register" ? 5000 : 5000;
    toast.success(
      mode === "login"
        ? `Welcome back, ${username}! 🎉`
        : `Account created! Welcome, ${username}! 🎉`,
    );
    onLogin(username, wallet);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.85)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="w-[360px] rounded-xl bg-card border border-border p-8 shadow-2xl"
        data-ocid="auth.modal"
      >
        {/* Brand */}
        <div className="mb-6 text-center">
          <span className="font-display text-2xl font-bold text-green">
            BET-PRO
          </span>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "login" ? "Sign in to place bets" : "Create your account"}
          </p>
        </div>

        {/* Tab toggle */}
        <div className="mb-6 flex rounded-lg bg-secondary p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`flex-1 rounded-md py-1.5 text-sm font-semibold transition-all ${
              mode === "login"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="auth.login.tab"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`flex-1 rounded-md py-1.5 text-sm font-semibold transition-all ${
              mode === "register"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="auth.register.tab"
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              placeholder="Username (min 4 chars)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-green"
              data-ocid="auth.username.input"
            />
          </div>
          <div>
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-green"
              data-ocid="auth.password.input"
            />
          </div>

          {error && (
            <p
              className="text-sm text-destructive"
              data-ocid="auth.error_state"
            >
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-green text-primary-foreground hover:bg-green/90 font-bold"
            data-ocid="auth.submit_button"
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Login to Play"
                : "Create Account"}
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
            className="text-green hover:underline"
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </motion.div>
    </motion.div>
  );
}

// ── Bet Slip (inline) ──────────────────────────────────────────────────────
function BetSlipPanel({
  slip,
  walletBalance,
  onConfirm,
  onClose,
  onAmountChange,
}: {
  slip: BetSlip;
  walletBalance: number;
  onConfirm: (amount: number) => Promise<void>;
  onClose: () => void;
  onAmountChange: (val: string) => void;
}) {
  const [loading, setLoading] = useState(false);
  const amount = Number.parseFloat(slip.amount) || 0;
  const potential = amount > 0 ? (amount * slip.odds).toFixed(2) : "0.00";

  const handleConfirm = async () => {
    if (amount <= 0) {
      toast.error("Please enter a valid bet amount.");
      return;
    }
    if (amount > walletBalance) {
      toast.error("Insufficient wallet balance.");
      return;
    }
    setLoading(true);
    await onConfirm(amount);
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2 }}
      className="mt-3 overflow-hidden rounded-lg border border-green/30 bg-muted/50 p-4"
      data-ocid="bet.panel"
    >
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Betting on</p>
          <p className="font-semibold text-green">{slip.teamName}</p>
          <p className="text-xs text-muted-foreground">
            Odds: {slip.odds.toFixed(2)}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="flex gap-2">
        <Input
          type="number"
          placeholder="Amount (₹)"
          value={slip.amount}
          onChange={(e) => onAmountChange(e.target.value)}
          className="bg-input border-border text-foreground"
          data-ocid="bet.amount.input"
        />
        <Button
          onClick={handleConfirm}
          disabled={loading}
          className="bg-green text-primary-foreground hover:bg-green/90 font-bold"
          data-ocid="bet.confirm_button"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Place Bet"}
        </Button>
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>Wallet: ₹{walletBalance.toLocaleString()}</span>
        <span className="text-green">Potential: ₹{potential}</span>
      </div>
    </motion.div>
  );
}

// ── Match Card ─────────────────────────────────────────────────────────────
function MatchCard({
  match,
  index,
  isLoggedIn,
  walletBalance,
  onBetPlaced,
}: {
  match: Match;
  index: number;
  isLoggedIn: boolean;
  walletBalance: number;
  onBetPlaced: (newBalance: number) => void;
}) {
  const [activeSlip, setActiveSlip] = useState<BetSlip | null>(null);
  const [localAmount, setLocalAmount] = useState("");

  const openBet = (teamChoice: "team1" | "team2") => {
    if (!isLoggedIn) return;
    const teamName = teamChoice === "team1" ? match.team1 : match.team2;
    const odds = teamChoice === "team1" ? match.odds1 : match.odds2;
    setLocalAmount("");
    setActiveSlip({
      matchId: match.id,
      teamChoice,
      teamName,
      odds,
      amount: "",
    });
  };

  const handleConfirm = async (amount: number) => {
    await new Promise((r) => setTimeout(r, 600));
    const newBalance = walletBalance - amount;
    onBetPlaced(newBalance);
    toast.success(
      `Bet placed! ₹${amount} on ${activeSlip?.teamName}. Potential win: ₹${(
        amount * (activeSlip?.odds ?? 1)
      ).toFixed(2)}`,
    );
    setActiveSlip(null);
  };

  const sportColors: Record<string, string> = {
    cricket: "text-yellow-400",
    football: "text-blue-400",
    casino: "text-purple-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-lg hover:border-green/20"
      data-ocid={`match.item.${index + 1}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="mb-1 flex items-center gap-2">
            {match.live && (
              <span className="flex items-center gap-1 text-xs font-semibold text-red-400">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
                LIVE
              </span>
            )}
            <span className={`text-xs font-medium ${sportColors[match.sport]}`}>
              {match.sport.toUpperCase()}
            </span>
          </div>
          <p className="font-display font-bold text-foreground truncate">
            {match.team1}{" "}
            <span className="text-muted-foreground font-normal">vs</span>{" "}
            {match.team2}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {match.competition}
          </p>
          {match.score && (
            <p className="mt-1 text-xs font-medium text-green">{match.score}</p>
          )}
        </div>

        <div className="ml-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => openBet("team1")}
            className="rounded-md bg-odds-bg px-4 py-2 text-right text-xs font-bold text-green transition-colors hover:bg-green hover:text-primary-foreground disabled:opacity-40"
            disabled={!isLoggedIn}
            data-ocid={`match.item.${index + 1}.button`}
          >
            <span className="block text-foreground/70 text-[10px] font-normal mb-0.5">
              {match.team1}
            </span>
            {match.odds1.toFixed(2)}
          </button>
          <button
            type="button"
            onClick={() => openBet("team2")}
            className="rounded-md bg-odds-bg px-4 py-2 text-right text-xs font-bold text-green transition-colors hover:bg-green hover:text-primary-foreground disabled:opacity-40"
            disabled={!isLoggedIn}
          >
            <span className="block text-foreground/70 text-[10px] font-normal mb-0.5">
              {match.team2}
            </span>
            {match.odds2.toFixed(2)}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {activeSlip && (
          <BetSlipPanel
            slip={{ ...activeSlip, amount: localAmount }}
            walletBalance={walletBalance}
            onConfirm={handleConfirm}
            onClose={() => setActiveSlip(null)}
            onAmountChange={setLocalAmount}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState<{ username: string; wallet: number } | null>(
    null,
  );
  const [activeNav, setActiveNav] = useState<NavItem>("all");

  const handleLogin = (username: string, wallet: number) => {
    setUser({ username, wallet });
  };

  const handleLogout = () => {
    setUser(null);
    toast.success("Logged out successfully.");
  };

  const handleBetPlaced = (newBalance: number) => {
    if (user)
      setUser((prev) => (prev ? { ...prev, wallet: newBalance } : prev));
  };

  const filteredMatches =
    activeNav === "all"
      ? MATCHES
      : MATCHES.filter((m) => m.sport === activeNav);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Toaster richColors position="top-right" />

      {/* Login Modal */}
      <AnimatePresence>
        {!user && <LoginModal onLogin={handleLogin} />}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className="flex w-[220px] shrink-0 flex-col border-r border-border bg-sidebar">
        <div className="p-5 pb-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-green" />
            <span className="font-display text-xl font-bold text-green">
              BET-PRO
            </span>
          </div>
          <p className="mt-0.5 text-[10px] text-muted-foreground tracking-widest uppercase">
            Live Sports Betting
          </p>
        </div>

        <div className="mx-3 mb-4 h-px bg-border" />

        <nav className="flex-1 space-y-1 px-3">
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              key={item.key}
              onClick={() => setActiveNav(item.key)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                activeNav === item.key
                  ? "bg-green/15 text-green"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              data-ocid={`nav.${item.key}.tab`}
            >
              <span className="text-base">{item.emoji}</span>
              {item.label}
              {activeNav === item.key && (
                <ChevronRight className="ml-auto h-3.5 w-3.5" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4">
          <div className="rounded-lg bg-green/10 border border-green/20 p-3">
            <div className="flex items-center gap-2 text-green">
              <TrendingUp className="h-4 w-4" />
              <span className="text-xs font-semibold">Today's Tip</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              India favored with 1.80 odds in Asia Cup.
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main
        className="flex flex-1 flex-col overflow-hidden"
        style={!user ? { filter: "blur(5px)", pointerEvents: "none" } : {}}
      >
        {/* Header */}
        <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Live Sports
            </h1>
            <p className="text-xs text-muted-foreground">
              {filteredMatches.filter((m) => m.live).length} matches live now
            </p>
          </div>

          {user ? (
            <div
              className="flex items-center gap-4"
              data-ocid="header.user.panel"
            >
              <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                <CircleDollarSign className="h-4 w-4 text-green" />
                <div>
                  <p className="text-[10px] text-muted-foreground">Wallet</p>
                  <p className="text-sm font-bold text-green">
                    ₹{user.wallet.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green/20 text-green text-sm font-bold">
                  {user.username[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Logged in as</p>
                  <p className="text-sm font-semibold text-foreground">
                    {user.username}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-muted-foreground hover:text-destructive"
                data-ocid="header.logout.button"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Sign in to bet
              </span>
            </div>
          )}
        </header>

        {/* Match grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">
                {activeNav === "all"
                  ? "All Matches"
                  : NAV_ITEMS.find((n) => n.key === activeNav)?.label}
              </span>
              <Badge
                variant="secondary"
                className="bg-green/10 text-green border-0"
              >
                {filteredMatches.length}
              </Badge>
            </div>
            {!user && (
              <span className="text-xs text-muted-foreground">
                🔒 Login to place bets
              </span>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-1 lg:grid-cols-2">
            {filteredMatches.map((match, idx) => (
              <MatchCard
                key={match.id}
                match={match}
                index={idx}
                isLoggedIn={!!user}
                walletBalance={user?.wallet ?? 0}
                onBetPlaced={handleBetPlaced}
              />
            ))}
          </div>

          {filteredMatches.length === 0 && (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-ocid="match.empty_state"
            >
              <span className="text-4xl mb-3">🎯</span>
              <p className="text-muted-foreground">
                No matches available for this category.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 right-0 p-3 text-xs text-muted-foreground/50">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-muted-foreground"
        >
          Built with ❤️ using caffeine.ai
        </a>
      </footer>
    </div>
  );
}
