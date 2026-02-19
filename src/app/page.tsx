"use client";

import { useMemo, useState } from "react";
import {
  useAccount,
  useBalance,
  useChainId,
  useConnect,
  useDisconnect,
} from "wagmi";
import { formatUnits } from "viem";
import {
  sampleLiveSession,
  sampleMetrics,
  sampleProposals,
  sampleTimeline,
  sampleVoteOptions,
} from "../lib/sampleData";

export default function Home() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { connect, connectors, status, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance, isLoading: balanceLoading } = useBalance({
    address: address as `0x${string}` | undefined,
  });
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasQueued, setHasQueued] = useState(false);
  const [voteNote, setVoteNote] = useState<string | null>(null);

  const metaMaskConnector = useMemo(
    () =>
      connectors.find(
        (connector) =>
          connector.id === "metaMaskSDK" ||
          connector.name.toLowerCase().includes("metamask")
      ) ?? connectors[0],
    [connectors]
  );

  const shortAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : "Not connected";

  const displayBalance =
    balance && balance.value
      ? `${Number(formatUnits(balance.value, balance.decimals)).toFixed(4)} ${
          balance.symbol
        }`
      : "--";

  const handleConnect = () => {
    if (!metaMaskConnector) return;
    connect({ connector: metaMaskConnector });
  };

  const handleQueueVote = () => {
    if (!isConnected) {
      setVoteNote("Connect your wallet to queue a vote.");
      return;
    }
    if (!selectedOption) {
      setVoteNote("Pick a voting option to continue.");
      return;
    }
    setHasQueued(true);
    setVoteNote("Vote queued. Ready to sign when you go on-chain.");
  };

  return (
    <div className="relative min-h-screen bg-gray-200 text-slate-900">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute -top-28 right-[-120px] h-80 w-80 rounded-full bg-gradient-to-br from-amber-200 via-rose-200 to-orange-100 opacity-80 blur-3xl animate-float" />
      <div className="pointer-events-none absolute bottom-[-140px] left-[-80px] h-96 w-96 rounded-full bg-gradient-to-br from-teal-200 via-sky-200 to-emerald-100 opacity-80 blur-3xl animate-float [animation-delay:2s]" />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-14 px-6 py-12">
        <nav className="flex items-center justify-between rounded-3xl border border-black/10 bg-white/70 px-6 py-4 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black font-display text-lg text-white">
              V3
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Web3Vote
              </p>
              <p className="font-display text-lg">Civic governance suite</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="rounded-full border border-black/10 bg-slate-100 px-3 py-1">
              Sample data • UI Only
            </span>
            {isConnected ? (
              <div className="flex items-center gap-3">
                <div className="rounded-full border border-black/10 bg-white px-3 py-2 text-xs uppercase tracking-[0.2em] text-slate-600">
                  {shortAddress} • {chainId}
                </div>
                <button
                  className="rounded-full bg-black px-5 py-2 font-medium text-white shadow-lg shadow-black/20"
                  type="button"
                  onClick={() => disconnect()}
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                className="rounded-full bg-black px-5 py-2 font-medium text-white shadow-lg shadow-black/20"
                type="button"
                onClick={handleConnect}
                disabled={!metaMaskConnector || status === "pending"}
              >
                {status === "pending" ? "Connecting..." : "Connect MetaMask"}
              </button>
            )}
          </div>
        </nav>
        {error && (
          <p className="text-xs uppercase tracking-[0.2em] text-rose-500">
            {error.message}
          </p>
        )}

        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-black/10 bg-white/60 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              Community Pulse
            </p>
            <h1 className="font-display text-4xl leading-tight text-slate-900 sm:text-5xl">
              Turn proposals into collective action with transparent voting
              flows.
            </h1>
            <p className="max-w-xl text-lg text-slate-600">
              Web3Vote blends on-chain consensus with human-first context so
              contributors can decide faster, funded projects move sooner, and
              governance feels tangible again.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/25"
                type="button"
              >
                Launch voting room
              </button>
              <button
                className="rounded-full border border-black/10 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-800"
                type="button"
              >
                Review delegate guide
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 rounded-3xl border border-black/10 bg-white/70 p-6 text-center backdrop-blur">
              {sampleMetrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-2xl font-semibold">{metric.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-black/10 bg-white/75 p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.6)] backdrop-blur">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Live session
              </p>
              <h2 className="mt-3 font-display text-2xl">
                {sampleLiveSession.title}
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                {sampleLiveSession.summary}
              </p>
              <div className="mt-6 grid gap-3 text-sm">
                <div className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3">
                  <span>Quorum</span>
                  <span className="font-semibold">{sampleLiveSession.quorum}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3">
                  <span>Yes</span>
                  <span className="font-semibold text-emerald-600">
                    {sampleLiveSession.yes}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3">
                  <span>No</span>
                  <span className="font-semibold text-rose-500">
                    {sampleLiveSession.no}
                  </span>
                </div>
              </div>
              <button
                className="mt-6 w-full rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white"
                type="button"
              >
                Preview ballot
              </button>
            </div>

            <div className="rounded-3xl border border-black/10 bg-black text-white p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Delegate roster
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-2xl font-semibold">36</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                    Active delegates
                  </p>
                </div>
                <div className="flex -space-x-2">
                  {["DA", "MK", "YR", "CJ"].map((tag) => (
                    <span
                      key={tag}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xs font-semibold">
                    +12
                  </span>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/70">
                Delegates can batch vote across all active proposals in one
                session.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl">Active proposals</h3>
              <button
                className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]"
                type="button"
              >
                View all
              </button>
            </div>
            <div className="mt-6 grid gap-4">
              {sampleProposals.map((proposal, index) => (
                <div
                  key={proposal.id}
                  className="animate-fade-up rounded-2xl border border-black/10 bg-white p-5 shadow-[0_20px_40px_-30px_rgba(0,0,0,0.4)]"
                  style={{ animationDelay: `${index * 0.12}s` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      {proposal.id}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {proposal.status}
                    </span>
                  </div>
                  <h4 className="mt-3 text-lg font-semibold">
                    {proposal.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    {proposal.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                    <span>Ends in</span>
                    <span className="font-semibold text-slate-800">
                      {proposal.ends}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur">
              <h3 className="font-display text-2xl">Cast a vote</h3>
              <p className="mt-3 text-sm text-slate-600">
                Select your stance, sign, and broadcast. Smart prompts guide you
                to align with your delegation rules.
              </p>
              <div className="mt-6 grid gap-2 rounded-2xl bg-slate-100 px-4 py-4 text-xs uppercase tracking-[0.2em] text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Wallet</span>
                  <span className="font-semibold text-slate-800">
                    {shortAddress}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Balance</span>
                  <span className="font-semibold text-slate-800">
                    {balanceLoading ? "Loading..." : displayBalance}
                  </span>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {sampleVoteOptions.map((label) => (
                  <button
                      key={label}
                      className={`rounded-2xl border border-black/10 px-4 py-4 text-left text-sm font-semibold transition ${
                        selectedOption === label
                          ? "bg-emerald-100 text-emerald-800 shadow-[0_18px_40px_-30px_rgba(16,185,129,0.8)]"
                          : "bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                      type="button"
                      onClick={() => {
                        setSelectedOption(label);
                        setHasQueued(false);
                        setVoteNote(null);
                      }}
                    >
                      {label}
                    </button>
                  ))}
              </div>
              <div className="mt-6 rounded-2xl border border-dashed border-black/15 bg-slate-50 px-4 py-4 text-xs uppercase tracking-[0.2em] text-slate-500">
                {voteNote ??
                  (isConnected
                    ? "Signature required • Ready to queue"
                    : "Signature required • Wallet not connected")}
              </div>
              <button
                className={`mt-6 w-full rounded-2xl px-5 py-3 text-sm font-semibold text-white ${
                  hasQueued
                    ? "bg-emerald-600"
                    : "bg-slate-900 hover:bg-slate-800"
                }`}
                type="button"
                onClick={handleQueueVote}
              >
                {hasQueued ? "Queued" : "Queue vote"}
              </button>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur">
              <h3 className="font-display text-2xl">Governance timeline</h3>
              <div className="mt-5 grid gap-4 text-sm">
                {sampleTimeline.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.3)]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
