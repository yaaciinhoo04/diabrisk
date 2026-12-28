// each row: key | English | Français | العربية
const T=`madeby|Designed and developed by|Conçu et développé par|تصميم وتطوير
scatter|Actual vs predicted|Réel et prédit|الحقيقي مقابل المتوقع
scatterNote|Each dot is a test record. Above the 50% line the model predicts diabetes.|Chaque point est un cas de test. Au-dessus de 50 %, le modèle prédit un diabète.|كل نقطة سجل اختبار. فوق خط 50% يتوقع النموذج الإصابة.
aboutText|A random forest classifier that estimates diabetes risk from eight health measurements.|Une forêt aléatoire qui estime le risque de diabète à partir de huit mesures de santé.|مصنّف الغابة العشوائية يقدّر خطر السكري من ثمانية قياسات صحية.
arch|How the model works|Fonctionnement du modèle|كيف يعمل النموذج
s1|Dataset|Données|البيانات
d1|Kaggle diabetes CSV: eight measurements and an outcome.|CSV Kaggle : huit mesures et un résultat.|ملف Kaggle: ثمانية قياسات ونتيجة.
s2|Cleaning|Nettoyage|التنظيف
d2|Duplicate rows removed. Impossible zeros marked as missing.|Doublons supprimés. Zéros impossibles marqués comme manquants.|حذف الصفوف المكررة واعتبار الأصفار المستحيلة قيماً مفقودة.
s3|Preprocessing|Prétraitement|المعالجة المسبقة
d3|Missing values filled with the training median.|Valeurs manquantes remplacées par la médiane d’entraînement.|تعويض القيم المفقودة بوسيط بيانات التدريب.
s4|Features|Variables|الخصائص
d4|The eight original inputs, with no engineered features.|Les huit entrées d’origine, sans variable créée.|المدخلات الثمانية الأصلية دون خصائص مشتقة.
s5|Training|Entraînement|التدريب
d5|Random forest of 100 trees, stratified 80/20 split.|Forêt de 100 arbres, découpage stratifié 80/20.|غابة من 100 شجرة بتقسيم طبقي 80/20.
s6|Prediction|Prédiction|التنبؤ
d6|The trees’ estimates are averaged into one score.|Les estimations des arbres sont moyennées en un score.|يُحسب متوسط تقديرات الأشجار في درجة واحدة.
perf|Performance on unseen data|Performance sur données nouvelles|الأداء على بيانات جديدة
acc|Accuracy|Exactitude|الدقة
prec|Precision|Précision|الإحكام
rec|Recall|Rappel|الاستدعاء
f1|F1-score|Score F1|مقياس F1
auc|ROC AUC|ROC AUC|ROC AUC
train|training records|enregistrements d’entraînement|سجلاً للتدريب
test|test records|enregistrements de test|سجلاً للاختبار
cm|Confusion matrix|Matrice de confusion|مصفوفة الالتباس
cmNote|Rows show the real outcome, columns the prediction.|Lignes : résultat réel. Colonnes : prédiction.|الصفوف للنتيجة الحقيقية والأعمدة للتنبؤ.
neg|No diabetes|Sans diabète|غير مصاب
pos|Diabetes|Diabète|مصاب
imp|Feature importance|Importance des variables|أهمية الخصائص
impNote|Shows what the forest relies on overall, not why one person got a score, and not cause.|Indique ce que la forêt utilise globalement, ni l’explication d’un cas ni une cause.|تبيّن ما يعتمد عليه النموذج إجمالاً، لا سبب نتيجة فردية ولا علاقة سببية.
limits|Limitations|Limites|حدود النموذج
limitText|Small dataset with many missing values, not clinically validated. It can miss real cases. Results are estimates, not a diagnosis.|Petit jeu de données avec beaucoup de valeurs manquantes, sans validation clinique. Il peut manquer des cas réels. Ce sont des estimations, pas un diagnostic.|بيانات قليلة وفيها قيم مفقودة كثيرة دون تحقق سريري، وقد يفوّت حالات حقيقية. النتائج تقديرات وليست تشخيصاً.
by|Created and developed by Yacine Belasri|Créé et développé par Yacine Belasri|من إنشاء وتطوير Yacine Belasri
work|Data cleaning, model training and testing, and the redesign of a multilingual web interface.|Nettoyage des données, entraînement, tests et refonte d’une interface multilingue.|تنظيف البيانات وتدريب النموذج واختباره وإعادة تصميم واجهة متعددة اللغات.
home|Home|Accueil|الرئيسية
about|About the model|À propos du modèle|حول النموذج
project|Machine learning project|Projet de machine learning|مشروع تعلم آلي
h1a|Know the signals behind|Comprendre les signaux du|تعرّف على مؤشرات
h1b|diabetes|diabète|خطر
h1c|risk|et son risque|السكري
intro|Enter your health measurements to get a model estimate.|Saisissez vos mesures de santé pour obtenir une estimation du modèle.|أدخل قياساتك الصحية لتحصل على تقدير من النموذج.
measure|Your measurements|Vos mesures|قياساتك
pregnancies|Pregnancies|Grossesses|عدد مرات الحمل
glucose|Glucose (mg/dL)|Glucose (mg/dL)|الغلوكوز (mg/dL)
bloodpressure|Diastolic pressure (mmHg)|Pression diastolique (mmHg)|الضغط الانبساطي (mmHg)
skinthickness|Skin thickness (mm)|Épaisseur du pli cutané (mm)|سُمك طية الجلد (mm)
insulin|Insulin (µU/mL)|Insuline (µU/mL)|الإنسولين (µU/mL)
bmi|BMI (kg/m²)|IMC (kg/m²)|مؤشر كتلة الجسم (kg/m²)
dpf|Diabetes pedigree score|Score d’hérédité du diabète|مؤشر وراثة السكري
age|Age (years)|Âge (années)|العمر (سنوات)
go|Estimate my risk|Estimer mon risque|قدّر الخطر
sample|Fill with sample values|Remplir avec un exemple|املأ بقيم تجريبية
result|Result|Résultat|النتيجة
empty|Your estimate will appear here|Votre estimation s’affichera ici|سيظهر التقدير هنا
loading|Calculating…|Calcul en cours…|جارٍ الحساب…
high|Higher estimated risk|Risque estimé plus élevé|خطر تقديري مرتفع
low|Lower estimated risk|Risque estimé plus faible|خطر تقديري منخفض
error|Could not get a result. Check that the server is running, then try again.|Impossible d’obtenir un résultat. Vérifiez que le serveur fonctionne, puis réessayez.|تعذر الحصول على نتيجة. تأكد من تشغيل الخادم ثم أعد المحاولة.
disclaimer|Model score, not a medically validated probability or diagnosis. Please see a doctor.|Score du modèle, ni une probabilité médicalement validée ni un diagnostic. Consultez un médecin.|هذه درجة من النموذج، وليست احتمالاً مثبتاً طبياً ولا تشخيصاً. استشر طبيباً.
again|Try other values|Essayer d’autres valeurs|جرّب قيماً أخرى
required|Enter a number|Saisissez un nombre|أدخل رقماً
range|Allowed range:|Plage autorisée :|المجال المسموح:
step|Check the decimals|Vérifiez les décimales|تحقق من الأرقام العشرية
graph|Accuracy by number of trees|Précision selon le nombre d’arbres|الدقة حسب عدد الأشجار
credit|Design and development by Yacine Belasri|Conception et développement par Yacine Belasri|تصميم وتطوير: Yacine Belasri`;
const D={en:{},fr:{},ar:{}};
T.split('\n').forEach(r=>{const [k,en,fr,ar]=r.split('|');D.en[k]=en;D.fr[k]=fr;D.ar[k]=ar});
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),root=document.documentElement;
const form=$('form'),box=$('.result'),inputs=all('input');
let lang='en',risk=null;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function paint(){
  const s=box.dataset.state;
  $('#status').textContent=D[lang][s==='done'?(risk>=50?'high':'low'):s];
  $('#score').textContent=s==='done'?risk+'%':'–';
  $('#arc').style.strokeDasharray=(s==='done'?risk:0)+' 100';
  box.classList.toggle('hi',s==='done'&&risk>=50);
}
const state=s=>{box.dataset.state=s;paint()};
function setLang(l){
  lang=D[l]?l:'en';root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';all('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));put('lang',lang);
  all('[data-t]').forEach(e=>e.textContent=D[lang][e.dataset.t]);
  inputs.forEach(i=>{if(i.getAttribute('aria-invalid')==='true')check(i)});
  paint();about();
}
function check(i){
  const v=i.validity,m=v.valueMissing||v.badInput?D[lang].required:v.rangeUnderflow||v.rangeOverflow?`${D[lang].range} \u2066${i.min}–${i.max}\u2069`:v.stepMismatch?D[lang].step:'';
  i.nextElementSibling.textContent=m;i.setAttribute('aria-invalid',!!m);return !m;
}
inputs.forEach(i=>i.oninput=()=>{check(i);if(box.dataset.state!=='loading')state('empty')});
form.onsubmit=async e=>{
  e.preventDefault();
  const bad=[...inputs].filter(i=>!check(i));
  if(bad.length)return bad[0].focus();
  const data=new FormData(form),btn=$('.primary');btn.disabled=true;state('loading');
  try{
    const r=await fetch(form.action,{method:'POST',body:data});
    if(!r.ok)throw 0;
    risk=(await r.json()).risk;state('done');box.scrollIntoView({behavior:'smooth',block:'nearest'});
  }catch(err){state('error')}
  btn.disabled=false;
};
$('#sample').onclick=()=>{inputs.forEach(i=>{i.value=i.placeholder;check(i)});state('empty')};
$('#again').onclick=()=>{form.reset();inputs.forEach(i=>{i.nextElementSibling.textContent='';i.removeAttribute('aria-invalid')});state('empty');inputs[0].focus()};
// circle reveal: dark grows out of the button, light pulls back into it
$('#theme').onclick=e=>{
  const dark=root.dataset.theme!=='dark';
  const apply=()=>{root.dataset.theme=dark?'dark':'light';put('theme',root.dataset.theme)};
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return apply();
  const b=e.currentTarget.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;
  const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  root.classList.add('theming');root.classList.toggle('shrink',!dark);
  const tr=document.startViewTransition(apply);
  tr.ready.then(()=>{
    const f=[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`];
    root.animate({clipPath:dark?f:f.reverse()},{duration:700,easing:'ease-in-out',fill:'both',pseudoElement:`::view-transition-${dark?'new':'old'}(root)`});
  });
  tr.finished.finally(()=>root.classList.remove('theming','shrink'));
};
// ripple wherever something is tapped
addEventListener('pointerdown',e=>{
  const d=document.createElement('span');d.className='tap';
  d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';
  document.body.append(d);setTimeout(()=>d.remove(),600);
});
all('[data-l]').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
const KEYS=['pregnancies','glucose','bloodpressure','skinthickness','insulin','bmi','dpf','age'];
function about(){
  const t=D[lang];
  $('#split').textContent=`${E.train} ${t.train} · ${E.test} ${t.test}`;
  $('#metrics').innerHTML=['acc','rec','auc'].map(k=>[k,E.metrics[k]]).map(([k,v])=>`<div class="card"><dd dir="ltr" data-v="${k==='auc'?v:v*100}" data-d="${k==='auc'?3:1}" data-u="${k==='auc'?'':'%'}"></dd><dt>${t[k]}</dt></div>`).join('');
  $('#cm').innerHTML=`<span></span><em>${t.neg}</em><em>${t.pos}</em>`+E.cm.map((r,i)=>`<em>${t[i?'pos':'neg']}</em>`+r.map((n,k)=>`<b class="${i===k?'ok':''}" title="${(100*n/(r[0]+r[1])).toFixed(1)}%">${n}</b>`).join('')).join('');
  const y=p=>220-p*200;
  $('#dots').innerHTML=[0,.5,1].map(v=>`<line class="${v===.5?'mid':''}" x1="44" x2="310" y1="${y(v)}" y2="${y(v)}"/><text x="6" y="${y(v)+4}">${v*100}%</text>`).join('')+['neg','pos'].map((c,i)=>`<text text-anchor="middle" x="${110+i*135}" y="244">${t[c]}</text>`).join('')+E.pts.map(([a,p],i)=>`<circle class="${a?'pos':'neg'}" style="animation-delay:${i*5}ms" cx="${110+a*135+(i*37)%71-35}" cy="${y(p)}" r="3.5"><title>${t[a?'pos':'neg']}: ${Math.round(p*100)}%</title></circle>`).join('');
  const top=Math.max(...E.imp);
  $('#imp').innerHTML=E.imp.map((v,i)=>[v,KEYS[i]]).sort((a,b)=>b[0]-a[0]).map(([v,k])=>`<div class="bar" title="${(v*100).toFixed(1)}%"><span>${t[k]}</span><span dir="ltr">${(v*100).toFixed(1)}%</span><i style="width:${100*v/top}%"></i></div>`).join('');
  count();
}
function count(){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,t0=performance.now();
  const step=now=>{const p=calm?1:Math.max(0,Math.min(1,(now-t0)/1000));
    all('[data-v]').forEach(e=>e.textContent=(e.dataset.v*p*(2-p)).toFixed(e.dataset.d)+e.dataset.u);
    if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function route(){
  const h=location.hash==='#about'?'about':'home';
  all('.view').forEach(v=>v.hidden=v.id!==h);
  all('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+h));
}
addEventListener('hashchange',()=>{route();count();scrollTo(0,0)});
root.dataset.theme=get('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
setLang(get('lang'));route();
