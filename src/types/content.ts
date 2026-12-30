export type Theme = 'dark' | 'light'
export type PortfolioMode = 'recruiter' | 'developer'

export type Profile = {
  name: string
  shortName: string
  monogram: string
  heroRole: string
  heroDescription: string
  availability: string | null
  photoUrl: string | null
  photoWebp?: { avatar: string; srcSet: string }
  resumeUrl: string | null
  aboutDetail: string
  title: string
  location: string
  email: string
  github: string
  linkedin: string
  summary: string
}
