import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BrandLockup } from '../components/BrandLockup'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

const facilities = [
  ['Strength training', 'A focused floor for progressive, purposeful lifting.', 'photo-1583454110551-21f2fa2afe61'],
  ['Cardio zone', 'Space to build pace, stamina, and lasting energy.', 'photo-1538805060514-97d9cc17730c'],
  ['Personal training', 'One-to-one sessions shaped around your goals.', 'photo-1534438327276-14e5300c3a48'],
  ['Functional training', 'Move freely with training built for real life.', 'photo-1517836357463-d25dfeac3438'],
  ['Group fitness', 'Train together, find your rhythm, and keep showing up.', 'photo-1518611012118-696072aa579a'],
  ['Recovery & wellness', 'Make room for mobility, reset, and recovery.', 'photo-1544367567-0f2fcb009e0b'],
  ['Treadmill studio', 'Set your pace on a dedicated cardio floor.', 'photo-1675026482188-8102367ecc16'],
  ['Group training studio', 'Train side by side in an energetic, coach-led space.', 'photo-1517130038641-a774d04afb3c'],
  ['Performance classes', 'Make room for circuit sessions and shared momentum.', 'photo-1541534741688-6078c6bfb5c5'],
  ['Performance floor', 'Open space and considered equipment for athletic movement.', 'photo-1775993719568-290840203239'],
]

const programs = [
  ['Muscle building', 'Progressive strength sessions to build muscle and confidence.', 'photo-1526506118085-60ce8714f8c5'],
  ['Weight management', 'A balanced training approach built around sustainable movement.', 'photo-1534258936925-c58bed479fcb'],
  ['Strength & conditioning', 'Build useful strength, power, and work capacity.', 'photo-1571902943202-507ec2618e8f'],
  ['Personal coaching', 'One-to-one support from goal setting through every session.', 'photo-1571019613454-1cb2f99b2d8b'],
  ['Functional fitness', 'Train coordination, stability, and movement for everyday life.', 'photo-1599058917212-d750089bc07e'],
  ['Group workouts', 'Shared energy and expert guidance in every class.', 'photo-1546483875-ad9014c88eba'],
  ['Powerlifting', 'Build a strong foundation through the main barbell lifts.', 'photo-1745329532589-4f33352c4b10'],
  ['Endurance training', 'Develop lasting stamina with purposeful conditioning.', 'photo-1674834727149-00812f907676'],
  ['Mobility & recovery', 'Support better movement with dedicated recovery work.', 'photo-1648995361141-30676a75fd27'],
  ['Small-group coaching', 'Get expert attention and the energy of training together.', 'photo-1738524108491-9a0db4067897'],
]

const photoUrl = id => `/images/landing/${id}.jpg`

