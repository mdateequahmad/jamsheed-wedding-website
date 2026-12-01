'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX, MapPin, CalendarDays, Flower2, ChevronDown, Clock3 } from 'lucide-react';

type Particle = { id: number; x: number; y: number; dx: number; dy: number; rotate: number; scale: number; kind: 'flower' | 'petal'; duration: number; drift?: boolean };
const events = [
  { day: 17, title: 'Nikah Ceremony', weekday: 'Thursday', time: 'After Isha Prayer · 8:00 PM', place: 'Rose Max Function Hall', address: 'Pillar No. 102, Attapur, Hyderabad', map: 'https://www.google.com/maps/search/?api=1&query=Rose+Max+Function+Hall+Pillar+No+102+Attapur+Hyderabad', start: '20261217T200000', end: '20261217T220000' },
  { day: 19, title: 'Valima Reception & Dinner', weekday: 'Saturday', time: '8:30 PM onwards', place: 'Rose Max Function Hall', address: 'Pillar No. 102, Attapur, Hyderabad', map: 'https://www.google.com/maps/search/?api=1&query=Rose+Max+Function+Hall+Pillar+No+102+Attapur+Hyderabad', start: '20261219T203000', end: '20261219T233000' },
];
const calendarUrl = (e: typeof events[number]) => `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title + ' — Jamsheed Hussain Junaidy')}&dates=${e.start}/${e.end}&ctz=Asia/Kolkata&location=${encodeURIComponent(e.address)}&details=${encodeURIComponent(e.title + ' at ' + e.place + ', ' + e.address + '.')}`;
const pad = (n: number) => String(n).padStart(2, '0');

