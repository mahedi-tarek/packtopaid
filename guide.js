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
 item.onclick=()=>{const hash='#lesson-'+i;if(location.hash===hash)route();else location.hash=hash}
 box.append(item)
 })
 if(!box.childElementCount)box.textContent='এই নামে কোনো ভিডিও পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।'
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
 if(id){
  const selected=$('list').querySelector('[aria-current=true]')
  if(selected)$('list').scrollTop+=selected.getBoundingClientRect().top-$('list').getBoundingClientRect().top
  $('learn').scrollIntoView()
 }
}
$('search').oninput=list
window.onhashchange=route
route()

const tour=[
 ['risk','অর্ডার যাচাই','কোন অর্ডার রিভিউ করবেন আর কোনটা সরাসরি কনফার্ম করবেন, তার জন্য আলাদা রিস্ক লিমিট সেট করতে পারেন।',56],
 ['discount','পরিমাণ অনুযায়ী ছাড়','একটি শার্টের দাম ১,২০০ টাকা। দুটি কিনলে যদি ২০০ টাকা ছাড় দিতে চান, সেই শর্ত একবার ঠিক করে রাখুন। কাস্টমার দুটি শার্ট নিলে মোট দাম হবে ২,২০০ টাকা।',48],
 ['offers','আপসেল','শার্টের সঙ্গে মানানসই টাইও বিক্রি করেন? অর্ডারের সময় টাইটি দেখাতে পারেন। পছন্দ হলে কাস্টমার একই অর্ডারে সেটি যোগ করতে পারবেন।',46],
 ['report','বিক্রির হিসাব','কতজন অর্ডার দিলেন আর শেষ পর্যন্ত কতজন পণ্য নিলেন, দুটি হিসাব পাশাপাশি দেখুন। বিক্রির হিসাব করার সময় ফেরত আসা পার্সেলগুলো বাদ দিন।',68]
]
tour.forEach(([image,title,text,lesson],i)=>{
 const option=document.createElement('button')
 option.textContent=title
 option.onclick=()=>{
  for(const other of $('choices').children)other.setAttribute('aria-current',String(other===option))
  $('explain').textContent=text
  $('lessonLink').href='#lesson-'+lesson
  $('detail').dataset.image=image
  const img=$('detail').querySelector('img')
  img.src='screens/'+image+'.webp'
  img.alt='CODFlow · '+title
 }
 $('choices').append(option)
 if(!i)option.click()
})
const viewer=$('viewer')
for(const button of document.querySelectorAll('[data-image]')){
 button.onclick=()=>{
  $('full').src='screens/'+button.dataset.image+'.webp'
  $('full').alt=button.querySelector('img').alt
  $('full').className=''
  $('zoom').textContent='আরও বড় করুন'
  viewer.showModal()
  viewer.querySelector('section').scrollTo(0,0)
 }
}
$('zoom').onclick=()=>{$('zoom').textContent=$('full').classList.toggle('big')?'পুরো ছবি দেখুন':'আরও বড় করুন'}
$('close').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
