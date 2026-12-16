(()=>{
  const REVIEWS=[
    {quote:"No nightmare moments, no messy communications, just a solid team doing good work.",author:"Tan Reichmann · Google Review"},
    {quote:"From our initial consultation to the final reveal, Woodates showcased professionalism, creativity, and a passion for getting the job done well.",author:"Peter Joh · Google Review"},
    {quote:"They were punctual, transparent with updates, and handled challenges with expertise—making the entire process smooth and stress-free.",author:"Mannie Tang · Google Review"}
  ];

  const TEAM=[
    {id:"chong",name:"Chong",role:"Founder",photo:"team/chong.jpg",bio:"Often referred to as our very own “Renovation Wikipedia”, Chong brings deep hands-on knowledge across carpentry, tiling, electrical, plumbing and site problem-solving—ensuring every design looks refined and works seamlessly in real life.",tags:["Practical","Quality-driven","Hands-on"]},
    {id:"daniel",name:"Daniel",role:"Designer",photo:"team/daniel.jpg",bio:"Creates spaces that feel genuinely personal—thoughtfully shaped around each homeowner’s lifestyle, routines and vision, balancing aesthetic warmth with everyday practicality.",tags:["Personal","Lifestyle-led","Practical"]},
    {id:"queenie",name:"Queenie",role:"Designer",photo:"team/queenie.jpg",bio:"Pretty is never enough—it has to make sense too. Queenie obsesses over the small functional details that make a home feel calm and effortless to live in every day.",tags:["Detail-conscious","Beautiful & practical"]},
    {id:"xueqi",name:"Xue Qi",role:"Designer",photo:"team/xueqi.jpg",bio:"Always looking at how a space can work better, not just look prettier—exploring layouts, flow and carpentry details until the entire home feels natural.",tags:["Explorative","Considered","Function-led"]},
    {id:"shan",name:"Shan",role:"Senior Designer",photo:"team/shan.jpg",bio:"Give him an awkward corner and he will find a way to make it work. With an architectural background, Shan loves turning challenging layouts into clever, functional homes.",tags:["Space-efficient","Function-led"]},
    {id:"lucas",name:"Lucas",role:"Designer",photo:"team/lucas.jpg",bio:"Turns homeowner ideas into real, livable spaces with a straightforward, honest and practical approach—“what you see is what you get.”",tags:["Simple","Honest","Practical"]},
    {id:"vincy",name:"Vincy",role:"Designer",photo:"team/vincy.jpg",bio:"Backed by 10 years of experience in lighting and bathrooms, Vincy brings deep product and illumination expertise into creating warm, well-resolved spaces.",tags:["Lighting-led","Detail-conscious","Practical"]},
    {id:"jimmy",name:"Jimmy",role:"Designer",photo:"team/jimmy.jpg",bio:"Focused on clean, minimalist interiors where every line serves a purpose—crafting calm, functional elegance tailored to everyday living.",tags:["Clean minimalism","Functional elegance"]},
    {id:"yokehan",name:"Yoke Han",role:"Designer",photo:"team/yokehan.jpg",bio:"Combines warm minimalist palettes with practical storage and comfort, designing homes that feel settled and personal from day one.",tags:["Warm minimalism","Comfortable","Practical"]},
    {id:"pengfei",name:"Pengfei",role:"Designer",photo:"team/pengfei.jpg",bio:"Approaches each home with fresh eyes—exploring unexpected ideas and thoughtful spatial touches that make every residence uniquely meaningful.",tags:["Explorative","Individual","Meaningful"]},
    {id:"anson",name:"Anson",role:"Site Manager & Coordinator",photo:"team/anson.jpg",bio:"Oversees and coordinates renovation works on site from start to handover, keeping design intent, workmanship quality and schedules tightly aligned.",tags:["Hands-on","Coordinated","Detail-aware"]}
  ];

  const STAR_SVG=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E8B956" d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z"/></svg>`;
  const GOOGLE_G=`<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
  const CHECK_SVG=`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="9" stroke="#E8B956" stroke-width="1.4"/><path d="M6.3 10.2l2.4 2.4 5-5.2" stroke="#E8B956" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const GOOGLE_REVIEWS_URL='https://www.google.com/maps/place/Woodates+Carpentry+Pte+Ltd/@1.3330826,103.6976879,17z/data=!3m1!5s0x31da0f8ed3dd69b5:0xe59a9a1481c3469e!4m8!3m7!1s0x31da19e0fd8af66f:0x94011c39f64537ff!8m2!3d1.3330826!4d103.6976879!9m1!1b1!16s%2Fg%2F11kjnc9_v0';

  const reviewsHost=document.querySelector('[data-woodates-reviews]');
  if(reviewsHost){
    reviewsHost.outerHTML=`<section class="wd-reviews" id="reviews" aria-label="Google Reviews">
      <a class="wd-reviews-banner" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener noreferrer" aria-label="Read 48 verified Google Reviews for Woodates Carpentry in a new tab">
        <div class="wd-gbadge-left">
          <div class="wd-glogo">${GOOGLE_G}</div>
          <div class="wd-gscore-wrap"><span class="wd-gscore">4.9</span><span class="wd-goutof">/ 5.0</span></div>
          <div class="wd-gstars-block">
            <div class="wd-gstars" aria-label="4.9 out of 5 stars">${STAR_SVG.repeat(5)}</div>
            <div class="wd-gmeta"><span class="wd-gtitle">Google Reviews · 48 Reviews</span><span class="wd-gsub">Woodates Carpentry · Singapore</span></div>
          </div>
        </div>
        <div class="wd-gverified">${CHECK_SVG}<span>Read Google Reviews ↗</span></div>
      </a>
      <div class="wd-quotes">${REVIEWS.map(r=>`<div class="wd-quote"><blockquote>“${r.quote}”</blockquote><cite>${r.author}</cite></div>`).join('')}</div>
    </section>`;
  }

  const PORTFOLIO_IDS=new Set(["chong","daniel","queenie","xueqi","shan","lucas","vincy","pengfei"]);
  const teamHost=document.querySelector('[data-woodates-team]');
  if(teamHost){
    teamHost.outerHTML=`<section class="wd-team" id="team">
      <div class="wd-team-head">
        <div><span class="eyebrow">The people behind every home</span><h2>Real designers.<br>One accountable team.</h2></div>
        <p>From space planning and 3D design to our own carpentry factory and on-site coordination—meet the specialists behind Woodates.</p>
      </div>
      <div class="wd-team-grid">${TEAM.map(m=>PORTFOLIO_IDS.has(m.id)
        ? `<a class="wd-member" href="${m.id}.html" aria-label="View ${m.name}'s portfolio, ${m.role}">
        <div class="wd-member-photo"><img src="${m.photo}" alt="${m.name} — ${m.role} at Woodates" loading="lazy"></div>
        <div class="wd-member-meta">
          <div class="wd-member-name"><span>${m.name}</span><span>↗</span></div>
          <span class="wd-member-role">${m.role} · Portfolio</span>
        </div>
      </a>`
        : `<button class="wd-member" type="button" data-member="${m.id}" aria-label="Read about ${m.name}, ${m.role}">
        <div class="wd-member-photo"><img src="${m.photo}" alt="${m.name} — ${m.role} at Woodates" loading="lazy"></div>
        <div class="wd-member-meta">
          <div class="wd-member-name"><span>${m.name}</span><span>↗</span></div>
          <span class="wd-member-role">${m.role}</span>
        </div>
      </button>`).join('')}</div>
    </section>`;

    const modal=document.createElement('div');
    modal.className='wd-bio-modal';
    modal.setAttribute('role','dialog');
    modal.setAttribute('aria-modal','true');
    modal.setAttribute('aria-hidden','true');
    modal.innerHTML=`<div class="wd-bio-card"><button class="wd-bio-close" type="button" aria-label="Close profile">×</button><img class="wd-bio-img" alt=""><div class="wd-bio-body"><span class="wd-bio-role"></span><h3 class="wd-bio-name"></h3><p class="wd-bio-text"></p><div class="wd-bio-tags"></div></div></div>`;
    document.body.appendChild(modal);

    const closeBtn=modal.querySelector('.wd-bio-close');
    const imgEl=modal.querySelector('.wd-bio-img');
    const roleEl=modal.querySelector('.wd-bio-role');
    const nameEl=modal.querySelector('.wd-bio-name');
    const textEl=modal.querySelector('.wd-bio-text');
    const tagsEl=modal.querySelector('.wd-bio-tags');
    let lastTrigger=null;

    function openMember(id,trigger){
      const m=TEAM.find(x=>x.id===id);
      if(!m)return;
      lastTrigger=trigger;
      imgEl.src=m.photo;imgEl.alt=`${m.name} — ${m.role} at Woodates`;
      roleEl.textContent=m.role;
      nameEl.textContent=m.name;
      textEl.textContent=m.bio;
      tagsEl.innerHTML=m.tags.map(t=>`<span>${t}</span>`).join('');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
      document.body.classList.add('gallery-open');
      closeBtn.focus();
    }
    function closeMember(){
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden','true');
      document.body.classList.remove('gallery-open');
      if(lastTrigger)lastTrigger.focus();
    }
    document.querySelectorAll('button.wd-member').forEach(btn=>btn.addEventListener('click',()=>openMember(btn.dataset.member,btn)));
    closeBtn.addEventListener('click',closeMember);
    modal.addEventListener('click',e=>{if(e.target===modal)closeMember()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeMember()});
  }

  document.querySelectorAll('.desktop-drop').forEach(drop=>{
    const btn=drop.querySelector('.desktop-drop-btn');
    if(!btn)return;
    btn.addEventListener('click',e=>{
      e.stopPropagation();
      const open=drop.classList.toggle('open');
      btn.setAttribute('aria-expanded',String(open));
    });
    document.addEventListener('click',()=>{drop.classList.remove('open');btn.setAttribute('aria-expanded','false')});
  });
})();
