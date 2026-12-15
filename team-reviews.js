(()=>{
  const REVIEWS=[
    {quote:"No nightmare moments, no messy communications, just a solid team doing good work.",author:"Tan Reichmann · Google Review"},
    {quote:"From our initial consultation to the final reveal, Woodates showcased professionalism, creativity, and a passion for getting the job done well.",author:"Peter Joh · Google Review"},
    {quote:"They were punctual, transparent with updates, and handled challenges with expertise—making the entire process smooth and stress-free.",author:"Mannie Tang · Google Review"}
  ];

  const TEAM=[
    {id:"chong",name:"Chong",role:"Founder",motto:"The heart and soul of Woodates.",photo:"team/chong.jpg",bio:"Often referred to as our very own “Renovation Wikipedia”, Chong brings deep hands-on knowledge across carpentry, tiling, electrical, plumbing and site problem-solving—ensuring every design looks refined and works seamlessly in real life.",tags:["Practical","Quality-driven","Hands-on"]},
    {id:"daniel",name:"Daniel",role:"Designer",motto:"Personal by design.",photo:"team/daniel.jpg",bio:"Creates spaces that feel genuinely personal—thoughtfully shaped around each homeowner’s lifestyle, routines and vision, balancing aesthetic warmth with everyday practicality.",tags:["Personal","Lifestyle-led","Practical"]},
    {id:"queenie",name:"Queenie",role:"Designer",motto:"Beauty that makes sense.",photo:"team/queenie.jpg",bio:"Pretty is never enough—it has to make sense too. Queenie obsesses over the small functional details that make a home feel calm and effortless to live in every day.",tags:["Detail-conscious","Beautiful & practical"]},
    {id:"xueqi",name:"Xue Qi",role:"Designer",motto:"Better, beyond beautiful.",photo:"team/xueqi.jpg",bio:"Always looking at how a space can work better, not just look prettier—exploring layouts, flow and carpentry details until the entire home feels natural.",tags:["Explorative","Considered","Function-led"]},
    {id:"shan",name:"Shan",role:"Senior Designer",motto:"Potential in every corner.",photo:"team/shan.jpg",bio:"Give him an awkward corner and he will find a way to make it work. With an architectural background, Shan loves turning challenging layouts into clever, functional homes.",tags:["Space-efficient","Function-led"]},
    {id:"lucas",name:"Lucas",role:"Designer",motto:"Ideas, made real.",photo:"team/lucas.jpg",bio:"Turns homeowner ideas into real, livable spaces with a straightforward, honest and practical approach—“what you see is what you get.”",tags:["Simple","Honest","Practical"]},
    {id:"vincy",name:"Vincy",role:"Designer",motto:"Light. Detail. Difference.",photo:"team/vincy.jpg",bio:"Backed by 10 years of experience in lighting and bathrooms, Vincy brings deep product and illumination expertise into creating warm, well-resolved spaces.",tags:["Lighting-led","Detail-conscious","Practical"]},
    {id:"jimmy",name:"Jimmy",role:"Designer",motto:"Less, thoughtfully done.",photo:"team/jimmy.jpg",bio:"Focused on clean, minimalist interiors where every line serves a purpose—crafting calm, functional elegance tailored to everyday living.",tags:["Clean minimalism","Functional elegance"]},
    {id:"yokehan",name:"Yoke Han",role:"Designer",motto:"Simplicity, with warmth.",photo:"team/yokehan.jpg",bio:"Combines warm minimalist palettes with practical storage and comfort, designing homes that feel settled and personal from day one.",tags:["Warm minimalism","Comfortable","Practical"]},
    {id:"pengfei",name:"Pengfei",role:"Designer",motto:"A different point of view.",photo:"team/pengfei.jpg",bio:"Approaches each home with fresh eyes—exploring unexpected ideas and thoughtful spatial touches that make every residence uniquely meaningful.",tags:["Explorative","Individual","Meaningful"]},
    {id:"anson",name:"Anson",role:"Site Manager & Coordinator",motto:"Bringing it all together.",photo:"team/anson.jpg",bio:"Oversees and coordinates renovation works on site from start to handover, keeping design intent, workmanship quality and schedules tightly aligned.",tags:["Hands-on","Coordinated","Detail-aware"]}
  ];

  const reviewsHost=document.querySelector('[data-woodates-reviews]');
  if(reviewsHost){
    reviewsHost.outerHTML=`<section class="wd-reviews" id="reviews">
      <div class="wd-reviews-head">
        <div><span class="eyebrow">Verified homeowner feedback</span><h2>Homes are personal.<br>So is the process.</h2></div>
        <p class="wd-rating">★★★★★ &nbsp; 4.9 / 5.0 on Google Reviews</p>
      </div>
      <div class="wd-quotes">${REVIEWS.map(r=>`<div class="wd-quote"><blockquote>“${r.quote}”</blockquote><cite>${r.author}</cite></div>`).join('')}</div>
    </section>`;
  }

  const teamHost=document.querySelector('[data-woodates-team]');
  if(teamHost){
    teamHost.outerHTML=`<section class="wd-team" id="team">
      <div class="wd-team-head">
        <div><span class="eyebrow">The people behind every home</span><h2>Real designers.<br>One accountable team.</h2></div>
        <p>From space planning and 3D design to our own carpentry factory and on-site coordination—meet the specialists behind Woodates.</p>
      </div>
      <div class="wd-team-grid">${TEAM.map(m=>`<button class="wd-member" type="button" data-member="${m.id}" aria-label="Read about ${m.name}, ${m.role}">
        <div class="wd-member-photo"><img src="${m.photo}" alt="${m.name} — ${m.role} at Woodates" loading="lazy"></div>
        <div class="wd-member-meta">
          <div class="wd-member-name"><span>${m.name}</span><span>↗</span></div>
          <span class="wd-member-role">${m.role}</span>
          <p class="wd-member-line">${m.motto}</p>
        </div>
      </button>`).join('')}</div>
    </section>`;

    const modal=document.createElement('div');
    modal.className='wd-bio-modal';
    modal.setAttribute('role','dialog');
    modal.setAttribute('aria-modal','true');
    modal.setAttribute('aria-hidden','true');
    modal.innerHTML=`<div class="wd-bio-card"><button class="wd-bio-close" type="button" aria-label="Close profile">×</button><img class="wd-bio-img" alt=""><div class="wd-bio-body"><span class="wd-bio-role"></span><h3 class="wd-bio-name"></h3><p class="wd-bio-motto"></p><p class="wd-bio-text"></p><div class="wd-bio-tags"></div></div></div>`;
    document.body.appendChild(modal);

    const closeBtn=modal.querySelector('.wd-bio-close');
    const imgEl=modal.querySelector('.wd-bio-img');
    const roleEl=modal.querySelector('.wd-bio-role');
    const nameEl=modal.querySelector('.wd-bio-name');
    const mottoEl=modal.querySelector('.wd-bio-motto');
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
      mottoEl.textContent=m.motto;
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
    document.querySelectorAll('.wd-member').forEach(btn=>btn.addEventListener('click',()=>openMember(btn.dataset.member,btn)));
    closeBtn.addEventListener('click',closeMember);
    modal.addEventListener('click',e=>{if(e.target===modal)closeMember()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeMember()});
  }

  // Desktop BTO Package dropdown toggle for touch/click accessibility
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
