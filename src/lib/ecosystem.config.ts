import { EcosystemConfig } from "./types";

export const ECOSYSTEMS: Record<string, EcosystemConfig> = {
  pldg: {
    id: "pldg",
    name: "PLDG Builder Cohort",
    description: "Protocol Labs Developer Guild",
    theme: "violet",
    features: {
      skillTracking: true,
      aiCopilot: true,
      web3Invoicing: true,
    },
    paymentCurrencies: ["FIL", "USDC"],
  },
  eth_hubs: {
    id: "eth_hubs",
    name: "Ethereum Community Hubs",
    description: "Local hubs for Ethereum builders",
    theme: "blue",
    features: {
      skillTracking: true,
      aiCopilot: true,
      web3Invoicing: true,
    },
    paymentCurrencies: ["ETH", "USDC", "OP"],
  },
  oss_collective: {
    id: "oss_collective",
    name: "OSS Collective",
    description: "Open source maintainers network",
    theme: "emerald",
    features: {
      skillTracking: false,
      aiCopilot: true,
      web3Invoicing: true,
    },
    paymentCurrencies: ["USDC"],
  },
};

export const DEFAULT_ECOSYSTEM = ECOSYSTEMS["pldg"];
