
/* ========= البيانات ========= */
const SUBJECTS = [
  { code:"ENG",  name:"اللغة الإنجليزية", doctor:"د/ مبروك إسماعيل",
    pdfs:[ {title:"المحاضرة 1",url:"https://drive.google.com/file/d/1YXmuqAsZ4yDU8LuRMDDZwRZPiI2BnONp/view?usp=drive_link"}, {title:"المحاضرة 2",url:""}, {title:"المحاضرة 3",url:""}, {title:"تمارين 1",url:""}, {title:"تمارين 2",url:""} ] },
  { code:"PHYS", name:"فيزياء", doctor:"د/ جمال عبد الحكيم",
    pdfs:[ {title:"Lecture 1",url:"./فيزياء/Mathematics 2026"}, {title:"Lecture 2",url:""}, {title:"Sheets 1",url:""}, {title:"Sheets 2",url:""}, {title:"Lab Intro",url:""} ] },
  { code:"ICS",  name:"مقدمة في علوم الحاسب", doctor:"د/ مجدي عبد البر",
    pdfs:[ {title:"Lecture 1",url:""}, {title:"Lecture 2",url:""}, {title:"Lecture 3",url:""}, {title:"Sheet 1",url:""}, {title:"Sheet 2",url:""} ] },
  { code:"MIS",  name:"مقدمة في نظم المعلومات", doctor:"د/ أحمد أمين",
    pdfs:[ {title:"Intro",url:""}, {title:"Chapter 1",url:""}, {title:"Chapter 2",url:""}, {title:"Quiz 1",url:""}, {title:"Quiz 2",url:""} ] },
  { code:"CALC", name:"تفاضل وتكامل", doctor:"د/ حسن صلاح",
    pdfs:[ {title:"محاضرة 1",url:""}, {title:"محاضرة 2",url:""}, {title:"محاضرة 3",url:""}, {title:"سكشن 1",url:""}, {title:"سكشن 2",url:""} ] },
  { code:"MATH0",name:"Math 0",  doctor:"د/ جمال عبد الحكيم",
    pdfs:[ {title:"Lecture A",url:""}, {title:"Lecture B",url:""}, {title:"Examples",url:""}, {title:"Sheet A",url:""}, {title:"Sheet B",url:""} ] },
];

const SCHEDULE = {
  "السبت":[
    { title:"محاضرة لغة إنجليزية", teacher:"د/ مبروك إسماعيل", room:"ق 406", time:"8:30 – 10:30" },
    { title:"محاضرة مقدمة في علوم الحاسب", teacher:"د/ مجدي عبد البر", room:"ق 406", time:"10:30 – 12:30" },
    { title:"سكشن مقدمة في علوم الحاسب", teacher:"م/ طاهر أبو زيد", room:"معمل 506", time:"12:30" },
    { title:"سكشن مقدمة في علوم الحاسب", teacher:"م/ حسين البطران", room:"ق 405", time:"12:30" },
    { title:"سكشن فيزياء", teacher:"م/ فاطمة إسماعيل", room:"ق 408", time:"2:00" },
  ],
  "الاثنين":[
    { title:"محاضرة فيزياء", teacher:"د/ جمال عبد الحكيم", room:"ق 301", time:"8:30 – 10:30" },
    { title:"محاضرة مقدمة في نظم المعلومات", teacher:"د/ أحمد أمين", room:"", time:"10:30 – 12:30" },
    { title:"سكشن نظم المعلومات", teacher:"م/ طاهر أبو زيد", room:"معمل 506", time:"12:30" },
    { title:"سكشن علوم حاسب", teacher:"م/ حسين البطران", room:"ق 405", time:"12:30" },
  ],
  "الأربعاء":[
    { title:"محاضرة تفاضل وتكامل", teacher:"د/ حسن صلاح", room:"ق 101", time:"8:30 – 10:30" },
    { title:"سكشن تفاضل وتكامل", teacher:"م/ طارق عصام", room:"ق 503", time:"10:30" },
  ],
  "الخميس":[
    { title:"Math 0", teacher:"د/ جمال عبد الحكيم", room:"", time:"8:30" },
    { title:"سكشن تفاضل وتكامل", teacher:"م/ طارق عصام", room:"ق 206", time:"—" },
    { title:"سكشن إنجليزي", teacher:"م/ هبة أشرف أحمد", room:"ق 406", time:"12:30" },
  ],
};

/* ========= أدوات ========= */
const $ = (s, r=document)=>r.querySelector(s);
const $$ = (s, r=document)=>Array.from(r.querySelectorAll(s));

/* الساعة 12 ساعة */
function updateClock(){
  const n=new Date(); let h=n.getHours(), m=String(n.getMinutes()).padStart(2,'0');
  const ampm=h>=12?'PM':'AM'; h=h%12||12;
  $('#clock').textContent=`${String(h).padStart(2,'0')}:${m} ${ampm}`;
}
setInterval(updateClock,1000); updateClock();