export default function Home() {
  const [taps, setTaps] = useState(0);
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);
  const [audioOn, setAudioOn] = useState(true);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const [selectedDate, setSelectedDate] = useState<number | null>(17);
  const audioRef = useRef<HTMLAudioElement>(null);
  const openingVideoRef = useRef<HTMLVideoElement>(null);
  const particleId = useRef(0);
  const heroRef = useRef<HTMLElement>(null);
  const rainStarted = useRef(false);

  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(t); }, []);
  useEffect(() => { const nodes = document.querySelectorAll('.section'); const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); nodes.forEach(node => observer.observe(node)); return () => observer.disconnect(); }, [opened]);
  const target = new Date('2026-12-17T20:00:00+05:30').getTime();
  const diff = Math.max(0, target - now);
  const countdown = { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 };
  const localTime = new Date(now);
  const clockSeconds = localTime.getSeconds();
  const clockMinutes = localTime.getMinutes() + clockSeconds / 60;
  const clockHours = (localTime.getHours() % 12) + clockMinutes / 60;

  const addParticles = useCallback((x: number, y: number, count = 18, slow = false) => {
    const fresh: Particle[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = slow ? 25 + Math.random() * 65 : 48 + Math.random() * 150;
      return { id: ++particleId.current, x, y, dx: Math.cos(angle) * distance, dy: Math.sin(angle) * distance - (slow ? 10 : 28), rotate: Math.random() * 540 - 270, scale: .55 + Math.random() * .8, kind: Math.random() > .43 ? 'flower' : 'petal', duration: slow ? 2.7 + Math.random() * 1.8 : 1.35 + Math.random() * .45, drift: slow };
    });
    setParticles(old => [...old.slice(-65), ...fresh]);
    window.setTimeout(() => setParticles(old => old.filter(p => !fresh.some(n => n.id === p.id))), slow ? 5200 : 2200);
  }, []);

  const startInvitation = useCallback(async () => {
    setTaps(3); setOpening(true);
    if (audioRef.current) { audioRef.current.volume = .72; audioRef.current.loop = true; try { await audioRef.current.play(); } catch { setAudioOn(false); } }
    requestAnimationFrame(() => { openingVideoRef.current?.play().catch(() => { setOpening(false); setOpened(true); }); });
  }, []);
  const handleJasmineTap = () => { if (opening || opened) return; const next = taps + 1; setTaps(next); if (next >= 3) void startInvitation(); };

  const scatter = (event: React.MouseEvent<HTMLElement>) => {
    if (!opened) return;
    addParticles(event.clientX, event.clientY, 22);
    if (!rainStarted.current) {
      rainStarted.current = true;
      let ticks = 0;
      const rain = window.setInterval(() => {
        const rect = heroRef.current?.getBoundingClientRect();
        if (!rect || ticks >= 9) { window.clearInterval(rain); return; }
        const x = rect.left + Math.random() * rect.width;
        const y = rect.top + Math.random() * Math.min(rect.height, window.innerHeight * .72);
        addParticles(x, y, 2 + Math.floor(Math.random() * 2), true);
        ticks++;
      }, 2600);
    }
  };
  const monthDays = useMemo(() => { const first = new Date(2026, 11, 1).getDay(); return [...Array(first).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)]; }, []);
  const selectedEvent = events.find(e => e.day === selectedDate);

  return (
    <main>
      <audio ref={audioRef} src="/assets/wedding-nasheed.mp3" preload="auto" />
      {!opened && <section className="door-screen">
        <div className="door-arch" />
        <div className="door-copy"><span className="eyebrow">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span><h1>A beautiful<br/><i>beginning</i></h1><p>An invitation to witness a blessed union.</p></div>
        <div className="bloom-row" aria-label="Tap the jasmine flowers three times">
          {[0,1,2].map(i => <button className={`bloom ${taps > i ? 'bloomed' : ''}`} key={i} onClick={handleJasmineTap} aria-label={`Jasmine bloom ${i+1}`}><img src="/assets/jasmine.svg" alt="" /></button>)}
        </div>
        <p className="tap-hint">{opening ? 'Opening your invitation…' : taps === 0 ? 'Tap the jasmine flowers to open the invitation' : taps === 1 ? 'One bloom awakened · Tap again' : 'Two blooms awakened · One more tap'}</p>
        <div className="door-bottom">JAMSHEED HUSSAIN JUNAIDY <span>✦</span> 2026</div>
      </section>}

      {opening && <div className="opening-video"><video ref={openingVideoRef} src="/assets/entrance.mp4" playsInline onEnded={() => { setOpening(false); setOpened(true); }} onError={() => { setOpening(false); setOpened(true); }} /><div className="video-caption">A celebration written by destiny</div></div>}

      {opened && <>
        <section className="hero" ref={heroRef} onClick={scatter}>
          <video className="hero-video" src="/assets/hero-loop.mp4" autoPlay muted loop playsInline />
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="eyebrow light">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
            <p className="small-caps">WITH THE BLESSINGS OF ALLAH</p>
            <h1>Jamsheed Hussain<br/><i>Junaidy</i></h1>
            <div className="ornament">✿</div>
            <p className="hero-sub">requests the honour of your gracious presence<br/>at the Nikah ceremony of their eldest son</p>
            <p className="hero-family">Eldest son of Mr. &amp; Mrs. Jaweed Hussain Junaidy<br/><span className="hero-qualification">B.Tech · Aeronautical Engineering · Founder, Firstclusive</span></p>
            <p className="hero-family">with <span className="gold">The Daughter of</span><br/>Mr. &amp; Mrs. Mohammad Mahmood Riyaz<br/><span className="hero-qualification">M.Sc. · Clinical Nutrition &amp; Dietetics</span></p>
            <button className="scatter-button" onClick={(e) => { e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); addParticles(r.left + r.width / 2, r.top + r.height / 2, 24); if (!rainStarted.current) { rainStarted.current = true; let n=0; const id=window.setInterval(()=>{ const b=heroRef.current?.getBoundingClientRect(); if(!b || n++>=9){window.clearInterval(id);return;} addParticles(b.left+Math.random()*b.width,b.top+Math.random()*Math.min(b.height,innerHeight*.7),2+Math.floor(Math.random()*2),true);},2600); } }}><Flower2 size={16}/> Scatter the jasmine</button>
            <span className="scroll-note">SCROLL TO DISCOVER <ChevronDown size={15}/></span>
          </div>
          {particles.map(p => <img key={p.id} className={`petal-particle ${p.kind === 'flower' ? 'flower-particle' : ''} ${p.drift ? 'rain-particle' : ''}`} src={p.kind === 'flower' ? '/assets/jasmine.svg' : '/assets/petal.svg'} alt="" style={{ left: p.x, top: p.y, '--dx': `${p.dx}px`, '--dy': `${p.dy}px`, '--rot': `${p.rotate}deg`, '--scale': p.scale, '--duration': `${p.duration}s` } as React.CSSProperties} />)}
          <div className="hero-audio"><button onClick={(e) => { e.stopPropagation(); if (!audioRef.current) return; if (audioOn) audioRef.current.pause(); else audioRef.current.play().catch(()=>{}); setAudioOn(!audioOn); }} aria-label="Toggle Nasheed">{audioOn ? <Volume2/> : <VolumeX/>}</button></div>
        </section>

        <section className="blessing section" id="blessing">
          <span className="eyebrow">WITH ALLAH'S BLESSING</span><div className="flower-rule">✿</div>
          <h2>A story scented<br/><i>with jasmine</i></h2>
          <p className="arabic">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
          <p className="translation">“And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them and He has placed between you love and mercy.”</p>
          <p className="source">— SURAH AR-RUM (30:21) —</p>
          <div className="fine-line"/><p className="blessing-note">May Allah (SWT) bless the couple, surround them with good health and happiness, and shower His blessings upon them as they begin their new journey together. Ameen.</p><p className="remembrance">In fond remembrance of the groom’s beloved grandfathers<br/><strong>Late Hazrat Khursheed Junaidy Saahab</strong><span>&amp;</span><strong>Late Hazrat Altaf Hussain Junaidy Saahab</strong></p>
        </section>

        <section className="countdown section">
          <span className="eyebrow">THE SUN COUNTS THE DAYS FOR US</span><h2>Until the <i>celebration</i></h2>
          <div className="live-clock" aria-label={`Current local time ${localTime.toLocaleTimeString()}`}>
            <div className="clock-face"><div className="clock-ticks">{Array.from({length:12},(_,i)=><span key={i} style={{transform:`rotate(${i*30}deg) translateY(-91px) rotate(${-i*30}deg)`}}>{i===0?'XII':i===3?'III':i===6?'VI':i===9?'IX':['','I','II','','IV','V','','VII','VIII','','X','XI'][i]}</span>)}</div><i className="clock-hand hour-hand" style={{transform:`translateX(-50%) rotate(${clockHours*30}deg)`}}/><i className="clock-hand minute-hand" style={{transform:`translateX(-50%) rotate(${clockMinutes*6}deg)`}}/><i className="clock-hand second-hand" style={{transform:`translateX(-50%) rotate(${clockSeconds*6}deg)`}}/><i className="clock-pin"/></div>
            <span className="clock-time"><Clock3 size={13}/>{localTime.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true})}</span>
          </div>
          <div className="count-grid">{Object.entries(countdown).map(([k,v]) => <div className="count-cell" key={k}><strong>{pad(v)}</strong><span>{k}</span></div>)}</div>
          <p className="roman-date">XVII · XII · MMXXVI</p><p className="muted">Thursday · 17 December 2026 · 8:00 PM IST</p>
        </section>

        <section className="reminders section">
          <span className="eyebrow">FOR OUR BELOVED GUESTS</span><h2>Kind <i>Reminders</i></h2>
          <div className="reminder-card"><span className="mini-flower">✿</span><h3>An Important Note</h3><h4>Little Ones Are Most Welcome</h4><p>We look forward to celebrating with you and your little ones.</p></div>
          <ul className="reminder-list"><li>Kindly arrive ahead of the scheduled ceremony time.</li><li>We look forward to seeing you in your finest festive attire.</li><li>Your prayers and presence are our greatest blessing.</li></ul>
          <div className="calendar-card"><div className="calendar-head"><span>IN SHA ALLAH</span><h3>December <i>2026</i></h3><p>SAVE THE DATE ✿</p></div><div className="calendar-grid">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><b key={d}>{d}</b>)}{monthDays.map((d,i)=>d ? <button key={i} className={`${d===17?'nikah-day':''} ${d===19?'valima-day':''} ${selectedDate===d?'selected-day':''}`} onClick={()=>setSelectedDate(d)}>{d}</button> : <span key={i}/>)}</div><div className="calendar-legend"><span><i className="dot nikah-dot"/> Nikah · 17</span><span><i className="dot valima-dot"/> Valima · 19</span></div>
            {selectedEvent && <div className="event-detail"><span className="eyebrow">{selectedEvent.weekday.toUpperCase()} · DECEMBER {selectedEvent.day}</span><h4>{selectedEvent.title}</h4><p>{selectedEvent.time}</p><p>{selectedEvent.place}<br/>{selectedEvent.address}</p><a className="text-link" href={calendarUrl(selectedEvent)} target="_blank" rel="noreferrer"><CalendarDays size={15}/> Add to Google Calendar</a></div>}
          </div>
        </section>

        <section className="venues section"><span className="eyebrow">WHERE WE WILL MEET</span><h2>Date <i>&amp; Venue</i></h2>
          {events.map(e=><article className="venue-card" key={e.day}><div className="venue-date"><span>{e.weekday}</span><strong>{e.day}</strong><small>DECEMBER 2026</small></div><div className="venue-info"><span className="eyebrow">{e.title.toUpperCase()}</span><h3>{e.time}</h3><p><b>{e.place}</b><br/>{e.address}</p><a className="text-link" href={e.map} target="_blank" rel="noreferrer"><MapPin size={15}/> View location on map</a><a className="text-link" href={calendarUrl(e)} target="_blank" rel="noreferrer"><CalendarDays size={15}/> Add to Google Calendar</a></div></article>)}
        </section>

        <section className="compliments section"><span className="eyebrow">WITH BEST COMPLIMENTS FROM</span><h2>With love <i>&amp; good wishes</i></h2><div className="compliment-names"><h3>DR. YAHIYA HUSSAIN JUNAIDY</h3><span>✤</span><h3>DR. KHIZER HUSSAIN JUNAIDY</h3><p>ET AL.</p></div></section>

        <section className="duas section"><span className="eyebrow">PRAYERS &amp; BLESSINGS</span><h2>Duas for the <i>newlyweds</i> ✿</h2>
          <article className="dua-card"><span className="eyebrow">PROPHETIC SUNNAH DUA</span><p className="arabic">بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p><p className="transliteration">“Bārak-Allāhu laka, wa bāraka 'alayka, wa jama'a baynakumā fī khayr”</p><p>“May Allah bless you, shower His blessings upon you, and unite you both in goodness and happiness.”</p><small>— SUNAN ABI DAWUD</small></article>
          <article className="dua-card"><span className="eyebrow">QURANIC BLESSING · SURAH AL-FURQAN (25:74)</span><p className="arabic">رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا</p><p className="transliteration">“Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata a'yunin waj'alnā lil-muttaqīna imāmā”</p><p>“Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us an example for the righteous.”</p><small>— HOLY QURAN 25:74</small></article>
          <article className="dua-card"><span className="eyebrow">DIVINE HARMONY · SURAH AR-RUM (30:21)</span><p className="arabic">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p><p>“And of His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them, and He placed between you love and mercy.”</p><small>— HOLY QURAN 30:21</small></article>
        </section>
        <footer><div className="footer-flower">✿</div><p>May your presence bring joy and your prayers bring barakah.</p><span>WITH BEST COMPLIMENTS FROM</span><strong>DR. YAHIYA HUSSAIN JUNAIDY <i>&amp;</i> DR. KHIZER HUSSAIN JUNAIDY</strong><small>JAMSHEED HUSSAIN JUNAIDY · 2026</small></footer>
      </>}
    </main>
  );
}
