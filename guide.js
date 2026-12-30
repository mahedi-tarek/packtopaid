const $=id=>document.getElementById(id)
const calc=$('calc')
function balance(){
 const values=[...calc.querySelectorAll('input')].map(e=>e.valueAsNumber)
 const [gross,fee,paid]=values
 const due=Math.round((gross-fee-paid)*100)/100
 calc.querySelector('output').textContent=values.some(x=>!Number.isFinite(x)||x<0)?'শূন্য বা তার বেশি লিখুন':due===0?'হিসাব মিলেছে':(due>0?'এখনও বাকি ':'বেশি জমা ' )+'৳'+Math.abs(due).toLocaleString('bn-BD')
}
calc.oninput=balance
calc.onsubmit=e=>e.preventDefault()
balance()
let current=0
function list(){
 const query=$('search').value.trim().toLowerCase()
 const box=$('list')
 box.replaceChildren()
 lessons.forEach(([name],i)=>{
 if(!name.toLowerCase().includes(query))return
 const item=document.createElement('button')
 item.textContent=(i?i.toLocaleString('bn-BD')+'. ':'▶ ')+name
 item.setAttribute('aria-current',String(i===current))
 item.onclick=()=>{location.hash='lesson-'+i;if(i===current)route()}
 box.append(item)
 })
 if(!box.childElementCount)box.textContent='পাঠ খুঁজে পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।'
}
function route(){
 const id=location.hash.match(/^#lesson-(\d+)$/)
 if(!id&&$('player').querySelector('iframe'))return
 current=id&&lessons[id[1]]?Number(id[1]):0
 const [name,link]=lessons[current]
 const url=new URL(link)
 const video=document.createElement('iframe')
 video.title=name
 video.allowFullscreen=true
 video.loading='lazy'
 video.referrerPolicy='strict-origin-when-cross-origin'
 video.src='https://www.youtube-nocookie.com/embed'+url.pathname+'?rel=0&start='+(parseInt(url.searchParams.get('t'))||0)
 $('player').replaceChildren(video)
 $('playing').textContent=name
 $('external').href=link
 list()
 if(id)$('learn').scrollIntoView()
}
$('search').oninput=list
window.onhashchange=route
route()
