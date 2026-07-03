import { useState, useEffect } from "react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Github, Star, GitFork, BookOpen } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

interface Profile {
  public_repos: number;
  followers: number;
  following: number;
}

export function GitHub() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [stars, setStars] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/karthiktunuguntla"),
          fetch("https://api.github.com/users/karthiktunuguntla/repos?sort=updated&per_page=10")
        ]);
        
        if (profileRes.ok && reposRes.ok) {
          const profileData = await profileRes.json();
          const reposData = await reposRes.json();
          
          setProfile(profileData);
          setRepos(reposData.slice(0, 6));
          
          const totalStars = reposData.reduce((acc: number, repo: Repo) => acc + repo.stargazers_count, 0);
          setStars(totalStars);
        }
      } catch (err) {
        console.error("Failed to fetch GitHub data", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  return (
    <section id="github" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Github className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Open Source Activity</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-4">
            GitHub
          </h2>
          <a href="https://github.com/karthiktunuguntla" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white transition-colors">
            @karthiktunuguntla
          </a>
        </AnimatedSection>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="glass p-6 rounded-2xl h-24 animate-pulse flex flex-col justify-center items-center">
                <div className="w-8 h-8 bg-white/10 rounded mb-2"></div>
                <div className="w-16 h-4 bg-white/10 rounded"></div>
              </div>
            ))}
          </div>
        ) : profile ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <div className="glass p-6 rounded-2xl text-center group hover:glow-blue transition-all">
                <div className="text-3xl font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{profile.public_repos}</div>
                <div className="text-xs text-muted uppercase tracking-wider font-semibold">Public Repos</div>
              </div>
              <div className="glass p-6 rounded-2xl text-center group hover:glow-blue transition-all">
                <div className="text-3xl font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{profile.followers}</div>
                <div className="text-xs text-muted uppercase tracking-wider font-semibold">Followers</div>
              </div>
              <div className="glass p-6 rounded-2xl text-center group hover:glow-blue transition-all">
                <div className="text-3xl font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{profile.following}</div>
                <div className="text-xs text-muted uppercase tracking-wider font-semibold">Following</div>
              </div>
              <div className="glass p-6 rounded-2xl text-center group hover:glow-blue transition-all">
                <div className="text-3xl font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{stars}</div>
                <div className="text-xs text-muted uppercase tracking-wider font-semibold">Stars</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((repo, i) => (
                <AnimatedSection key={repo.id} delay={i * 0.1}>
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="block h-full">
                    <div className="glass p-6 rounded-2xl hover:-translate-y-1 hover:border-primary/30 hover:glow-blue transition-all duration-300 h-full flex flex-col">
                      <div className="flex items-center gap-2 mb-3">
                        <BookOpen className="w-5 h-5 text-muted" />
                        <h3 className="text-lg font-bold text-primary truncate">{repo.name}</h3>
                      </div>
                      <p className="text-sm text-muted mb-6 flex-grow line-clamp-2">
                        {repo.description || "No description provided."}
                      </p>
                      <div className="flex items-center gap-4 text-xs font-medium">
                        {repo.language && (
                          <div className="flex items-center gap-1.5 text-muted">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                            {repo.language}
                          </div>
                        )}
                        <div className="flex items-center gap-1 text-muted hover:text-white transition-colors">
                          <Star className="w-3.5 h-3.5" />
                          {repo.stargazers_count}
                        </div>
                        <div className="flex items-center gap-1 text-muted hover:text-white transition-colors">
                          <GitFork className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </div>
                      </div>
                    </div>
                  </a>
                </AnimatedSection>
              ))}
            </div>
          </>
        ) : (
          <div className="glass p-12 rounded-3xl text-center">
            <Github className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">GitHub Profile Unavailable</h3>
            <p className="text-muted">Could not fetch data from GitHub API. Please check back later.</p>
          </div>
        )}
      </div>
    </section>
  );
}