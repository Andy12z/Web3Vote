export const sampleMetrics = [
  { label: "Active voters", value: "18.4k" },
  { label: "Participation", value: "72%" },
  { label: "Votes cast", value: "1.9M" },
];

export const sampleProposals = [
  {
    id: "P-042",
    title: "Treasury Diversification",
    summary: "Rebalance 12% of treasury into stable yield vaults.",
    status: "Voting Live",
    ends: "02d 14h",
  },
  {
    id: "P-043",
    title: "Validator Incentives V2",
    summary: "Shift rewards to uptime-weighted distribution.",
    status: "Final Review",
    ends: "05d 03h",
  },
  {
    id: "P-044",
    title: "Grant Round: Civic Tech",
    summary: "Fund 8 projects building local governance tooling.",
    status: "Draft",
    ends: "12d 09h",
  },
];

export const sampleVoteOptions = [
  "Yes — Fund the treasury shift",
  "No — Maintain balance",
  "Abstain — Need more data",
];

export const sampleTimeline = [
  { label: "Submission window", time: "Feb 18 • 09:00" },
  { label: "Community deliberation", time: "Feb 19 • 13:00" },
  { label: "Voting closes", time: "Feb 22 • 21:00" },
];

export const sampleLiveSession = {
  title: "Treasury Diversification",
  summary:
    "Snapshot of the last 24h: turnout is trending +11% as delegates converge on consensus.",
  quorum: "76%",
  yes: "58%",
  no: "42%",
};
