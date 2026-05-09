import { GithubProfile, GithubCommit, GithubPR } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ExternalLink, GitCommit, GitPullRequest, MapPin, Link2, Users } from 'lucide-react';

interface GithubPanelProps {
  profile: GithubProfile;
  commits: GithubCommit[];
  prs: GithubPR[];
}

export function GithubPanel({ profile, commits, prs }: GithubPanelProps) {
  return (
    <div className="space-y-4">
      {/* Profile Card */}
      <Card className="overflow-hidden border-border/50 shadow-card">
        <div className="h-16 bg-gradient-primary opacity-20" />
        <CardHeader className="-mt-8 px-4 pb-3">
          <div className="flex items-end gap-3">
            <img
              src={profile.avatar_url}
              alt={profile.login}
              className="w-14 h-14 rounded-xl border-2 border-border shadow-md"
            />
            <div className="pb-1">
              <h3 className="font-bold leading-tight">{profile.name || profile.login}</h3>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
              >
                @{profile.login} <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          {profile.bio && (
            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{profile.bio}</p>
          )}

          {/* Meta */}
          <div className="space-y-1">
            {profile.location && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" /> {profile.location}
              </div>
            )}
            {profile.blog && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Link2 className="w-3 h-3" />
                <a href={profile.blog} target="_blank" rel="noreferrer" className="hover:text-primary truncate transition-colors">
                  {profile.blog.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { icon: Users, label: 'Followers', value: profile.followers.toLocaleString() },
              { icon: GitCommit, label: 'Repos', value: profile.public_repos },
              { icon: Users, label: 'Following', value: profile.following },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center p-2 rounded-lg bg-secondary/30">
                <Icon className="w-3 h-3 mx-auto mb-0.5 text-primary" />
                <p className="text-sm font-bold">{value}</p>
                <p className="text-xs text-muted-foreground leading-tight">{label}</p>
              </div>
            ))}
          </div>

          {/* Tags */}
          {profile.company && (
            <Badge variant="outline" className="text-xs">{profile.company}</Badge>
          )}
        </CardContent>
      </Card>

      {/* Recent Commits */}
      <Card className="border-border/50 shadow-card">
        <CardHeader className="py-3 px-4">
          <div className="flex items-center gap-2">
            <GitCommit className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm">Recent Commits</span>
            <Badge variant="secondary" className="ml-auto text-xs">{commits.length}</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {commits.length === 0 ? (
            <p className="text-center text-xs text-muted-foreground py-6 px-4">No recent commits found.</p>
          ) : (
            <div className="divide-y divide-border/50">
              {commits.map((commit) => (
                <div key={commit.sha} className="px-4 py-2.5 hover:bg-secondary/20 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <a
                        href={commit.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium hover:text-primary transition-colors line-clamp-1"
                      >
                        {commit.commit.message.split('\n')[0]}
                      </a>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="tag text-[10px]">{commit.repository.name}</span>
                        {commit.repository.language && (
                          <span className="text-[10px] text-muted-foreground">· {commit.repository.language}</span>
                        )}
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap flex-shrink-0">
                      {new Date(commit.commit.author.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent PRs */}
      <Card className="border-border/50 shadow-card">
        <CardHeader className="py-3 px-4">
          <div className="flex items-center gap-2">
            <GitPullRequest className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm">Pull Requests</span>
            <Badge variant="secondary" className="ml-auto text-xs">{prs.length}</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {prs.length === 0 ? (
            <p className="text-center text-xs text-muted-foreground py-6 px-4">No recent PRs found.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-border/50">
                  <TableHead className="text-xs py-2">State</TableHead>
                  <TableHead className="text-xs py-2">Title</TableHead>
                  <TableHead className="text-xs py-2 text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prs.map((pr) => (
                  <TableRow key={pr.html_url} className="border-border/30 hover:bg-secondary/20">
                    <TableCell className="py-2">
                      <Badge
                        variant={pr.state === 'open' ? 'default' : 'secondary'}
                        className={`text-[10px] ${pr.state === 'open' ? 'bg-primary/20 text-primary border-none' : ''}`}
                      >
                        {pr.state}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-2">
                      <a href={pr.html_url} target="_blank" rel="noreferrer"
                        className="text-xs hover:text-primary transition-colors line-clamp-1">
                        {pr.title}
                      </a>
                    </TableCell>
                    <TableCell className="py-2 text-right text-[10px] text-muted-foreground whitespace-nowrap">
                      {new Date(pr.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
