
function toast(m){var t=document.getElementById('toast');if(!t)return;t.textContent=m;t.style.display='block';setTimeout(function(){t.style.display='none'},1800)}
function copyText(txt){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast('Copied to clipboard')})}else{var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('Copied to clipboard')}}
var LIBRARY=[
 {cat:'Couple',title:'Beach Sunset Couple',prompt:'A romantic young couple holding hands on a beach at sunset, golden hour sunlight, soft waves in the background, photorealistic, cinematic colour grading, shallow depth of field, 9:16 vertical'},
 {cat:'Couple',title:'Traditional Wedding Look',prompt:'An elegant couple in traditional wedding outfits in a palace courtyard, warm evening light, fairy lights, photorealistic portrait, detailed embroidery, 4:5 portrait'},
 {cat:'Portrait',title:'Studio Headshot',prompt:'Professional studio headshot of a confident person in a black blazer, softbox lighting, clean grey background, 85mm lens, sharp focus on eyes, photorealistic, 4:5 portrait'},
 {cat:'Portrait',title:'Golden Hour Portrait',prompt:'A smiling woman in a summer dress in a flower field at golden hour, warm backlight, soft bokeh, photorealistic, natural skin texture, 9:16 vertical'},
 {cat:'Product',title:'Perfume Product Shot',prompt:'Luxury perfume bottle on wet black stone with water droplets, dramatic side lighting, dark background, commercial product photography, ultra detailed, 1:1 square'},
 {cat:'Product',title:'Sneaker Advertisement',prompt:'A colourful sneaker floating above a splash of paint, studio lighting, bold background, commercial advertisement style, ultra sharp, 4:5 portrait'},
 {cat:'Social Media',title:'Instagram Travel Post',prompt:'A traveller standing on a mountain viewpoint above clouds at sunrise, vibrant colours, wide angle, photorealistic travel photography, 4:5 portrait'},
 {cat:'Social Media',title:'Cafe Lifestyle Photo',prompt:'A cosy cafe table with latte art, croissant and a book by a sunny window, warm morning light, lifestyle photography, shallow depth of field, 1:1 square'},
 {cat:'Anime',title:'Anime City Girl',prompt:'Anime girl with long hair standing in a rainy Tokyo street at night, neon reflections, detailed anime illustration, cinematic composition, 9:16 vertical'},
 {cat:'Anime',title:'Fantasy Castle',prompt:'A floating fantasy castle above clouds at sunset, waterfalls falling from islands, detailed digital painting, epic scale, 16:9 wide'},
 {cat:'Business',title:'Modern Office Team',prompt:'A diverse business team collaborating in a bright modern office, natural window light, candid corporate photography, photorealistic, 16:9 wide'},
 {cat:'Business',title:'Small Business Owner',prompt:'A proud small bakery owner holding fresh bread in her shop, warm light, authentic smile, documentary photography style, photorealistic, 4:5 portrait'}
];
function renderLibrary(filter,q){var box=document.getElementById('library');if(!box)return;box.innerHTML='';LIBRARY.forEach(function(item){if(filter&&filter!=='All'&&item.cat!==filter)return;if(q&&((item.title+' '+item.prompt+' '+item.cat).toLowerCase().indexOf(q.toLowerCase())<0))return;var d=document.createElement('div');d.className='card lib-card';d.innerHTML='<span class="muted">'+item.cat+'</span><h3>'+item.title+'</h3><p class="prompt"></p><button class="btn">Copy Prompt</button>';d.querySelector('.prompt').textContent=item.prompt;d.querySelector('button').onclick=function(){copyText(item.prompt)};box.appendChild(d)});if(!box.children.length)box.innerHTML='<p class="muted">No prompts match your search.</p>'}
var seed=0;
function pick(a){seed=(seed*9301+49297)%233280;return a[Math.floor((seed/233280)*a.length)]}
function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
function generate(tool){
 seed=Math.floor(Math.random()*100000)+1;
 var s=val('subject')||'a beautiful subject',style=val('style'),mood=val('mood'),light=val('lighting'),cam=val('camera'),ratio=val('ratio'),loc=val('location');
 var detail=pick(['ultra detailed','highly detailed','sharp focus','rich detail']),quality=pick(['masterpiece quality','professional photography','award-winning composition','stunning clarity']);
 var p='';
 if(tool==='chatgpt-prompt-generator'){p='Act as a '+val('role').toLowerCase()+'. Your task: '+s+'. Write in a '+val('tone').toLowerCase()+' tone. Format the answer as '+val('format').toLowerCase()+'. Keep it '+val('length').toLowerCase()+' in length. Make it clear, specific and ready to use without extra explanation.'}
 else if(tool==='prompt-enhancer'){var base=s;if(style==='ChatGPT writing'){p='Act as an expert. Task: '+base+'. Give a clear, structured, '+val('detail').toLowerCase()+' answer with practical examples, in a professional and friendly tone.'}else if(style==='Midjourney'){p=base+', cinematic lighting, rich colours, '+detail+', '+quality+' --ar 16:9 --v 6.1'}else if(style==='Video generation'){p=base+', smooth camera movement, natural motion, cinematic lighting, '+detail+', photorealistic video, 9:16 vertical'}else{p=base+', '+detail+', soft natural lighting, balanced composition, vibrant yet natural colours, '+quality+', photorealistic, sharp focus, 9:16 vertical'}}
 else if(tool==='negative-prompt-generator'){var prob=val('problem');var map={'Blurry and low quality':'blurry, low quality, low resolution, pixelated, noisy, out of focus, dull colours','Distorted hands and face':'distorted face, deformed hands, bad anatomy, asymmetric eyes, unnatural skin, plastic look','Extra fingers and limbs':'extra fingers, extra limbs, missing fingers, fused fingers, deformed hands, bad anatomy','Watermark and text':'watermark, text, logo, signature, caption, border, frame','Cartoon look in photo':'cartoon, anime, illustration, painting, CGI, 3D render, fake look'};p=(map[prob]||map['Blurry and low quality'])+', worst quality, jpeg artifacts';if(s==='Portrait / person'||s==='Couple photo')p+=', deformed face, cross-eyed, duplicate person'}
 else if(tool==='midjourney-prompt-generator'){var ar=ratio.replace(':',' : ').replace(/\s/g,'');p=s+', '+style.toLowerCase()+', '+light.toLowerCase()+' lighting, '+detail+', '+quality+' --ar '+ratio+' '+val('version')}
 else if(tool==='video-prompt-generator'){p=s+', '+val('action').toLowerCase()+', '+cam.toLowerCase()+', '+style.toLowerCase()+' style, '+light.toLowerCase()+', smooth natural motion, '+detail+', '+ratio}
 else if(tool==='couple-photo-prompt-generator'){p=s+', at a '+loc.toLowerCase()+', '+mood.toLowerCase()+' mood, matching elegant outfits, '+light.toLowerCase()+', '+style.toLowerCase()+', natural skin texture, '+detail+', '+quality+', '+ratio}
 else if(tool==='gemini-photo-prompt-generator'){p='Create a '+style.toLowerCase()+' photo of '+s+'. Mood: '+mood.toLowerCase()+'. Lighting: '+light.toLowerCase()+'. Natural skin texture, sharp focus, '+detail+', '+quality+', aspect ratio '+ratio+'. Keep faces natural and realistic.'}
 else{p=s+', '+style.toLowerCase()+' style, '+(mood?mood.toLowerCase()+' mood, ':'')+(light?light.toLowerCase()+', ':'')+(cam?cam.toLowerCase()+', ':'')+detail+', natural colours, '+quality+(ratio?', '+ratio:'')}
 var out=document.getElementById('output');if(out)out.textContent=p;return p;
}
document.addEventListener('DOMContentLoaded',function(){
 var form=document.querySelector('[data-tool]');
 if(form){var tool=form.getAttribute('data-tool');var gen=document.getElementById('generate');var copy=document.getElementById('copy');var regen=document.getElementById('regenerate');
  if(gen)gen.onclick=function(){generate(tool)};
  if(regen)regen.onclick=function(){generate(tool);toast('New variation generated')};
  if(copy)copy.onclick=function(){var out=document.getElementById('output');if(out&&out.textContent.trim()&&out.textContent.indexOf('Your prompt will appear')<0)copyText(out.textContent.trim());else toast('Generate a prompt first')};
  generate(tool);
 }
 var up=document.getElementById('imageUpload');
 if(up){up.onchange=function(){var f=up.files[0];if(!f)return;var img=document.getElementById('preview');img.src=URL.createObjectURL(f);img.style.display='block';toast('Image preview loaded (stays on your device)')}}
 renderLibrary('All','');
 var search=document.getElementById('libSearch');var active='All';
 document.querySelectorAll('.chip').forEach(function(c){c.onclick=function(){document.querySelectorAll('.chip').forEach(function(x){x.classList.remove('active')});c.classList.add('active');active=c.getAttribute('data-cat');renderLibrary(active,search?search.value:'')}});
 if(search)search.oninput=function(){renderLibrary(active,search.value)};
});

