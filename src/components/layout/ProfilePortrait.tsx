import type { PointerEvent } from 'react'
import { MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { Surface } from '../ui/Surface'

function tiltPortrait(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse') return
  const frame = event.currentTarget
  const { left, top, width, height } = frame.getBoundingClientRect()
  const x = ((event.clientX - left) / width - 0.5) * 2
  const y = ((event.clientY - top) / height - 0.5) * 2
  frame.style.setProperty('--portrait-x', `${-y * 11}deg`)
  frame.style.setProperty('--portrait-y', `${x * 11}deg`)
  frame.style.setProperty('--portrait-light-x', `${(x + 1) * 50}%`)
  frame.style.setProperty('--portrait-light-y', `${(y + 1) * 50}%`)
}

function resetPortrait(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty('--portrait-x')
  event.currentTarget.style.removeProperty('--portrait-y')
  event.currentTarget.style.removeProperty('--portrait-light-x')
  event.currentTarget.style.removeProperty('--portrait-light-y')
}

export function ProfilePortrait() {
  return (
    <div
      className="profile-portrait"
      onPointerMove={tiltPortrait}
      onPointerLeave={resetPortrait}
      onPointerCancel={resetPortrait}
    >
      <span className="portrait-orbit" aria-hidden="true" />
      <Surface className="profile-card">
        <figure>
          <div className="profile-card__image">
            {profile.photoUrl ? (
              <picture>
                {profile.photoWebp && <source type="image/webp" srcSet={profile.photoWebp.srcSet} sizes="(max-width: 480px) calc(100vw - 3rem), (max-width: 799px) 19rem, min(30vw, 380px)" />}
                <img src={profile.photoUrl} alt={profile.name} width="1024" height="1024" loading="lazy" decoding="async" />
              </picture>
            ) : (
              <div className="profile-card__placeholder" aria-hidden="true">{profile.monogram}</div>
            )}
          </div>
          <figcaption><MapPin size={15} aria-hidden="true" /> {profile.location}</figcaption>
        </figure>
      </Surface>
    </div>
  )
}
