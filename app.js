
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
