import { AISummary, GithubProfile, GithubCommit, GithubPR, Invoice } from "../lib/types";

/**
 * Generates an Invoice JSON object conforming to the BuilderOS standard.
 */
export function generateInvoice(
  profile: GithubProfile,
  commits: GithubCommit[],
  prs: GithubPR[],
  aiSummary: AISummary,
  rateRequested: number,
  currency: string,
  walletAddress: string
): Invoice {
  
  // Format contributions from commits and PRs
  const contributions = [
    ...commits.map((c) => ({
      type: "commit" as const,
      description: c.commit.message.split("\n")[0], // first line only
      url: c.html_url,
      date: c.commit.author.date
    })),
    ...prs.map((pr) => ({
      type: "pull_request" as const,
      description: pr.title,
      url: pr.html_url,
      date: pr.created_at
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // sort newest first

  // Determine period based on latest and oldest contribution
  let periodFrom = new Date().toISOString();
  let periodTo = new Date().toISOString();
  if (contributions.length > 0) {
    periodTo = contributions[0].date;
    periodFrom = contributions[contributions.length - 1].date;
  }

  return {
    invoiceId: `INV-${crypto.randomUUID()}`,
    version: "1.0.0",
    schema: "builderos/invoice/v1",
    issuedAt: new Date().toISOString(),
    builder: {
      github: profile.login,
      name: profile.name || profile.login,
      avatar: profile.avatar_url
    },
    period: {
      from: periodFrom,
      to: periodTo
    },
    contributions,
    aiSummary: aiSummary.text,
    paymentTerms: {
      requested: rateRequested,
      currency: currency,
      paymentProtocols: ["x402", "MPP", "ERC-8004"],
      walletAddress: walletAddress
    },
    storage: {
      ipfsCid: null,
      filedAt: null
    }
  };
}

/**
 * Triggers a browser download of the JSON invoice
 */
export function downloadInvoiceJSON(invoice: Invoice) {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(invoice, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", `${invoice.invoiceId}.json`);
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
}

/**
 * Mocks pinning the invoice to IPFS (Filecoin/Storacha)
 */
export async function pinInvoiceToIPFS(invoice: Invoice): Promise<Invoice> {
  // Simulate network upload
  await new Promise((resolve) => setTimeout(resolve, 2000));
  
  // Generate a mock CID (v1)
  const mockCid = "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi";
  
  return {
    ...invoice,
    storage: {
      ipfsCid: mockCid,
      filedAt: new Date().toISOString()
    }
  };
}