// Homepage: tool search filter + quick chips + example copy buttons
document.addEventListener('DOMContentLoaded',function(){
 var search=document.getElementById('toolSearch');
 var cards=document.querySelectorAll('#toolGrid .card');
 var noResults=document.getElementById('noResults');
 function filterTools(q){
  q=(q||'').trim().toLowerCase();var visible=0;
  cards.forEach(function(card){
   var hay=(card.getAttribute('data-search')||card.textContent).toLowerCase();
   var show=!q||hay.indexOf(q)>-1;
   card.classList.toggle('hidden',!show);
   if(show)visible++;
  });
  if(noResults)noResults.classList.toggle('show',visible===0);
 }
 if(search&&cards.length){
  search.addEventListener('input',function(){
   filterTools(search.value);
   document.querySelectorAll('.quick-chip').forEach(function(c){c.classList.toggle('active',c.getAttribute('data-filter')===search.value.trim().toLowerCase())});
  });
 }
 document.querySelectorAll('.quick-chip').forEach(function(chip){
  chip.addEventListener('click',function(){
   var q=chip.getAttribute('data-filter')||'';
   if(search)search.value=q;
   filterTools(q);
   document.querySelectorAll('.quick-chip').forEach(function(c){c.classList.remove('active')});
   chip.classList.add('active');
   var grid=document.getElementById('tools');
   if(grid&&q)grid.scrollIntoView({behavior:'smooth'});
  });
 });
 document.querySelectorAll('[data-copy-target]').forEach(function(btn){
  btn.addEventListener('click',function(){
   var el=document.getElementById(btn.getAttribute('data-copy-target'));
   if(el)copyText(el.textContent.trim());
  });
 });
});

