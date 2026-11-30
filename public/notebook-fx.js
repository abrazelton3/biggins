(function(){
  const lines={
    'creative/because-minneapolis.html':"Because helicopters hummed above my house for weeks, droning in and out as the daylight passed and curfew began.",
    'creative/anna-maria-island.html':"“Think of the worst snow storm, except it’s sand,” said Kim Carlin, describing the wreckage that had ruined their home…",
    'creative/sea-salt-eatery.html':"Where Minnehaha Creek meets the Mississippi, in a corner shaded by oak trees, you will find Sea Salt Eatery.",
    'creative/birth-control.html':'I grew up with a simple idea of a normal menstrual period…',
    'creative/dating-at-eckerd.html':'Eckerd’s small campus can make for not only a unique social culture, but a hookup culture.',
    'creative/te-amo-sempre-filha.html':'“Acho que você gostaria dessa padaria,” my host mom, Cristina, tells me.',
    'creative/red-tide-summer.html':'His white Jeep Wrangler swung into the parking lot, coffee nearly splashing out of his ceramic mug.',
    'creative/hello-again.html':'I felt out of place in my red corduroy flares amongst a sea of jeans, flannels and Carhartt hats.',
    'creative/questions-for-a-bisexual.html':'“You know, don’t lesbians keep a bunch of carabiners?” my roommate asks me.'
  };
  document.querySelectorAll('.snaps .snap').forEach(snap=>{
    const img=snap.querySelector('.img'),txt=lines[snap.getAttribute('href')];
    if(!img||!txt)return;
    const date=(snap.querySelector('.meta span:last-child')||{}).textContent||'';
    const flip=document.createElement('div');flip.className='flip';
    const inner=document.createElement('div');inner.className='flip-inner';
    const back=document.createElement('div');back.className='back';
    back.innerHTML='<span class="bh"><span class="bl">First line</span><span class="bd"></span></span><q></q>';
    back.querySelector('q').textContent=txt.replace(/^“|”$/g,'');
    back.querySelector('.bd').textContent=date?'— '+date:'';
    img.replaceWith(flip);inner.append(img,back);flip.append(inner);
    const turn=document.createElement('span');turn.className='turn';turn.textContent='turn over ↻';turn.setAttribute('aria-hidden','true');
    flip.append(turn);
    turn.addEventListener('mouseenter',()=>flip.classList.add('on'));
    flip.addEventListener('mouseleave',()=>flip.classList.remove('on'));
    turn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();flip.classList.toggle('on');turn.textContent=flip.classList.contains('on')?'turn back ↺':'turn over ↻';});
  });
})();
