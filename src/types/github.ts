export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubUserDetails extends GitHubUser {
  name: string;
  bio: string;
  followers: number;
  following: number;
  public_repos: number;
  location: string;
}