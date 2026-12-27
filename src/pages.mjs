/* ---------- мелкие детали ---------- */
const icon = (name, w, h = w, cls = '') =>
  `<img class="ic ${cls}" src="assets/icons/${name}.svg" alt="" style="--w:${w};--h:${h}">`;
const arr = '<i class="arr" aria-hidden="true"></i>';
const btn = (text, href, { line = false, ico = 'arrow', cls = '' } = {}) => {
  const icons = {
    arrow: [icon(line ? 'arrow-green' : 'arrow-dark', 34), icon('arrow-dark', 34)],
    ticket: [icon(line ? 'ticket' : 'ticket-dark', 32, 26), icon('ticket-dark', 32, 26)],
    mic: [icon('mic', 23, 32), icon('mic', 23, 32, 'dark')],
  }[ico];
  const inner = `<span class="cap">${text}</span><span class="swap">${line ? icons.join('') : icons[0]}</span>`;
  return href
    ? `<a class="btn ${line ? 'line' : ''} ${cls}" href="${href}">${inner}</a>`
    : `<button class="btn ${line ? 'line' : ''} ${cls}" type="submit">${inner}</button>`;
};
const item = (title, text = '', tag = 'h3') =>
  `<li class="item">${arr}<div><${tag} class="cap">${title}</${tag}>${text ? `<p>${text}</p>` : ''}</div></li>`;
const loop = (html, n = 8) => `<div class="run">${Array(n).fill(html).join('')}</div>`;
const ribbon = (tag, cls = '') =>
  `<div class="ribbon ${cls}" aria-hidden="true">${loop(`<span>${tag}</span>`, 12)}</div>`;