// Homepage: Free AI Image Generator (Pollinations free service)
document.addEventListener('DOMContentLoaded',function(){
 var promptEl=document.getElementById('aiImgPrompt');
 if(!promptEl)return; // sirf homepage par hai, baaki pages safe
 var styleEl=document.getElementById('aiImgStyle');
 var sizeEl=document.getElementById('aiImgSize');
 var genBtn=document.getElementById('aiImgGenerate');
 var loading=document.getElementById('aiImgLoading');
 var errorBox=document.getElementById('aiImgError');
 var errorText=document.getElementById('aiImgErrorText');
 var result=document.getElementById('aiImgResult');
 var output=document.getElementById('aiImgOutput');
 var downloadBtn=document.getElementById('aiImgDownload');
 var againBtn=document.getElementById('aiImgAgain');
 var retryBtn=document.getElementById('aiImgRetry');
 var currentUrl='';
 var busy=false;
 var STYLE_WORDS={
  'Realistic':'photorealistic, natural skin texture, sharp focus, ultra detailed, professional photography',
  'Couple Portrait':'romantic couple portrait, matching elegant outfits, natural skin texture, photorealistic, ultra detailed',
  'Marvel Superhero':'superhero movie costume, dynamic heroic pose, dramatic lighting, photorealistic, ultra detailed',
  'Anime':'detailed anime illustration, vibrant colours, clean line art, cinematic composition',
  'Cinematic':'cinematic film still, dramatic lighting, shallow depth of field, rich colour grading, ultra detailed',
  '3D':'3D render, Pixar style, soft studio lighting, ultra detailed, high quality render'
 };
 function setBusy(on){
  busy=on;
  loading.hidden=!on;
  genBtn.disabled=on;
  genBtn.textContent=on?'⏳ Generating...':'🎨 Generate Image';
  if(againBtn)againBtn.disabled=on;
  if(retryBtn)retryBtn.disabled=on;
 }
 function buildUrl(){
  var prompt=promptEl.value.trim();
  var style=styleEl?styleEl.value:'Realistic';
  var full=prompt+', '+(STYLE_WORDS[style]||STYLE_WORDS['Realistic']);
  var size=(sizeEl?sizeEl.value:'768x1024').split('x');
  var seed=Math.floor(Math.random()*1000000)+1;
  return 'https://image.pollinations.ai/prompt/'+encodeURIComponent(full)
    +'?width='+size[0]+'&height='+size[1]+'&seed='+seed+'&nologo=true';
 }
 function generate(attempt){
  if(busy&&attempt===0)return;
  if(!promptEl.value.trim()){
   errorText.textContent='Pehle image ki description likho, ya neeche diye example chips me se ek choose karo.';
   errorBox.hidden=false;
   promptEl.focus();
   return;
  }
  errorBox.hidden=true;
  result.hidden=true;
  setBusy(true);
  var url=buildUrl();
  var img=new Image();
  var done=false;
  var timer=setTimeout(function(){finish(false)},90000);
  function finish(ok){
   if(done)return;done=true;clearTimeout(timer);
   if(ok){
    currentUrl=url;
    output.src=url;
    output.alt='AI generated image: '+promptEl.value.trim().slice(0,120);
    result.hidden=false;
    setBusy(false);
    toast('Image ban gayi hai');
    result.scrollIntoView({behavior:'smooth',block:'nearest'});
   }else if(attempt<1){
    // 429 / load error ho sakta hai: naye seed ke sath ek dafa auto retry
    setTimeout(function(){busy=false;generate(attempt+1)},2500);
   }else{
    setBusy(false);
    errorText.textContent='Image nahi ban saki. Free service par zyada load ho sakta hai (rate limit). Thodi der ruk kar Try Again dabao, naya seed use hoga.';
    errorBox.hidden=false;
   }
  }
  img.onload=function(){finish(true)};
  img.onerror=function(){finish(false)};
  img.src=url;
 }
 genBtn.addEventListener('click',function(){generate(0)});
 if(againBtn)againBtn.addEventListener('click',function(){generate(0)});
 if(retryBtn)retryBtn.addEventListener('click',function(){generate(0)});
 promptEl.addEventListener('keydown',function(e){
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter')generate(0);
 });
 document.querySelectorAll('[data-ai-example]').forEach(function(chip){
  chip.addEventListener('click',function(){
   promptEl.value=chip.getAttribute('data-ai-example');
   var st=chip.getAttribute('data-ai-style');
   if(styleEl&&st)styleEl.value=st;
   errorBox.hidden=true;
   promptEl.focus();
  });
 });
 if(downloadBtn)downloadBtn.addEventListener('click',function(){
  if(!currentUrl)return;
  downloadBtn.disabled=true;
  downloadBtn.textContent='⬇ Downloading...';
  fetch(currentUrl).then(function(r){
   if(!r.ok)throw new Error('download failed');
   return r.blob();
  }).then(function(blob){
   var a=document.createElement('a');
   a.href=URL.createObjectURL(blob);
   a.download='promptforge-ai-image.jpg';
   document.body.appendChild(a);a.click();a.remove();
   setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
  }).catch(function(){
   window.open(currentUrl,'_blank');
  }).then(function(){
   downloadBtn.disabled=false;
   downloadBtn.textContent='⬇ Download Image';
  });
 });
});
