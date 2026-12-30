import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { LinkButton } from '../components/ui/Button'
import { profile } from '../data/profile'
import { TechNetwork } from '../components/three/TechNetwork'

export function Hero() {
  return (
    <section className="hero-section grid-backdrop" aria-labelledby="hero-title">
      <div className="hero container-shell">
        <div className="hero__copy">
          {profile.availability && <p className="availability">{profile.availability}</p>}
          <h1 id="hero-title">Hi, I’m {profile.shortName}<span className="text-accent">.</span></h1>
          <p className="hero__role">{profile.heroRole}</p>
          <p className="hero__description">{profile.heroDescription}</p>
          <div className="hero__actions">
            <LinkButton href="#projects">Explore My Work <ArrowDownRight size={18} aria-hidden="true" /></LinkButton>
            {profile.resumeUrl && (
              <LinkButton href={profile.resumeUrl} variant="secondary" download>
                <Download size={17} aria-hidden="true" /> Download Resume
              </LinkButton>
            )}
          </div>
          <div className="hero__meta">
            {profile.photoUrl && (
              <picture>
                {profile.photoWebp && <source type="image/webp" srcSet={profile.photoWebp.avatar} />}
                <img className="hero__portrait" src={profile.photoUrl} alt="" width="52" height="52" decoding="async" />
              </picture>
            )}
            <span><MapPin size={16} aria-hidden="true" /> {profile.location}</span>
            <a href={profile.github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </div>
        </div>
        <TechNetwork />
      </div>
    </section>
  )
}