/* ---------- общие блоки ---------- */
const nav = [['index', 'Home'], ['events', 'Events'], ['schedule', 'Schedule'], ['about', 'About'], ['tickets', 'Tickets'], ['contact', 'Contact']];
const footNav = [['index', 'Home'], ['about', 'About'], ['services', 'Services'], ['blog', 'Blog'], ['events', 'Events'], ['tickets', 'Tickets'], ['speakers', 'Speakers'], ['schedule', 'Schedule'], ['contact', 'Contact']];
const links = (list, cur) => list.map(([f, t]) =>
  `<a href="${f}.html"${f === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('');

const header = (cur) => `
<header class="header">
  <a class="logo" href="index.html" aria-label="GazeFlow — home">${icon('logo-mark', 19, 18)}${icon('logo-text', 111.69, 14.43)}</a>
  <nav class="nav" aria-label="Main">${links(nav, cur)}</nav>
  <a class="register" href="tickets.html"><span class="cap">Register</span>${icon('arrow-small', 15.4)}</a>
  <button class="burger" type="button" aria-label="Open menu" aria-haspopup="dialog">${icon('menu', 30, 34)}</button>
</header>`;

const menu = (cur) => `
<dialog class="menu" aria-label="Menu">
  <button class="menu-close" type="button" aria-label="Close menu">×</button>
  <nav aria-label="Mobile">${links(footNav, cur)}</nav>
</dialog>`;

const social = [['youtube', 'https://www.youtube.com/'], ['instagram', 'https://www.instagram.com/'], ['twitter', 'https://x.com/'], ['facebook', 'https://www.facebook.com/'], ['linkedin', 'https://www.linkedin.com/']];
const newsletter = `
<section class="mail" aria-labelledby="mail-title">
  <img class="mail-head" src="assets/img/head.webp" alt="" loading="lazy">
  <p class="slice top" aria-hidden="true"><span class="cap">Don't miss a thing!</span></p>
  <form class="mail-form" data-form="Newsletter"><span hidden><input name="website" tabindex="-1" autocomplete="off"></span>
    <h2 class="cap" id="mail-title">Sign up to our newsletter</h2>
    <div class="mail-field">
      <input type="email" name="email" required autocomplete="email" placeholder="Enter your e-mail" aria-label="E-mail">
      <button type="submit">Submit</button>
    </div>
    <p class="form-note" role="status"></p>
  </form>
  <p class="slice bottom" aria-hidden="true"><span class="cap">Don't miss a thing!</span></p>
</section>`;
const footer = (cur) => `
<footer class="footer">
  <div class="foot-brand">
    <a class="foot-logo" href="index.html" aria-label="GazeFlow — home"><img src="assets/icons/flogo-mark.svg" alt=""><img src="assets/icons/flogo-text.svg" alt=""></a>
    <div class="social">${social.map(([n, u]) => `<a href="${u}" aria-label="${n}">${icon(n, 24)}</a>`).join('')}</div>
  </div>
  <nav class="foot-nav" aria-label="Footer">${links(footNav, cur)}</nav>
</footer>`;

const pageTitle = (title, text, shape) => `
<section class="ptitle ptitle-${shape}">
  <img class="shape" src="assets/img/shape-${shape}.webp" alt="">
  <h1 class="cap">${title}</h1>
  <p>${text}</p>
</section>`;

const divider = (title, { sub = '', cls = '', tag = 'h2' } = {}) => `
<div class="divider ${cls}">
  <span class="stripes" aria-hidden="true"></span>
  <div class="divider-t">${arr}<${tag} class="cap">${title}</${tag}>${sub}</div>
  <span class="bar" aria-hidden="true"></span>
</div>`;
const date = (d) => `<p class="date">${d}</p>`;
const days = [['Day 01', '16th March, 2023'], ['Day 02', '17th March, 2023'], ['Day 03', '18th March, 2023']];

const slots = [
  ['The Modern Engineering Methods', '12:00 AM - 03:00 PM', 'Club Media Hip Main Stage', 'conference marketing'],
  ['Responsive Web Applications', '03:00 PM - 03:30 PM', 'Harmony Bookworms Club', 'meetups'],
  ['The Modern Engineering Methods', '12:00 AM - 03:00 PM', 'Club Media Hip Main Stage', 'conference events'],
  ['The Modern Engineering Methods', '12:00 AM - 03:00 PM', 'Harmony Bookworms Club', 'events meetups'],
];
const table = (openLast = false) => `<div class="table">${slots.map(([t, time, place, cat], i) => `
  <details class="slot" data-cat="${cat}"${openLast && i === 3 ? ' open' : ''}>
    <summary>
      <span class="who">Jeff Robins (Artist Engineering)</span>
      <span class="slot-t">${t}</span><span class="time">${time}</span><span class="place">${place}</span>
      <span class="toggle">${icon('arrow-row', 34)}${icon('arrow-up', 32)}</span>
    </summary>
    <div class="slot-body">
      <p>Welcome to our event schedule! We are delighted to present a lineup of exciting and engaging events designed to entertain, educate, and inspire. Whether you're interested in attending conferences, workshops.</p>
      ${btn('Buy ticket', 'tickets.html', { line: true, ico: 'ticket' })}
      <div class="hash" aria-hidden="true">${loop('<span>#business</span><span>#growth</span><span>#market</span>', 6)}</div>
    </div>
  </details>`).join('')}</div>`;

const people = {
  main: [['Tony Hawk', 'Attorney, Author, Entrepreneur and Family Law Expert'], ['Valery Smith', 'Vice President of Marketing'], ['John Davis', 'Head Engineering Dell, Law expert'], ['Christian Miller', 'Chief Research Officer &amp; Web Technologist'], ['Mattew Wilson', 'Event Manager &amp; Head of Edelman Montreal']],
  one: [['Vanessa Bale', 'Managing Director of Speakers Corner'], ['Cortney Smith', 'Founder of iD8 &amp; innov8 and Former Head of Innovation'], ['Daniel Grew', 'Member of the U.S. Armed Forces'], ['Valery Devis', 'CEO of StoryBrand'], ['Greg Miller', 'VP Programs &amp; Event Operations, Leadercast']],
  three: [['Alex Williams', 'Board President of IASB'], ['Emilia Walker', 'Water Environment Federation'], ['Tom Lewis', 'President, Bobrow Associates, Inc.'], ['Brayan Allen', 'Attorney at Law, Howe &amp; Hutton, Ltd'], ['David Scott', 'VP Professional Connexity, Velvet Chainsaw Consulting']],
};
const names = (list) => `<ul class="names">${list.map(([n, r]) =>
  `<li>${arr}<h3 class="cap">${n}</h3><p>${r}</p></li>`).join('')}</ul>`;
const photo = (n) => `<img class="sp-photo" src="assets/img/speakers-${n}.webp" alt="" loading="lazy" width="652" height="880">`;
const speakers = `
<section class="speakers">
  <h2 class="cap"><span class="hl"><span class="cap">Event</span></span> <span class="cap">Speakers</span></h2>
  <div class="sp-grid">
    <p class="sp-text">Speakers have been carefully selected to share their knowledge, insights, and experiences, offering valuable perspectives on various topics.</p>
    ${photo(1)}${names(people.main)}
  </div>
</section>`;

const prices = { Basic: 100, Standard: 120, Premium: 140 };
const pricing = (word) => `
<section class="pricing${word === 'Policies' ? ' policies' : ''}">
  <h2><span class="outline cap">Explore</span> <span class="price-h"><span class="cap">${word}</span> <span class="hl"><span class="cap">Pricing</span></span></span></h2>
  ${Object.keys(prices).map((n, i) => `
  <article class="ticket${i === 1 ? ' hot' : ''}" aria-label="${n} ticket">
    <div class="ticket-name" aria-hidden="true">${loop(`<span class="cap">${n} Ticket</span>${arr}`, 10)}</div>
    <ul class="perks"><li><b>01.</b> One catered lunch</li><li><b>02.</b> Afternoon snacks</li><li><b>03.</b> Fun swag</li><li><b>04.</b> Entrance Afterparty</li></ul>
    <p class="price cap">$${prices[n]}</p>
    ${i === 1 ? '<p class="popular cap">most popular</p>' : ''}
    ${btn('Buy ticket', `checkout.html?ticket=${n.toLowerCase()}`, { line: true, ico: 'ticket' })}
  </article>`).join('')}
</section>`;

/* ---------- статьи: заголовок карточки → страница article-*.html ---------- */
const articles = [
  { file: 'article-social-media', img: 1, tag: '#events', title: 'Using Social Media To Increase In Conference',
    lead: 'Social media works best for a conference when it starts long before the doors open and keeps going after they close.',
    parts: [
      ['Start before the program is final', 'Announce the date, the city and the main theme first. Early followers become the audience for every later update: speakers, sessions and ticket releases.'],
      ['Give speakers something to share', 'Prepare a short text, a portrait card and a link for each speaker. A personal post from a speaker usually feels more relevant to their audience than a post from the event account.'],
      ['Use one hashtag', 'Pick a short hashtag, check that nobody else is using it, and show it on badges, slides and screens. It keeps photos, questions and feedback in one place.'],
      ['Keep the conversation going', 'Publish recordings, quotes and photos in the weeks after the event. This is also the best moment to open the waiting list for the next one.'],
    ] },
  { file: 'article-business-conference', img: 2, tag: '#conference', title: 'Professionally Support Business Conference',
    lead: 'Guests rarely notice good support, but they always notice when it is missing. Here is what to settle in advance.',
    parts: [
      ['Agree on one goal', 'Decide what the conference is for: new contacts, training or a product launch. The format, the length of the breaks and the seating plan all follow from that decision.'],
      ['Plan the day by the minute', 'Write a run sheet with a time, a place and a responsible person for every step. Add spare time after the longest sessions, because they are the ones that run over.'],
      ['Rehearse the technical part', 'Test microphones, slides and connection in the real room with the real files. Keep a backup laptop and a printed copy of the schedule at the desk.'],
      ['Collect feedback on the spot', 'Ask two or three short questions before people leave. Answers given the same day are more precise than a long survey sent a week later.'],
    ] },
  { file: 'article-digital-portfolio', img: 2, tag: '#news', title: 'How to create a creative online digital portfolio',
    lead: 'A portfolio is not an archive. It is a short, clear answer to one question: what is it like to work with you?',
    parts: [
      ['Choose fewer projects', 'Show the work you want to do more of. A few projects with a clear story say more than a long gallery without explanations.'],
      ['Explain your part', 'For each project describe the task, what exactly you did and what came out of it. If you worked in a team, name your own role.'],
      ['Make the site part of the work', 'Speed, mobile layout and small interactions are seen before any text is read. Treat the portfolio itself as one of the projects.'],
      ['Make contact easy', 'Put an e-mail or a form where it is visible from every page, and say what kind of work you are open to.'],
    ] },
];
const newsCard = (n, tag, title, { text = '', cat = '', color = false } = {}) => `
<article class="news-card"${cat ? ` data-cat="${cat}"` : ''}>
  <div class="news-img"><img src="assets/img/blog-${n}.webp" alt="" loading="lazy" width="1234" height="1234">${color ? `<img class="tint" src="assets/img/blog-${n}-color.webp" alt="" loading="lazy" width="1234" height="1234">` : ''}${ribbon(tag, 'a')}${ribbon(tag, 'b')}</div>
  ${text ? '<p class="by">Jeff Robins <span>(Artist Engineering)</span></p>' : ''}
  <div class="news-t"><h3 class="cap"><a class="card-link" href="${articles.find((a) => a.title === title).file}.html">${title}</a></h3>${arr}</div>
  ${text ? `<p class="news-text">${text}</p><p class="meta"><span>June 22, 2023</span><span>7 min read</span></p>` : ''}
</article>`;
const post = (n) => n % 2
  ? newsCard(n, '#events', 'Using Social Media To Increase In Conference', { cat: 'events marketing', text: 'Capitalize on low-hanging fruit to identify a ballpark value-added matrix digital and collaborative projects.' })
  : newsCard(n, '#conference', 'Professionally Support Business Conference', { cat: 'conference', text: 'Strategies on low-hanging fruit to identify a ballpark value added activity the value.' });

const faqs = [
  ['What does an event agency do?', 'An event agency is a professional service provider that specializes in planning, organizing, and executing various types of events. They handle all aspects of event management, including venue selection, logistics, catering, audiovisual production, marketing, and more.'],
  ['Why should I hire an event agency?', 'An agency brings experience, supplier contacts and a dedicated team, so you can focus on your guests while the planning, logistics and production are taken care of.'],
  ['What types of events can an agency handle?', 'Conferences, meetups, workshops, festivals, corporate events and brand activations, from small sessions to large multi-day programs.'],
  ['How much does it cost to hire event agency?', 'The cost depends on the format, number of guests, venue and level of production. Send us a request and we will prepare an estimate for your event.'],
  ['How to choose the event agency for event?', 'Look at past projects of a similar scale, ask who will run your event day to day, and compare what is included in each proposal.'],
];
const faq = `
<section class="faq">
  <h2><span class="compact cap">You have questions.</span> <span class="faq-h2"><span class="cap">We have</span> <span class="hl"><span class="cap">answers.</span></span></span></h2>
  <img class="faq-shape" src="assets/img/shape-faq.webp" alt="" loading="lazy">
  <div class="faq-list">${faqs.map(([q, a], i) => `
    <details name="faq"${i ? '' : ' open'}><summary><h3 class="cap">${q}</h3><span class="toggle">${icon('arrow-row', 34)}${icon('arrow-up', 32)}</span></summary><p>${a}</p></details>`).join('')}
    ${btn('Any questions?', 'contact.html')}
  </div>
</section>`;

const booked = `
<section class="booked">
  <h2 class="compact"><span class="hl"><span class="cap">Haven't booked</span></span>${icon('cross', 44, 62, 'x')}<span class="cap seat">your seat yet?</span> <span class="cap now">get ticket now.${icon('circle-now', 206, 136, 'circle')}</span></h2>
  ${btn('Buy your ticket', 'tickets.html')}
</section>`;

/* ---------- страницы ---------- */
const home = `
<div class="intro">
  <div class="robot"><div class="robot-track"><img class="portrait" src="assets/img/hero.webp" alt="" fetchpriority="high"></div></div>
  <section class="hero">
    <h1 class="cap"><span>Events, Meetups &amp;</span> <span>Conferences</span></h1>
    <p>We are a full service international event planning and design studio based in United States. Global clients seek our services to plan, design, and produce their special events, not only in USA, but all over the world.</p>
    <div class="hero-btns">${btn('Buy your ticket', 'tickets.html')}<a class="explore" href="events.html">${icon('globe', 31)}Explore event</a></div>
    <ul class="stats"><li><b>11,500+</b>attendees</li><li><b>100+</b>speakers</li><li><b>200+</b>sessions</li><li><b>8hr</b>workshops</li></ul>
  </section>
  <section class="agency-intro">
    <h2><span class="compact cap g0">GatherFlow is an</span> <span class="hl g1"><span class="cap">independent</span></span> <span class="hl g1 g1b"><span class="cap">experiential</span></span> <span class="hl g2"><span class="cap">agency providing</span></span></h2>
    <p>event management, and logistics services to brands across the globe.</p>
    <ul class="mini">${item('New people', 'Topics are most important to strive audience mind,')}${item('Great speakers', 'The right keynote speaker something special to your event.')}</ul>
  </section>
</div>
<section class="home-schedule">
  <div class="sch-title"><h2><span class="cap">Event</span> <span class="cap">Schedules</span></h2>
  <p>Our event schedule features an impressive lineup of keynote speakers, thought-provoking panel discussions, interactive workshops, networking opportunities, and much more.</p></div>
  <a class="viewall" href="schedule.html">View all schedule ${icon('arrow-tiny', 13)}</a>
  <div class="day"><div class="day-t">${arr}<h3 class="cap">Day 01</h3></div>${table()}</div>
</section>
${speakers}
<section class="prepare">
  <h2 class="compact"><span class="hl"><span class="cap">Prepare to be</span></span><span class="hl"><span class="cap">inspired, informed,</span></span>
  <span class="p2"><span class="cap">and motivated</span> <span class="cap as">as these</span>${icon('underline', 556, 10, 'under')}</span>
  <span class="p3"><span class="cap">accomplished</span> <span class="cap">individuals</span></span>
  <span class="p4">${icon('cross', 44, 62, 'x')}<span class="cap">take the stage.</span>${icon('circle', 207, 136, 'circle')}</span></h2>
  ${btn('Get started', 'contact.html')}
</section>
<section class="attend">
  <h2><span class="hl"><span class="cap">Why should</span></span> <span class="att2"><span class="cap">attend</span> <span class="hl"><span class="cap">conference</span></span></span></h2>
  <ul class="items">${item('Learning', "The process of acquiring knowledge and understanding through experiences and events that occur in one's life.")}${item('Networking', 'Determine what you want to achieve through networking at the event. It could be meeting specific individuals.')}${item('Business Practical', 'Event businesses are practical ventures that involve planning, organizing, and executing various types of events.')}</ul>
  <img class="attend-img" src="assets/img/attend.webp" alt="" loading="lazy">
</section>
<section class="futures">
  <div class="motif" aria-hidden="true"><img src="assets/icons/wave.svg" alt=""><img src="assets/icons/wave.svg" alt=""><img src="assets/icons/wire.svg" alt=""></div>
  <h2><span class="cap">The</span> <span class="hl"><span class="cap">futures</span></span></h2>
  <ul class="items">${item('Visionary Speaker', 'We have gathered some of the most influential and forward-thinking individuals to share their ideas.')}${item('Worldwide Events', 'Consider enrolling in a university, college, or vocational school to pursue a degree or in a field of interest.')}${item('Help Find Your Tribe', 'Many events have dedicated hashtags or social media groups where attendees can connect the event.')}</ul>
</section>
${pricing('Event')}
<section class="home-news">
  <h2><span class="cap">Latest</span> <span class="hl"><span class="cap">news</span></span></h2>
  <div class="news-grid">${newsCard(1, '#conference', 'Professionally Support Business Conference', { color: true })}${newsCard(2, '#news', 'How to create a creative online digital portfolio', { color: true })}</div>
</section>`;

const talks = ['Tech Talks: Exploring the Latest Trends and Technology', 'Leadership Excellence Conference: Inspiring Visionary Leaders', 'Sustainability Symposium: Creating a Greener Tomorrow'];
const talkTags = [['#conference', '#robots', '#tech'], ['#science', '#robots', '#tech'], ['#science', '#robots', '#tech']];
const events = pageTitle('Events', 'Here you will find an exciting array of upcoming events that cater to a wide range of interests.', 'events')
  + days.map(([d, dt], k) => `
<section class="ev-day">${divider(d, { sub: date(dt) })}
  <div class="ev-list">${talks.map((t, i) => `
    <article class="ev${k + i ? '' : ' on'}">
      <div class="ev-img"><img src="assets/img/event-${k * 3 + i + 1}.webp" alt="" ${k ? 'loading="lazy" ' : ''}width="1236" height="840">${ribbon(talkTags[k][i])}</div>
      <div class="ev-info"><p class="by">Jeff Robins <span>(Artist Engineering)</span></p><h3>${t}</h3>
      <p class="meta"><span>12:00 AM - 03:00 PM</span><span>Texas, USA</span></p>
      ${btn('Start at $66.00', 'tickets.html', { line: k + i > 0 })}</div>
    </article>`).join('')}</div>
</section>`).join('');

const filters = (list, active) => `<div class="filters" role="group" aria-label="Filter">${list.map((f) =>
  `<button type="button" data-filter="${f}" aria-pressed="${f === active}">${f}</button>`).join('')}</div>`;

const schedule = pageTitle('Event Schedules', 'Organizing and managing various types of events, ranging from conferences.', 'schedule')
  + divider('All events', { cls: 'd-all', sub: filters(['meetups', 'conference', 'events', 'marketing']) })
  + `<div class="sch-days" data-filterable>${days.map(([d, dt], k) => `
  <section class="day"><div class="day-t">${arr}<h3 class="cap">${d}</h3>${date(dt)}</div>${table(k === 2)}</section>`).join('')}</div>`;

const stat = (n, tag, on = '') => `<li class="stat ${on}">${ribbon(tag)}<b class="cap"><i>/</i>${n}</b></li>`;
const quote = (name, role, text, tag, on = '') => `<article class="quote ${on}"><h3 class="cap">${name}</h3><p class="role cap">${role}</p><p>${text}</p>${ribbon(tag)}</article>`;
const sarah = ['Sarah Anderson', 'Manager, NEO Corporation', 'I cannot say enough positive things about my experience working with Emma Thompson and her team at EventFlow. As the marketing manager for NEO Corporation, I have collaborated with various event agencies in the past, but Emma and her team truly stood out.'];
const agencyRow = (cls) => `<div class="agency-row ${cls}">${loop(`<img src="assets/icons/agency-logo.svg" alt=""><span class="compact cap">agency</span><img class="x" src="assets/icons/cross.svg" alt="">`, 6)}</div>`;
const about = `
<section class="about-top">
  <img class="shape" src="assets/img/shape-about.webp" alt="">
  <img class="about-img" src="assets/img/halo.webp" alt="">
  <h1><span class="cap">Welcome to the</span> <span class="cap">Greatest</span> <span class="cap">Agency</span></h1>
  <p class="about-p">GazeFlow is an independent experiential agency providing strategic, creative, event management, and logistics services to brands across the globe.</p>
  <ul class="mini">${item('World Best Speakers', 'Topics are most important to strive audience mind.', 'h2')}${item('Happy Client', 'The right keynote speaker something special to your event.', 'h2')}</ul>
  <ul class="statgrid">${stat('32+', 'Festivals')}${stat('25+', 'Speakers', 'on')}${stat('50+', 'Events')}${stat('156', 'Talks')}</ul>
</section>
<section class="agency">
  <div aria-hidden="true">${agencyRow('')}${agencyRow('back')}</div>
  <div class="agency-c"><p class="compact">We are a <em>full service international</em> event planning and design studio based in United States. Global clients seek our services to plan, design, and produce their special events, not only in USA, but all over the world.</p>
  ${btn('Read more about', 'services.html', { line: true })}</div>
</section>
<section class="mission">
  <img src="assets/img/mission.webp" alt="" loading="lazy">
  <div><h2><span class="cap">Our</span> <span class="hl"><span class="cap">mission</span></span></h2>
  <p>Our mission is to create exceptional and unforgettable experiences through innovative event planning and execution.</p>
  <ul class="items short">${item('Creativity and Innovation')}${item('Engagement and Impact')}${item('Client Satisfaction')}</ul></div>
</section>
<section class="vision">
  <img src="assets/img/vision.webp" alt="" loading="lazy">
  <div><h2><span class="cap">Our</span> <span class="hl"><span class="cap">vision</span></span></h2>
  <p>Our vision is to be the leading event agency, renowned for our creativity, excellence, and commitment to delivering outstanding events.</p>
  <ul class="items short">${item('Attention to Detail')}${item('Tailored Solutions')}${item('Technology Integration')}</ul></div>
</section>
<section class="testi">${divider('Testimonials')}
  <div class="quotes" tabindex="0" role="region" aria-label="Testimonials">${quote(...sarah, 'Events')}${quote(...sarah, 'Speakers', 'on')}${quote('John Smith', 'CEO of Elite Corp', 'Our experience working with EventFlow as our event agency was absolutely fantastic. Jane Johnson and her team went above and beyond to ensure that our event was a resounding success. From initial planning stages to the execution on the day, they displayed exceptional professionalism and attention to detail.', 'Talks')}</div>
</section>
${speakers}${pricing('Policies')}`;

const speakersPage = pageTitle('Event Speakers', 'Speakers have been carefully selected to share their knowledge, insights, and experiences, offering valuable perspectives on various topics.', 'speakers')
  + [people.one, people.main, people.three].map((l, k) => `
<section class="sp-day">${divider(days[k][0], { sub: date(days[k][1]) })}<div class="sp-grid">${photo(k + 1)}${names(l)}</div></section>`).join('')
  + `
<section class="speak">
  <img class="speak-img" src="assets/img/profile.webp" alt="" loading="lazy">
  <img class="star" src="assets/icons/star.svg" alt="">
  <h2><span class="hl"><span class="cap">Interested</span></span> <span class="cap in">in speaking</span> <span class="at"><span class="cap">at our</span> <span class="hl"><span class="cap">event?</span></span></span></h2>
  <p>Experience unforgettable moments. Join us at GatherFlow Agency, where we turn all the dreams into reality.</p>
  ${btn('Get in touch', 'contact.html', { line: true, ico: 'mic' })}
</section>${faq}${booked}`;

const services = pageTitle('Services', 'We are a full-service event agency dedicated to helping you plan and execute exceptional events.', 'services')
  + divider('Professional Services <span class="fu">form us</span>', { cls: 'd-srv', sub: '<p class="srv-p">Event learning often refers to the practice of reviewing and analyzing past events, incidents, or accidents to identify lessons learned and improve future performance.</p>' })
  + `
<ul class="items srv">${item('Event Planning', 'Event planning services involve conceptualizing and strategizing events based on client requirements.')}${item('Venue Selection', 'Event agencies assist in finding suitable venues for events, considering factors such as capacity &amp; amenities.')}${item('Event Design', 'This service focuses on the visual and creative aspects of events sound systems, and overall aesthetics.')}${item('Marketing &amp; Promotion', 'Event agencies provide marketing and promotion services to generate awareness and attract attendees.')}${item('Registration &amp; Ticket', 'Event agencies offer registration and ticketing solutions to streamline the registration process for attendees.')}${item('Audio-Visual Production', 'Event agencies can handle audio visual including equipment rental, staging, lighting, sound production.')}</ul>
<section class="more">
  <img class="more-img" src="assets/img/halo.webp" alt="" loading="lazy">
  <h2><span class="hl"><span class="cap">More events</span></span> <span class="cap to">to participate</span></h2>
  <p>Prepare to be inspired, informed, and motivated as these accomplished individuals take the stage to share their knowledge and ideas.</p>
  ${btn('Get started', 'events.html', { line: true })}
</section>${booked}`;

const blog = pageTitle('Blog', 'Find an exciting compilation of upcoming events that are sure to captivate and inspire you.', 'blog')
  + divider('News &amp; Resources', { cls: 'd-long' })
  + `<div class="news-grid blog-top">${post(1)}${post(2)}</div>`
  + divider('Latest Blogs', { cls: 'd-long d-blog', sub: filters(['all', 'conference', 'events', 'marketing'], 'all') })
  + `<div class="news-grid blog-all" data-filterable>${[3, 4, 5, 6, 7, 8].map(post).join('')}</div>`;

const articlePage = (a) => `
<article class="article">
  <a class="back" href="blog.html">← All articles</a>
  <h1>${a.title}</h1>
  <p class="meta"><span>Jeff Robins</span><span>June 22, 2023</span></p>
  <div class="news-img"><img src="assets/img/blog-${a.img}.webp" alt="" width="1234" height="1234">${ribbon(a.tag, 'a')}${ribbon(a.tag, 'b')}</div>
  <div class="article-text"><p class="lead">${a.lead}</p>${a.parts.map(([h, t]) => `<h2>${h}</h2><p>${t}</p>`).join('')}</div>
</article>
${divider('Read next', { cls: 'd-next' })}
<div class="news-grid blog-all">${articles.filter((x) => x !== a).map((x, i) => newsCard(x.img === a.img ? 5 : x.img + (i && x.img === 2 && a.img === 1 ? 2 : 0), x.tag, x.title, { text: x.lead })).join('')}</div>`;

const field = (name, label, ph, attrs = '') => `<input name="${name}" aria-label="${label}" placeholder="${ph}" ${attrs}>`;
const contact = pageTitle('Contact', 'Whether you have a question about event services, cost value, or other information please contact us using the form and the other information on this page.', 'contact')
  + divider('Get In Touch <br>With Our Team', { cls: 'd-contact', sub: '<p class="touch-p">We appreciate your interest and are thrilled to provide you with the necessary information to get in touch with us.</p>' })
  + `
<form class="ask" data-form="Request"><span hidden><input name="website" tabindex="-1" autocomplete="off"></span>
  <span class="cap a1">My name is</span>${field('name', 'Your name', 'Your name', 'required autocomplete="name" data-area="name"')}<span class="cap a2">and i</span>
  <span class="cap a3">want a</span>${field('topic', 'What you need', 'help, become a speaker etc.', 'required data-area="topic"')}<span class="cap a4">that need help.</span>
  <span class="cap a5">You can reach me at</span>
  ${field('email', 'E-mail', 'your e-mail address', 'type="email" required autocomplete="email" data-area="email"')}<span class="cap a6">or</span>${field('phone', 'Phone', 'your phone', 'type="tel" autocomplete="tel" data-area="phone"')}<span class="cap a7">to get things</span>
  <span class="hl a8"><span class="cap">started</span></span>
  ${btn('Send request', '')}
  <p class="form-note" role="status"></p>
</form>
<section class="reach">
  <img src="assets/img/halo-front.webp" alt="" loading="lazy">
  <ul class="items">${item('<a href="tel:+123456789123">+123 (456) 789 123</a>', 'call me at this number')}${item('<a href="mailto:event@gatherflow.com">event@gatherflow.com</a>', 'or send me a message')}${item('88-street, brooklyn, USA', 'or come to visit')}</ul>
</section>${faq}`;

const tickets = pageTitle('Event Tickets', 'Event tickets are passes or documents that grant individuals entry to a specific event based on booking.', 'tickets')
  + divider('Policies Pricing', { cls: 'd-long' }) + pricing('Policies') + faq;

const checkout = pageTitle('Buy ticket', 'This is a demo checkout for a concept project. No payment is taken and the ticket is not valid for entry.', 'tickets') + `
<section class="checkout">
  <form class="checkout-form">
    <fieldset><legend class="cap">1. Choose a ticket</legend>
      <div class="tiers">${Object.entries(prices).map(([n, v]) => `<label class="tier"><input type="radio" name="ticket" value="${n}" data-price="${v}"${n === 'Standard' ? ' checked' : ''}><span class="cap">${n}</span><b class="cap">$${v}</b></label>`).join('')}</div>
    </fieldset>
    <fieldset><legend class="cap">2. Quantity</legend>
      <div class="qty"><button type="button" data-step="-1" aria-label="Fewer tickets">−</button><input name="qty" type="number" min="1" max="10" value="1" required aria-label="Number of tickets"><button type="button" data-step="1" aria-label="More tickets">+</button></div>
    </fieldset>
    <fieldset><legend class="cap">3. Your name</legend>
      <input class="guest" name="name" required maxlength="40" autocomplete="name" placeholder="Name on the ticket" aria-label="Name on the ticket">
    </fieldset>
    <div class="pay"><p class="total">Total <b>$${prices.Standard}</b></p>${btn('Get demo ticket', '', { ico: 'ticket' })}</div>
    <p class="form-note" role="status"></p>
  </form>
  <div class="pass"><div class="stage"><div class="sheet"><canvas width="720" height="1120" role="img"></canvas><i class="shine" aria-hidden="true"></i></div></div><button class="btn line pass-save" type="button" hidden>Download PNG</button></div>
</section>`;

const main = (file, title, description, body, mail = true) => ({ file, title, description, body, mail });
export const pages = [
  main('index', 'GazeFlow — Events, Meetups & Conferences', 'International event planning and design studio: conferences, meetups and special events.', home, false),
  main('events', 'Events — GazeFlow', 'Upcoming conferences, talks and symposiums.', events),
  main('schedule', 'Event Schedules — GazeFlow', 'Three-day event schedule with times and venues.', schedule),
  main('about', 'About Us — GazeFlow', 'An independent experiential agency: mission, vision and speakers.', about),
  main('speakers', 'Event Speakers — GazeFlow', 'Speakers for all three days of the event.', speakersPage),
  main('services', 'Services — GazeFlow', 'Event planning, venues, design, promotion, registration and audio-visual production.', services),
  main('blog', 'Blog — GazeFlow', 'News and articles about events and conferences.', blog),
  main('contact', 'Contact — GazeFlow', 'Get in touch with the GazeFlow team.', contact),
  main('tickets', 'Event Tickets — GazeFlow', 'Ticket options and prices.', tickets),
  { ...main('checkout', 'Demo checkout — GazeFlow', 'Demo ticket purchase. No payment is taken.', checkout), nav: 'tickets', scripts: ['qrcode', 'checkout'] },
  ...articles.map((a) => ({ ...main(a.file, `${a.title} — GazeFlow`, a.lead, articlePage(a)), nav: 'blog' })),
];
export const layout = (p) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title.replace('&', '&amp;')}</title>
<meta name="description" content="${p.description}">
<meta name="theme-color" content="#171717">
<link rel="icon" href="assets/icons/logo-mark.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/archivo-display-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script>
<style>@view-transition{navigation:auto}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}</style>
<link rel="stylesheet" href="assets/styles.css">
${['main', ...(p.scripts ?? [])].map((n) => `<script src="assets/${n}.js" defer></script>`).join('')}
</head>
<body>
<div class="page page-${p.file}">${header(p.nav ?? p.file)}
<main>${p.body}
${p.mail ? newsletter : ''}</main>${footer(p.nav ?? p.file)}
</div>${menu(p.nav ?? p.file)}
</body>
</html>
`;
