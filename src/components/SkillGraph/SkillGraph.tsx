import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";
import { GithubCommit } from "@/lib/types";

interface SkillGraphProps {
  commits: GithubCommit[];
}

export function SkillGraph({ commits }: SkillGraphProps) {
  // Compute dummy skill values based on commit languages and quantity
  const languages = commits.reduce((acc, c) => {
    const lang = c.repository.language || "Other";
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = [
    { subject: "Velocity", A: Math.min(100, commits.length * 10) },
    { subject: "Consistency", A: Math.min(100, 40 + commits.length * 5) },
    { subject: "Impact", A: Math.min(100, 50 + Object.keys(languages).length * 10) },
    { subject: "Frontend", A: (languages["TypeScript"] || languages["JavaScript"] || languages["HTML"]) ? 85 : 30 },
    { subject: "Backend", A: (languages["Python"] || languages["Go"] || languages["Rust"]) ? 80 : 40 },
    { subject: "Web3", A: (languages["Solidity"] || languages["Vyper"]) ? 90 : 35 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Builder Skill Matrix</CardTitle>
        <CardDescription>Computed from on-chain and GitHub activity</CardDescription>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="hsl(var(--muted-foreground))" strokeOpacity={0.3} />
            <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }} />
            <Radar
              name="Skills"
              dataKey="A"
              stroke="hsl(var(--primary))"
              fill="hsl(var(--primary))"
              fillOpacity={0.5}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
