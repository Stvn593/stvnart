const $=s=>document.querySelector(s)
const menu=$('#menu')
const collapse=()=>menu.setAttribute('aria-expanded','false')
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))collapse()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){collapse();menu.focus()}
})
if($('.grid')){
 const cards=[...document.querySelectorAll('.card')], buttons=[...document.querySelectorAll('[data-filter]')],search=$('input')
 const clean=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 function filter(value=$('[aria-pressed=true]').dataset.filter){
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===value))
  let n=0
  for(const card of cards){
   const meta=card.dataset
   const show=!value||(value==='*'?meta.featured==='true':value===meta.category)
   card.hidden=!show||!clean(meta.search).includes(clean(search.value.trim()))
   if(!card.hidden)n++
  }
  $('#empty').hidden=n>0
  $('#results').textContent=n===1?'1 proyecto':n+' proyectos'
 }
 search.oninput=()=>filter()
 buttons.forEach(b=>b.onclick=()=>filter(b.dataset.filter))
 $('#empty button').onclick=()=>{search.value='';filter('');search.focus()}
 window.addEventListener('pageshow',()=>filter())
}
const modal=$('dialog')
if(modal){
 const images=[...document.querySelectorAll('.piece img')]
 const full=$('dialog img')
 let index=0, start
 function show(i){
  index=(i+images.length)%images.length
  const img=images[index]
  full.src=img.src
  full.alt=img.alt
  $('dialog p').textContent=(index+1)+' / '+images.length+' · '+img.alt
  if(!modal.open)modal.showModal()
 }
 images.forEach((img,i)=>img.parentNode.onclick=()=>show(i))
 $('#exit').onclick=()=>modal.close()
 $('#previous').onclick=()=>show(index-1)
 $('#next').onclick=()=>show(index+1)
 $('#next').hidden=$('#previous').hidden=images.length<2
 modal.onkeydown=e=>{
  if(e.key==='ArrowLeft')show(index-1)
  if(e.key==='ArrowRight')show(index+1)
 }
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 modal.ontouchstart=e=>{start=e.touches[0]}
 modal.ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>Math.max(55,Math.abs(dy)))show(index+(dx<0?1:-1))
 }
 $('#share').onclick=async()=>{
  const url=location.origin+location.pathname
  try{
   if(navigator.share)await navigator.share({title:document.title,url})
   else{
    await navigator.clipboard.writeText(url)
    $('#feedback').textContent='Enlace copiado'
    setTimeout(()=>$('#feedback').textContent='',3000)
   }
  }catch(e){if(e.name!=='AbortError')prompt('Copia el enlace del proyecto',url)}
 }
}