function LandingPage() {
  const facilityTrackRef = useRef(null)
  const programTrackRef = useRef(null)
  const [facilityPages, setFacilityPages] = useState(1)
  const [activeFacilityPage, setActiveFacilityPage] = useState(0)
  const [programPages, setProgramPages] = useState(1)
  const [activeProgramPage, setActiveProgramPage] = useState(0)
  const [plans, , plansState] = useDemoRecords('public/membership-plans')
  const [trainers, , trainersState] = useDemoRecords('public/trainers')

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      const counter = entry.target.querySelector('[data-count]')
      if (counter && counter.dataset.started !== 'true') {
        counter.dataset.started = 'true'
        const target = Number(counter.dataset.count)
        const start = performance.now()
        const animate = now => {
          const progress = Math.min((now - start) / 1000, 1)
          counter.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)))
          if (progress < 1) requestAnimationFrame(animate)
        }
        requestAnimationFrame(animate)
      }
      observer.unobserve(entry.target)
    }), { threshold: 0.14 })
    nodes.forEach(node => observer.observe(node))
    const parallax = () => document.documentElement.style.setProperty('--apex-scroll-parallax', `${Math.min(window.scrollY * 0.045, 44)}px`)
    window.addEventListener('scroll', parallax, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', parallax) }
  }, [])

  useEffect(() => {
    const track = programTrackRef.current
    if (!track) return undefined
    let frameId = 0
    const measure = () => {
      const card = track.querySelector('.program-card')
      if (!card) return
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
      const step = card.getBoundingClientRect().width + gap
      const perPage = Math.max(1, Math.round((track.clientWidth + gap) / step))
      const pages = Math.ceil(programs.length / perPage)
      setProgramPages(pages)
      setActiveProgramPage(Math.min(pages - 1, Math.floor((track.scrollLeft + step / 2) / (step * perPage))))
    }
    const onScroll = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => { frameId = 0; measure() })
    }
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(track)
    track.addEventListener('scroll', onScroll, { passive: true })
    frameId = window.requestAnimationFrame(() => { frameId = 0; measure() })
    return () => {
      resizeObserver.disconnect()
      window.cancelAnimationFrame(frameId)
      track.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    const track = facilityTrackRef.current
    if (!track) return undefined
    let frameId = 0
    const measure = () => {
      const firstCard = track.querySelector('.facility-card')
      if (!firstCard) return
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
      const cardStep = firstCard.getBoundingClientRect().width + gap
      const cardsPerPage = Math.max(1, Math.round((track.clientWidth + gap) / cardStep))
      const pageCount = Math.ceil(facilities.length / cardsPerPage)
      const page = Math.min(pageCount - 1, Math.floor((track.scrollLeft + cardStep / 2) / (cardStep * cardsPerPage)))
      setFacilityPages(pageCount)
      setActiveFacilityPage(page)
    }
    const onScroll = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => { frameId = 0; measure() })
    }
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(track)
    window.addEventListener('resize', measure)
    track.addEventListener('scroll', onScroll, { passive: true })
    frameId = window.requestAnimationFrame(() => { frameId = 0; measure() })
    return () => {
      resizeObserver.disconnect()
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', measure)
      track.removeEventListener('scroll', onScroll)
    }
  }, [])

  function moveFacilitySlide(direction) {
    const track = facilityTrackRef.current
    const card = track?.querySelector('.facility-card')
    if (!track || !card) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior })
  }

  function goToFacilityPage(page) {
    const track = facilityTrackRef.current
    const card = track?.querySelector('.facility-card')
    if (!track || !card) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const cardsPerPage = Math.max(1, Math.round((track.clientWidth + gap) / (card.getBoundingClientRect().width + gap)))
    const target = track.querySelectorAll('.facility-card')[page * cardsPerPage]
    if (target) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      track.scrollTo({ left: page * cardsPerPage * (card.getBoundingClientRect().width + gap), behavior })
    }
  }

  function moveProgramSlide(direction) {
    const track = programTrackRef.current
    const card = track?.querySelector('.program-card')
    if (!track || !card) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior })
  }

  function goToProgramPage(page) {
    const track = programTrackRef.current
    const card = track?.querySelector('.program-card')
    if (!track || !card) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const perPage = Math.max(1, Math.round((track.clientWidth + gap) / (card.getBoundingClientRect().width + gap)))
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    track.scrollTo({ left: page * perPage * (card.getBoundingClientRect().width + gap), behavior })
  }

  return <div className="landing-page apex-site">
    <nav className="public-nav navbar navbar-expand-lg" aria-label="Main navigation">
      <div className="container">
        <a className="navbar-brand" href="#home" aria-label="Apex Fitness home"><BrandLockup /></a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#publicMenu" aria-label="Toggle navigation"><span className="navbar-toggler-icon" /></button>
        <div className="collapse navbar-collapse" id="publicMenu"><div className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
          <a className="nav-link" href="#about">About</a><a className="nav-link" href="#facilities">Facilities</a><a className="nav-link" href="#training">Programs</a><a className="nav-link" href="#membership">Membership</a><a className="nav-link" href="#contact">Contact</a>
          <Link className="btn btn-gold rounded-pill px-4" to="/login">Member access <span aria-hidden="true">↗</span></Link>
        </div></div>
      </div>
    </nav>

    <header className="apex-hero" id="home">
      <div className="apex-hero-photo" role="img" aria-label="Cinematic view across a premium strength training floor" /><div className="apex-hero-shade" />
      <div className="container apex-hero-content"><div className="eyebrow"><span /> TRAIN WITH INTENTION · LIVE WITH STRENGTH</div><h1>UNLEASH YOUR<br /><em>INNER STRENGTH</em></h1><p>A higher standard of training, coaching, and care. Find your edge at APEX FITNESS.</p>
        <div className="d-flex flex-wrap gap-3 mt-4"><a href="#training" className="btn btn-gold btn-lg rounded-pill px-4">Explore programs <span>↗</span></a><a href="#membership" className="btn btn-hero-outline btn-lg rounded-pill px-4">Join now</a></div><div className="hero-scroll-cue"><span /> SCROLL TO EXPLORE</div>
      </div><div className="hero-index">01 <span>/</span> 04</div>
    </header>

    <section className="apex-intro section-pad" id="about" data-reveal><div className="container apex-intro-grid"><div><div className="eyebrow dark-eyebrow">THE APEX STANDARD</div><h2>Strength is built<br />with <em>intention.</em></h2></div><div><p className="section-lead">Apex Fitness is a training environment for people who expect more from every session.</p><p>Our philosophy is simple: make training purposeful, make coaching personal, and create a space where discipline becomes a practice. From progressive strength work to recovery, every session has a reason.</p><a className="text-link" href="#facilities">Explore the Apex experience <span>↗</span></a></div></div></section>

    <section className="apex-insights section-pad" id="insights"><div className="container"><div className="insights-heading" data-reveal><div><div className="eyebrow">THE APEX ADVANTAGE</div><h2>Focused training.<br /><em>Thoughtful support.</em></h2></div><p>Ambitious training deserves a considered experience on the floor and a clear way to run the gym behind it.</p></div>
      <div className="insights-feature-layout" data-reveal><div className="insights-image" role="img" aria-label="Athlete training in a focused strength studio" style={{ backgroundImage: `url(${photoUrl('photo-1517963879433-6ad2b056d712')})` }}><div className="insights-image-caption"><span>APEX FITNESS</span><strong>Make every<br />session count.</strong></div></div>
        <div className="insights-feature-list">
          <article tabIndex="0"><span className="insight-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1m2-10a3 3 0 0 0 0-5m4 15v-1a6 6 0 0 0-3.5-5.5" /></svg></span><div><small>01 · MEMBERS</small><h3>Member experience</h3><p>Keep member profiles, plan details, and payment records organized in one place.</p></div></article>
          <article><span className="insight-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3" /><path d="M5 21v-2a7 7 0 0 1 14 0v2m-9-7 2 2 4-4" /></svg></span><div><small>02 · COACHING</small><h3>Trainer Directory</h3><p>Keep trainer profiles and schedules close to the programs they support.</p></div></article>
          <article><span className="insight-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2m-9 3 3-3 2 2 5-6" /></svg></span><div><small>03 · DAILY RHYTHM</small><h3>Attendance</h3><p>Make it easy for your team to review check-ins, events, and activity.</p></div></article>
          <article><span className="insight-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7" /><path d="M16 6h3v3" /></svg></span><div><small>04 · PROGRAMS</small><h3>Events &amp; Plans</h3><p>Bring workout and diet plan information into the wider member journey.</p></div></article>
        </div>
      </div>
    </div></section>

    <section className="apex-facility-section section-pad" id="facilities"><div className="container"><div className="apex-section-heading" data-reveal><div><div className="eyebrow dark-eyebrow">ROOM TO FIND YOUR EDGE</div><h2>Made for the<br /><em>way you move.</em></h2></div><div className="facility-heading-side"><p>Explore the different spaces and experiences that support a complete training routine.</p></div></div>
      <div className="facility-track-wrap"><div className="facility-carousel-track" ref={facilityTrackRef} role="region" aria-roledescription="carousel" aria-label="Fitness facilities carousel" tabIndex={0} data-reveal>{facilities.map(([title, copy, image], index) => <article className="facility-card" key={title} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${facilities.length}: ${title}`} style={{ '--card-index': index }}><div className="facility-card-photo" style={{ backgroundImage: `url(${photoUrl(image)})` }} role="img" aria-label={`${title} gym photography`} /><div className="facility-card-overlay"><span>{String(index + 1).padStart(2, '0')} / APEX FACILITY</span><h3>{title}</h3><p>{copy}</p></div></article>)}</div><div className="carousel-overlay-arrows"><button type="button" onClick={() => moveFacilitySlide(-1)} aria-label="Previous facilities"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button type="button" onClick={() => moveFacilitySlide(1)} aria-label="Next facilities"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div></div>
      <div className="facility-carousel-footer"><span className="facility-page-count">{String(activeFacilityPage + 1).padStart(2, '0')} <i>/</i> {String(facilityPages).padStart(2, '0')}</span><div className="facility-pagination" role="group" aria-label="Choose facilities page">{Array.from({ length: facilityPages }, (_, page) => <button type="button" key={page} className={activeFacilityPage === page ? 'active' : ''} onClick={() => goToFacilityPage(page)} aria-label={`Go to facilities page ${page + 1}`} aria-current={activeFacilityPage === page ? 'step' : undefined} />)}</div><span className="facility-total-count">{String(facilities.length).padStart(2, '0')} FACILITIES</span></div>
    </div></section>

    <section className="apex-programs section-pad" id="training"><div className="container"><div className="apex-section-heading" data-reveal><div><div className="eyebrow dark-eyebrow">PURPOSE IN EVERY REP</div><h2>Choose your<br /><em>next level.</em></h2></div></div>
      <div className="program-carousel-controls"><span className="facility-page-count">{String(activeProgramPage + 1).padStart(2, '0')} <i>/</i> {String(programPages).padStart(2, '0')}</span></div>
      <div className="program-track-wrap"><div className="program-carousel-track" ref={programTrackRef} role="region" aria-roledescription="carousel" aria-label="Training programs carousel" tabIndex={0}>{programs.map(([title, description, image], index) => <article className="program-card" key={title} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${programs.length}: ${title}`} style={{ '--card-index': index }}><div className="program-photo" role="img" aria-label={`Gym photography for ${title}`} style={{ backgroundImage: `url(${photoUrl(image)})` }} /><div className="program-meta"><span>TRAINING PATHWAY</span><span>{String(index + 1).padStart(2, '0')}</span></div><h3>{title}</h3><p>{description}</p><a href="#contact">Explore training <span>↗</span></a></article>)}</div><div className="carousel-overlay-arrows"><button type="button" onClick={() => moveProgramSlide(-1)} aria-label="Previous training programs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button><button type="button" onClick={() => moveProgramSlide(1)} aria-label="Next training programs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button></div></div>
      <div className="facility-pagination program-pagination" role="group" aria-label="Choose training programs page">{Array.from({ length: programPages }, (_, page) => <button type="button" key={page} className={activeProgramPage === page ? 'active' : ''} onClick={() => goToProgramPage(page)} aria-label={`Go to training programs page ${page + 1}`} aria-current={activeProgramPage === page ? 'step' : undefined} />)}</div>
    </div></section>

    <section className="apex-why section-pad" data-reveal><div className="container"><div className="eyebrow">THE DIFFERENCE IS IN THE DETAILS</div><h2>Why train at <em>Apex?</em></h2><div className="why-card-grid">{[['01', 'Coaching with care', 'Guidance that starts with your goals and grows with your progress.'], ['02', 'A focused environment', 'Purposeful spaces and equipment help you stay present in every session.'], ['03', 'Training that adapts', 'Explore different paths as your needs and ambitions change.'], ['04', 'Consistency over shortcuts', 'Build habits through thoughtful programming and steady effort.']].map(([number, title, body]) => <article className="why-card" key={number}><span className="why-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 20 7v5c0 5-3.4 8-8 10-4.6-2-8-5-8-10V7l8-4Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></svg></span><span className="why-number">{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>

    <section className="apex-trainers section-pad" id="trainers"><div className="container"><div className="apex-section-heading" data-reveal><div><div className="eyebrow dark-eyebrow">MEET YOUR COACHING TEAM</div><h2>Good coaching<br /><em>moves you forward.</em></h2></div><p>Meet the trainers currently at Apex Fitness.</p></div><RecordsLoadNotice state={{ loading: trainersState.loading || plansState.loading, error: trainersState.error || plansState.error }} /><div className="trainer-grid">{trainers.map((trainer, index) => <article className="trainer-card" data-reveal key={trainer.id}><div className="trainer-photo" style={{ backgroundImage: `url(${photoUrl(['photo-1581009146145-b5ef050c2e1e', 'photo-1534438327276-14e5300c3a48', 'photo-1517836357463-d25dfeac3438'][index % 3])})` }} role="img" aria-label="Representative trainer photography" /><div className="trainer-caption"><span>APEX TRAINER</span><h3>{trainer.name}</h3><p>{trainer.specialization}</p></div></article>)}</div></div></section>

    <section className="apex-membership section-pad" id="membership"><div className="container"><div className="apex-section-heading" data-reveal><div><div className="eyebrow">FIND YOUR RHYTHM</div><h2>Memberships for<br /><em>your ambition.</em></h2></div><p>Plan examples from the project’s current demo setup. Rates and availability are not published here; ask your club for current details.</p></div><div className="membership-grid">{plans.map((plan, index) => <article className={`membership-plan-card${index === 1 ? ' is-featured' : ''}`} data-reveal key={plan.id}><span className="plan-demo-label">MEMBERSHIP</span>{index === 1 && <span className="plan-popular-badge">MOST POPULAR</span>}<h3>{plan.name}</h3><div className="plan-term"><span className="plan-duration">{plan.duration}</span><span className="plan-term-note">MEMBERSHIP TERM</span></div><p>{plan.description}</p><div className="plan-feature-rule" /><ul><li>Training access options</li><li>Support from the Apex team</li><li>Ask us about current availability</li></ul><a href="#contact" className="btn btn-plan rounded-pill">Ask about this plan <span>↗</span></a></article>)}</div></div></section>

    <section className="apex-testimonial section-pad" aria-label="Sample member story"><div className="container"><article className="member-story-card" data-reveal><div className="member-story-image" role="img" aria-label="Female athlete strength training in a gym" style={{ backgroundImage: `url(${photoUrl('photo-1532384748853-8f54a8f476e2')})` }} /><div className="member-story-copy"><div className="eyebrow dark-eyebrow">MEMBER STORY · DEMO CONTENT</div><div className="quote-mark" aria-hidden="true">“</div><blockquote>A steady routine gave me space to focus, reset and keep working toward my goals.</blockquote><p className="quote-note">Sample member story · placeholder content, not a real testimonial.</p><span className="member-story-signoff">THE APEX EXPERIENCE</span></div></article></div></section>

    <section className="apex-contact section-pad" id="contact"><div className="container contact-inner"><div><div className="eyebrow">TAKE THE FIRST STEP</div><h2>Your fitness journey<br /><em>starts here.</em></h2></div><div><p>Speak with your local Apex Fitness team about training, facilities, and membership availability.</p><a className="btn btn-gold btn-lg rounded-pill px-4" href="#membership">Explore membership <span>↗</span></a></div></div></section>

    <footer className="apex-footer"><div className="container footer-layout"><div className="footer-brand"><a href="#home" aria-label="Apex Fitness home"><BrandLockup /></a><p>Strength in every detail.</p><small>Social links and club contact details have not been configured yet.</small></div><div><strong>Discover</strong><a href="#about">About Apex</a><a href="#facilities">Facilities</a><a href="#training">Programs</a><a href="#trainers">Trainers</a></div><div><strong>Connect</strong><a href="#membership">Membership</a><a href="#contact">Contact your club</a><Link to="/login">Member access</Link></div><small className="footer-copyright">© {new Date().getFullYear()} APEX FITNESS. All rights reserved.</small></div></footer>
  </div>
}

export default LandingPage
