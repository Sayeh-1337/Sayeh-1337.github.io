"""Generate static HTML using only the Python standard library."""
from pathlib import Path
from html import escape as e
import json
import content as c

src = Path(__file__).resolve().parent
root = src.parent
url = 'https://sayeh-1337.github.io/'
email = 'mu.elsayeh@gmail.com'
github = 'https://github.com/Sayeh-1337'
linkedin = 'https://linkedin.com/in/muhammad-elsayeh-ph-d-76b52529'
toptal = 'https://www.toptal.com/developers/resume/muhammad-mahmoud-sayed-el-sayeh#NR7YAb'
title = c.name + ' | AI Security, Agentic AI & Cybersecurity Engineering'
description = 'AI and cybersecurity engineering leader specializing in agentic AI, application security, DevSecOps, industrial cybersecurity and applied scientific research.'
schema = {'@context':'https://schema.org','@type':'Person','name':'Muhammad El-Sayeh','honorificSuffix':'Ph.D.','url':url,'description':description,'sameAs':[github,linkedin,toptal.split('#')[0]],'email':'mailto:'+email}
nav = dict(about='About', expertise='Expertise', work='Featured Work', research='Research', experience='Experience', publications='Publications', contact='Contact')
paths = {
    'down':'M12 4v15m-6-6 6 6 6-6',
    'download':'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
    'out':'M5 19 19 5M6 5h13v13',
    'mail':'M2 5h20v14H2zM2 5l10 8L22 5',
}
def icon(key):
    return f'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="{paths[key]}"/></svg>'

def link(href,label,key='',cls=''):
    attr = ' download' if key=='download' else ''
    return f'<a href="{e(href)}" class="{cls}"{attr}>{e(label)}{icon(key) if key else ""}</a>'

cv = link('Muhammad_El_Sayeh_CV.pdf','Download CV','download','btn')
game = '<a class="btn game-link" href="game.html"><svg width="22" height="18" viewBox="0 0 24 20" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="M7 4h10q4 0 5 11 0 5-6-1H8q-6 6-6 1Q3 4 7 4ZM5 9h6M8 6v6m7-2h2m0-2h2"/></svg>Play my journey</a>'
social = link(github,'GitHub','out') + link(linkedin,'LinkedIn','out') + link(toptal,'Toptal','out')
def heading(key,label):
    return f'<div class="heading"><span class="kicker">{list(nav).index(key)+1:02}</span><h2>{e(label)}</h2></div>'

def listing(lines):
    return '<ul>'+''.join(f'<li>{e(x)}</li>' for x in lines)+'</ul>'

def card(title,body,tag=''):
    return f'<article><small>{e(tag)}</small><h3>{e(title)}</h3><p>{e(body)}</p></article>'

def project(row):
    org,name,problem,contribution,approach,outcome,tools,status = map(e,row)
    details = ''.join(f'<dt>{k}</dt><dd>{v}</dd>' for k,v in [('My contribution',contribution),('Approach',approach),('Outcome',outcome),('Tools and methods',tools),('Status',status)])
    return f"""<article><small>{org}</small><h3>{name}</h3><p>{problem}</p>
    <details><summary>Case study</summary><dl>{details}</dl></details></article>"""

def job(row):
    date,org,title,body = map(e,row)
    progression = listing(c.gsk) if org=='GlaxoSmithKline' else ''
    return f'<article class="row"><small>{date}</small><div><h3>{org}</h3><b>{title}</b><p>{body}</p>{progression}</div></article>'

def paper(row):
    year,title,venue,doi = row
    return f'<article class="row"><small>{year}</small><div><h4>{link("https://doi.org/"+doi,title,"out")}</h4><p>{e(venue)}</p></div></article>'

html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(description)}">
<link rel="canonical" href="{url}">
<link rel="icon" href="mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="motion.css">
<meta name="theme-color" content="#08131d">
<meta property="og:type" content="profile">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(description)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{url}share.png">
<meta property="og:image:alt" content="{e(c.name)} — {e(c.role)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(schema)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<canvas id="orbit" aria-hidden="true"></canvas>
<dialog id="arrival" aria-label="Muhammad El-Sayeh's interactive business card">
  <div class="splash" aria-hidden="true">
    <div class="scanner"><img src="mark.svg" width="68" height="68" alt=""></div>
    <div>MU<span>SA</span> <i>/</i> 1337</div>
    <div class="sweep"></div>
  </div>
  <div class="stage">
    <div class="deck">
      <button class="identity" aria-label="Open Muhammad El-Sayeh’s portfolio" autofocus>
        <span class="face front" aria-hidden="true">
          <span class="serial"><img src="mark.svg" alt=""> SAYEH / 1337</span>
          <span class="signature">Muhammad<br>El-Sayeh<sup> Ph.D.</sup></span>
          <span class="specialty">AI &amp; Cybersecurity<br>Engineering Leader</span>
          <span class="trace"></span>
        </span>
        <span class="face reverse" aria-hidden="true">
          <img class="crest" src="serpents.svg" alt="">
          <span class="code"><img src="portfolio-qr.png" alt="">sayeh-1337.github.io</span>
        </span>
      </button>
    </div>
    <div class="controls">
      <button id="flip" aria-pressed="false">Flip card <span aria-hidden="true">↻</span></button>
      <button id="enter" class="primary">Open portfolio <span aria-hidden="true">↗</span></button>
      {game}
    </div>
  </div>
  <button id="bypass">Skip intro</button>