/* الثيم */
const themeToggle=$('#theme-toggle');
function applyTheme(t){document.documentElement.setAttribute('data-theme',t);localStorage.setItem('shaheen-theme',t);themeToggle.checked=(t==='light');}
themeToggle.addEventListener('change',e=>applyTheme(e.target.checked?'light':'dark'));
applyTheme(localStorage.getItem('shaheen-theme')||'dark');

/* تسجيل الدخول */
const loginScreen=$('#login-screen');
$('#login-form').addEventListener('submit',(e)=>{
  e.preventDefault();
  const name=$('#username').value.trim();
  const pass=$('#password').value.trim().toLowerCase();
  if(!name) return alert('من فضلك اكتب اسمك');
  if(pass!=='cs') return alert('كلمة المرور غير صحيحة');
  localStorage.setItem('shaheen-user',name);
  loginScreen.style.display='none';
  setWelcome(name);
});
const savedUser=localStorage.getItem('shaheen-user');
if(savedUser){loginScreen.style.display='none';setWelcome(savedUser);}
function setWelcome(name){$('#welcome-text').textContent=`أهلًا ${name}، بالتوفيق يا بشمهندس/ة `;}

/* بطاقات المواد */
const subjectsWrap=$('#subjects');
function renderSubjects(){
  subjectsWrap.innerHTML='';
  SUBJECTS.forEach(sub=>{
    const card=document.createElement('article');
    card.className='card';
    card.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div class="badge">${sub.code}</div>
        <div class="doctor">${sub.doctor}</div>
      </div>
      <strong>${sub.name}</strong>
      <p class="muted" style="margin:0">اضغط لعرض ملفات المادة</p>
    `;
    card.addEventListener('click',()=>openSheet(sub));
    subjectsWrap.appendChild(card);
  });
}
renderSubjects();

/* ===== Center Sheet (من نص الشاشة) ===== */
const backdrop=$('#backdrop'); const sheet=$('#sheet'); const filesGrid=$('#files-grid'); const sheetTitle=$('#sheet-title');
$('#sheet-close').addEventListener('click',closeSheet);
backdrop.addEventListener('click',e=>{ if(e.target===backdrop) closeSheet(); });
window.addEventListener('keydown',e=>{ if(e.key==='Escape') closeSheet(); });

function openSheet(sub){
  sheetTitle.textContent=`${sub.name} — ${sub.code}`;
  filesGrid.innerHTML='';
  const list=(sub.pdfs && sub.pdfs.length)?sub.pdfs.slice(0,5):Array.from({length:5},(_,i)=>({title:`ملف ${i+1}`, url:""}));
  list.forEach(f=>filesGrid.appendChild(makeFileItem(f,sub)));
  backdrop.classList.add('open');
  // تأخير صغير لبدء الأنيميشن بعد ظهور الخلفية
  requestAnimationFrame(()=>sheet.classList.add('open'));
  document.body.style.overflow='hidden';
}
function closeSheet(){
  sheet.classList.remove('open');
  // بعد انتهاء الأنيميشن، نقفل الخلفية
  setTimeout(()=>{ backdrop.classList.remove('open'); document.body.style.overflow=''; }, 200);
}

function makeFileItem(file,sub){
  const item=document.createElement('div'); item.className='file-item';
  const title=document.createElement('div'); title.className='file-title'; title.textContent=file.title||'ملف';
  const actions=document.createElement('div'); actions.style.display='flex'; actions.style.flexWrap='wrap'; actions.style.gap='8px';
  const openBtn=document.createElement('button'); openBtn.className='btn'; openBtn.textContent='Open';
  openBtn.addEventListener('click',()=>{ if(!file.url) return alert('أضف رابط الملف من الكود (url)'); openPdf(file.url,`${sub.code} — ${file.title||'File'}`); });
  const dl=document.createElement('a'); dl.className='btn success'; dl.textContent='Download'; dl.href=file.url||'javascript:void(0)'; if(file.url) dl.setAttribute('download','');
  actions.append(openBtn,dl); item.append(title,actions); return item;
}

/* ===== الجدول ===== */
const scheduleGrid=$('#schedule-grid');
function renderSchedule(){
  scheduleGrid.innerHTML='';
  Object.entries(SCHEDULE).forEach(([day,items])=>{
    const col=document.createElement('div'); col.className='day';
    const h=document.createElement('h4'); h.textContent=day; col.appendChild(h);
    items.forEach(it=>{
      const slot=document.createElement('div'); slot.className='slot';
      slot.innerHTML=`<div class="title">${it.title}</div>
                      <div class="meta">${it.teacher}${it.room?' — '+it.room:''}${it.time?' — '+it.time:''}</div>`;
      col.appendChild(slot);
    });
    scheduleGrid.appendChild(col);
  });
}
renderSchedule();

/* ===== PDF Modal ===== */
const pdfModal=$('#pdf-modal'); const pdfTitle=$('#pdf-title'); const pdfFrame=$('#pdf-frame');
$('#pdf-close').addEventListener('click',()=>pdfModal.classList.remove('open'));
function openPdf(url,title){ pdfTitle.textContent=title; pdfFrame.src=ur; pdfModal.classList.add('open'); }
