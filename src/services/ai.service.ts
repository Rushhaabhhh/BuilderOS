import { AISummary, GithubCommit, GithubPR, GithubProfile } from "../lib/types";

/**
 * Mock AI Service Layer
 * Generates a deterministically rich summary based on builder's recent activity.
 * If VITE_OPENAI_API_KEY is present, you could swap this for a real OpenAI call.
 */
export async function generateBuilderSummary(
  profile: GithubProfile,
  commits: GithubCommit[],
  prs: GithubPR[]
): Promise<AISummary> {
  // Simulate network delay for AI processing
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const repoNames = Array.from(new Set(commits.map((c) => c.repository.name)));
  const languages = Array.from(
    new Set(commits.map((c) => c.repository.language).filter(Boolean))
  );

  const totalActivity = commits.length + prs.length;
  
  let summaryText = "";
  let highlights: string[] = [];
  let suggestedOpportunities: string[] = [];

  if (totalActivity === 0) {
    summaryText = `${profile.name || profile.login} is gearing up for their next big contribution. A great time to start exploring open bounties or join a local community hub!`;
    highlights = ["Ready to build", "Seeking opportunities"];
    suggestedOpportunities = ["Explore Open Source Bounties", "Join a Local Ethereum Hub"];
  } else {
    // Generate a contextual summary based on data
    const activeRepos = repoNames.slice(0, 2).join(" and ");
    const languageString = languages.length > 0 ? ` using ${languages.join(", ")}` : "";
    
    summaryText = `${profile.name || profile.login} has been highly active recently, pushing ${commits.length} commits and opening ${prs.length} pull requests primarily across ${activeRepos}${languageString}. Their consistent velocity indicates strong proficiency in rapid iteration and open-source collaboration.`;
    
    highlights = [
      `Active in ${repoNames.length} repositories`,
      `${prs.length} recent pull requests`,
      languages.length > 0 ? `Core skills: ${languages.join(", ")}` : "Diverse skill set"
    ];

    suggestedOpportunities = [
      "Apply for the Optimism RetroPGF grant",
      "Lead a technical workshop on recent contributions",
      "Mint a verifiable Builder NFT for this week's velocity"
    ];
  }

  return {
    text: summaryText,
    highlights,
    suggestedOpportunities
  };
}