</dialog>
<header><div class="wrap bar">
<a class="brand" href="#main"><img width="38" height="38" src="mark.svg" alt="">El-Sayeh</a>
<nav id="links" aria-label="Main">{''.join(link('#'+k,v) for k,v in nav.items())}</nav>
{cv}<button hidden aria-expanded="false" aria-controls="links">Menu</button>
</div></header>
<main id="main">
<div class="hero"><div class="wrap">
<img class="art" src="field.svg" alt="" width="600" height="600" fetchpriority="high">
<div class="intro">
<div class="kicker">Agentic AI <i>·</i> AI Security <i>·</i> Application&nbsp;Security<br>Cyber&#8209;Physical Systems <i>·</i> Applied&nbsp;Research</div>
<h1>Muhammad El-Sayeh<span>, Ph.D.</span></h1>
<p class="role">{e(c.role)}</p>
<p class="lead">{e(c.intro)}</p>
<div class="actions">{link('#work','Explore My Work','down','btn primary')}{cv}{game}{link('#contact','Contact Me','mail')}</div>
<div class="social">{social}{link('#publications','Publications','down')}</div>
<div class="effects" hidden><button id="replay">View 3D card</button><button id="motion">Pause motion</button></div>
<div class="print-contact">{link("mailto:"+email,email)} &middot; {link(url,url)} &middot; {link(github,"GitHub")} &middot; {link(linkedin,"LinkedIn")} &middot; {link(toptal,"Toptal")}</div>
</div></div></div>
<div class="wrap">
<section id="about">{heading('about','Executive summary')}
<div class="bio"><div>{''.join('<p>'+e(x)+'</p>' for x in c.about)}</div>
{(src/'badge.html').read_text(encoding='utf8').replace('<img ', '<img loading="lazy" ')}</div>
<div class="impact"><h3>Selected impact</h3>{''.join(link('#case-'+str(i),label,'down') for i,label in [(1,'Separated AI review and coding permissions'),(5,'Assessed three wallet clients with SAST and DAST'),(6,'Integrated security into equipment acceptance')])}</div>
</section>
<section id="expertise">{heading('expertise','Core expertise')}
<div class="grid">{''.join(card(t,b,f'{i:02}') for i,(t,b) in enumerate(c.domains,1))}</div></section>
<section id="work">{heading('work','Featured engineering work')}
<div class="grid pairs">{''.join(project(x).replace('<article>',f'<article id="case-{i}">') for i,x in enumerate(c.projects,1))}</div></section>
<section id="research">{heading('research','Research & innovation')}
<div class="grid">{''.join(card(t,b,s) for t,s,b in c.research)}</div>
<h3 class="sub">Open source</h3><div class="grid">{''.join('<article><h4>'+link(github+'/'+t,t,'out')+'</h4><p>'+e(b)+'</p></article>' for t,b in c.repos)}</div></section>
<section id="experience">{heading('experience','Professional experience')}
{''.join(map(job,c.jobs))}
<h3 class="sub">Academic experience</h3>{''.join(map(job,c.academic))}</section>
<section id="publications">{heading('publications','Publications')}
<h3 class="sub">Peer-reviewed journal articles</h3>{''.join(map(paper,c.journal))}
<h3 class="sub">Conference publications</h3>{''.join(map(paper,c.conference))}
{("<h3 class=sub>Patents</h3>" + listing(c.patents)) if c.patents else ""}
<div class="credentials"><h2>Education & credentials</h2><div class="grid pairs">{''.join('<article><h3>'+e(t)+'</h3>'+listing(items)+'</article>' for t,items in c.credentials.items() if items)}</div></div></section>
<section id="contact">{heading('contact','Contact')}
<p>For engineering leadership, consulting or research collaborations, get in touch.</p>
<div class="actions">{link('mailto:'+email,email,'mail','btn primary')}{cv}</div><div class="social">{social}{link('#main','Back to top')}</div></section>
</div></main>
<script src="navigation.js"></script>
<script src="motion.js"></script>
</body></html>
"""
(root/'index.html').write_text(html,encoding='utf8')
