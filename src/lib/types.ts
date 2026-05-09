// BuilderOS Shared Types

export interface GithubProfile {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string;
  location: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GithubCommit {
  sha: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    };
  };
  html_url: string;
  repository: {
    name: string;
    full_name: string;
    language: string | null;
  };
}

export interface GithubPR {
  html_url: string;
  title: string;
  state: string;
  created_at: string;
  repository_url: string;
}

export interface AISummary {
  text: string;
  highlights: string[];
  suggestedOpportunities: string[];
}

export interface InvoicePeriod {
  from: string;
  to: string;
}

export interface PaymentTerms {
  requested: number;
  currency: string;
  paymentProtocols: string[];
  walletAddress: string;
}

export interface InvoiceBuilder {
  github: string;
  name: string;
  avatar: string;
}

export interface InvoiceContribution {
  type: "commit" | "pull_request";
  description: string;
  url: string;
  date: string;
}

export interface Invoice {
  invoiceId: string;
  version: string;
  schema: string;
  issuedAt: string;
  builder: InvoiceBuilder;
  period: InvoicePeriod;
  contributions: InvoiceContribution[];
  aiSummary: string;
  paymentTerms: PaymentTerms;
  storage: {
    ipfsCid: string | null;
    filedAt: string | null;
  };
}

export interface EcosystemConfig {
  id: string;
  name: string;
  description: string;
  theme: "blue" | "violet" | "emerald" | "slate";
  features: {
    skillTracking: boolean;
    aiCopilot: boolean;
    web3Invoicing: boolean;
  };
  paymentCurrencies: string[];
}
