'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    let active = true;
    import('./stride-runtime').catch((error) => {
      console.error('Stride interactive runtime failed to load:', error);
      document.body.classList.remove('locked');
      const intro = document.querySelector('#intro');
      if (intro) intro.remove();
      document.querySelector('#nav')?.classList.add('entered');
      document.querySelector('#flavors')?.classList.add('entered');
      document.querySelector('#title')?.replaceChildren('BERRY OAT');
      document.querySelector('#range')?.classList.add('revealed');
    });
    return () => { active = false; void active; };
  }, []);

  return (
    <>
      <canvas id="gl" />
      <nav className="nav" id="nav">
        <a className="brand" href="#flavors">
          <span className="mark"><svg viewBox="0 0 40 40" fill="none"><path d="M4 28 15 14l6 8 5-7 10 13H4Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg></span>
          <span>STRIDE</span>
        </a>
        <div className="links">
          <i className="nav-highlight" />
          <a href="#flavors" className="active">Flavors</a><a href="#inside">Inside</a><a href="#shop">Shop</a><a href="#range">Range</a>
        </div>
        <div className="nav-right">
          <span className="chip sale">15% OFF</span>
          <button className="basket" id="basket" aria-label="Shopping basket">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8h16l-1.4 12H5.4L4 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg><span className="badge" id="badge">0</span>
          </button>
          <button className="first">First dibs</button>
        </div>
      </nav>

      <section id="flavors">
        <div className="reveal" /><div className="rings" /><div className="bits" id="bits" /><div className="arc" id="arc" />
        <div className="count" id="count">02</div>
        <button className="next" id="play" aria-label="Next flavour"><svg viewBox="0 0 20 20" fill="none" stroke="#1c1a1f" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10h13M11 4l6 6-6 6" /></svg></button>
        <h1 className="hero-title disp" id="title" aria-live="polite" />
        <div className="hero-sub" id="heroSub">50 G · 12 G PLANT PROTEIN · PRESSED, NOT BAKED</div>
        <button className="autoplay" id="auto" aria-pressed="true"><span className="auto-icon" /><span>AUTOPLAY</span></button>
      </section>

      <section id="inside">
        <div className="pin"><div className="in-dark" id="inDark" /><div className="frame" id="backFrame"><div className="in-num" id="inNum">01</div><div className="in-bar-box" id="inBar" /></div></div>
      </section>
      <div className="in-front" id="inFront"><div className="frame"><div className="in-head" id="inHead">REAL FOOD,<br />FIRST</div><div className="in-icons" id="stepIcons" /><div className="in-cap" id="inCap">Oats, nuts, fruit.<br />Nothing you can&apos;t say.</div><div className="storm" id="storm" /></div></div>

      <section id="shop">
        <div className="shop-head">
          <h2 className="shop-title disp"><span className="line-mask"><span>GRAB</span></span><span className="line-mask"><span>A BAG</span></span></h2>
          <div className="shop-caption">Five bold flavours. Same<br />real ingredients. Pick your<br />favourite (or try them all).</div>
        </div>
        <div className="proof-row"><span><b>12G</b> PLANT PROTEIN</span><span><b>6G</b> FIBRE</span><span><b>100%</b> PLANT BASED</span></div>
        <div className="cards" id="cards" />
      </section>

      <section id="range">
        <div className="glow" id="glow" />
        <h2 className="range-title disp"><span className="line-mask"><span>BUILD YOUR</span></span><span className="line-mask"><span><i className="num-box">3</i> PACK &amp;</span></span><span className="line-mask"><span>SAVE $1.49</span></span></h2>
        <div className="slots" id="slots" /><div className="thumbs" id="thumbs" />
        <button className="buy" id="buy" disabled><span className="buy-label">Pick 3 more</span><span className="price">$7.48</span></button>
        <p className="range-note">THREE BARS. ONE VERY GOOD WEEK. <span>WHEY-FREE · NO ARTIFICIAL SWEETENERS</span></p>
      </section>

      <div id="intro">
        <video id="introVideo" muted playsInline preload="auto"><source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261116_131908_b6239896-c077-450c-ad91-575153973fcf.mp4" type="video/mp4" /></video>
        <button className="skip" id="skip">Skip intro</button>
        <div className="stamp" id="stamp"><span className="mark"><svg viewBox="0 0 40 40" fill="none"><path d="M4 28 15 14l6 8 5-7 10 13H4Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg></span><span>STRIDE</span></div>
      </div>
    </>
  );
}
