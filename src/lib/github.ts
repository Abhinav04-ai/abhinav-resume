import { portfolio } from '../config'

const API_URL = `https://api.github.com/users/${portfolio.githubUsername}/repos?sort=updated&per_page=100`
const CACHE_KEY = `portfolio:github:${portfolio.githubUsername}`

export interface Repository {
  id: number
  name: string
  full_name: string
  description: string | null
  language: string | null
  html_url: string
  homepage: string | null
  updated_at: string
  stargazers_count: number
  forks_count: number
  topics: string[]
  fork: boolean
}

interface RepositoryCache {
  fetchedAt: number
  etag: string | null
  repositories: Repository[]
}

export interface RepositoryResult {
  repositories: Repository[]
  error?: string
}

function readCache(): RepositoryCache | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'fetchedAt' in parsed &&
      typeof parsed.fetchedAt === 'number' &&
      'repositories' in parsed &&
      Array.isArray(parsed.repositories)
    ) {
      return parsed as RepositoryCache
    }
    window.localStorage.removeItem(CACHE_KEY)
    return null
  } catch (error) {
    console.warn('Could not read the GitHub repository cache.', error)
    return null
  }
}

function writeCache(value: RepositoryCache): void {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(value))
  } catch (error) {
    console.warn('Could not save the GitHub repository cache.', error)
  }
}

export async function getPublicRepositories(): Promise<RepositoryResult> {
  const cached = readCache()
  const maxAge = portfolio.repositoryCacheMinutes * 60 * 1000
  if (cached && Date.now() - cached.fetchedAt < maxAge) {
    return { repositories: cached.repositories }
  }

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  if (cached?.etag) headers['If-None-Match'] = cached.etag

  try {
    const response = await fetch(API_URL, { headers })
    if (response.status === 304 && cached) {
      const refreshed = { ...cached, fetchedAt: Date.now() }
      writeCache(refreshed)
      return { repositories: refreshed.repositories }
    }
    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status} ${response.statusText}.`)
    }

    const repositories = (await response.json()) as Repository[]
    const freshCache: RepositoryCache = {
      fetchedAt: Date.now(),
      etag: response.headers.get('ETag'),
      repositories,
    }
    writeCache(freshCache)
    return { repositories }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An unknown network error occurred.'
    if (cached) {
      return {
        repositories: cached.repositories,
        error: `Showing saved GitHub data. The latest refresh failed: ${message}`,
      }
    }
    return { repositories: [], error: `GitHub projects could not be loaded: ${message}` }
  }
}

export function getRepositoryTitle(repository: Repository): string {
  const overrides: Record<string, string> = {
    EyeCursor: 'EyeCursor',
    'LIFESTYLE-DISEASE-AI': 'Lifestyle Disease XAI',
    'Movie-recomendation': 'Movie Recommendation',
    JARVIS: 'JARVIS · AI Voice Assistant',
  }
  return overrides[repository.name] ?? repository.name.replace(/[-_]+/g, ' ')
}

export function getRepositoryDescription(repository: Repository): string {
  return portfolio.projectNotes[repository.name] ?? repository.description ?? 'No description provided on GitHub.'
}

export function getRepositoryTechnologies(repository: Repository): string[] {
  return [...new Set([repository.language, ...repository.topics].filter((value): value is string => Boolean(value)))]
}

export function getRepositoryDemoUrl(repository: Repository): string | null {
  if (!repository.homepage) return null
  try {
    const url = new URL(repository.homepage)
    if (url.protocol !== 'https:' || url.hostname === 'github.com' || url.hostname === 'www.github.com') return null
    return url.href
  } catch {
    return null
  }
}

export async function getRepositoryLanguages(repository: Repository): Promise<string[]> {
  const response = await fetch(`https://api.github.com/repos/${repository.full_name}/languages`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  })
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} ${response.statusText}.`)
  }
  const languages = (await response.json()) as Record<string, number>
  return Object.entries(languages)
    .sort(([, firstBytes], [, secondBytes]) => secondBytes - firstBytes)
    .map(([language]) => language)
}
