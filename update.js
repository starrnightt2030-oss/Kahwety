// التحديثات: إشعار أول ما اللعبة تفتح باللي اتغير، وتنبيه لو نزل جديد وإنت بتلعب
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, me = +window.BUILD || 0;
/* الجديد في كل نسخة. الأحدث فوق، والرقم = النسخة اللي نزل فيها */
const LOG = [
  { b: 31, l: [['ic_map', 'كل محافظة بقى ليها منظرها: بحر إسكندرية وقلعتها، والأهرامات، ومعابد الأقصر، وبيوت النوبة'], ['ic_lantern', 'التفتيش وصل! الحي والصحة ومباحث الكهربا والظابط، وكل زيارة ليها لعبة'], ['ic_shop', 'الغرامة اللي ماتدفعتش بتشمّع القهوة، ولك طريقة تفتحها'], ['ic_head', 'الشحات بقى كل كلامه بصوته']] },
  { b: 30, l: [['ic_screen', 'كل الناس اتنحتت من جديد: وشوش وأجسام طبيعية وهدوم ليها طيّات'], ['ic_slip', 'حركة الإيدين والصينية والآلات بقت راكبة على الجسم'], ['ic_bolt', 'اتصلحت الرعشة اللي كانت بتظهر لحظة وانت بتلعب']] },
  { b: 29, l: [['ic_screen', 'صورة أوضح بكتير من غير بكسلة، وحركة أخف على الموبايل'], ['it_radio', 'زرار الراديو طلع فوق في الشريط ومابقاش يفتح بالغلط'], ['ic_note', 'موسيقى المقدمة بتشتغل لوحدها من غير كلام وراها']] },
  { b: 28, l: [['ic_bolt', 'التحديثات بقت أسرع، ولو النت وقف تقدر تلعب والتحديث يكمّل بعدين']] },
  { b: 27, l: [['ic_head', 'راديو التسعينات انضم للراديو']] },
  { b: 26, l: [['ic_slip', 'حركة أنعم: اللعبة بتقيس سرعة موبايلك وتظبط الدقة لوحدها']] },
  { b: 25, l: [['it_radio', 'الراديو بقى له زرار وإنت بتلعب، وبشكل جديد فيه الصوت والمحطات'], ['ic_gear', 'قائمة استراحة: افتح الإعدادات أو الخريطة من جوه الوردية']] },
  { b: 24, l: [['ic_screen', 'محرك 3D حقيقي: كاميرا بعمق، وضل ونور، والناس بتمشي وتقعد وتشاور بجد'], ['ic_head', 'الشخصيات رجعت بشكلها الأول، بس مجسّمة'], ['ic_map', 'خريطة مجسّمة لـ 27 محافظة، 12 ليلة في كل واحدة. اتنقل بينهم يمين وشمال'], ['ic_tabla', 'كل ليلة عرض: الزفة، بدرية، كاسيتا، الأراجوز، ست أمثال، والنجم فايق نور'], ['ic_shop', 'إدارة القهوة: صبيان وتموين وبطولة ومنافس وألبوم حكايات'], ['ic_calm', 'أيام رايقة وأيام زحمة، والزباين بتزيد مع سمعتك'], ['ic_gift', 'شاشة الهدايا والإعدادات والقائمة الرئيسية بشكل جديد']] },
  { b: 23, l: [['ic_screen', 'كل القهوة والشارع والشخصيات بقوا مجسّمين 3D'], ['ic_table', 'ترابيزات مربعة بأربع كراسي، وأصحاب وعائلات بيقعدوا سوا'], ['ic_shisha', 'الشيشة اشتغلت من الليلة التانية، و14 مشروب جديد'], ['ic_tabla', 'الزفة وكاسيتا والخناقات بقوا ييجوا من أول الليالي'], ['ic_domino', 'رهان على المشاريب، والخصم قاعد قدامك وبيستفزّك'], ['ic_coin', 'التقرير بيطلع على طول، وبعده الخريطة والليلة اللي بعدها'], ['ic_news', 'حفظ تلقائي: الوردية بترجع من مكان ما وقفت'], ['ic_mic', 'كل كلام زيكا والأمثال الستين بالصوت، وصوت الناس بقى أعلى'], ['ic_quran', 'مصدر رسمي تاني لإذاعة القرآن الكريم']] },
  { b: 22, l: [['ic_mic', '26 شخصية بقوا بيتكلموا بصوتهم: نعمة وعم صابر وحسام وكاسيتا وبدرية والباعة'], ['ic_book', 'ست أمثال بتقول 30 مثل بصوتها']] },
  { b: 21, l: [['ic_note', 'موسيقتك مكان المقدمة: زرار «موسيقتك» في القائمة الرئيسية، وبتفضل شغالة طول ما إنت فيها'], ['ic_mic', 'بدرية بتغني كل مرة تيجي، وأغنية مختلفة كل زيارة']] },
  { b: 19, l: [['ic_tabla', 'كاسيتا بترننج التسعينات والكاسيت على كتفه، والقهوة كلها بترقص'], ['ic_kawkab', 'إذاعة الأغاني والشرق الأوسط ونجوم إف إم'], ['ic_quran', 'تذكير الصلاة اتصلّح، والتطبيق مابقاش يقفل بعد التحديث']] },
  { b: 18, l: [['ic_street', 'صفوف منظمة للترابيزات، والطلب اللي أخدته بيبقى أخضر'], ['ic_mic', 'إذاعة القرآن الكريم اتصلّحت'], ['ic_slip', 'الخناقة بقت جولة قتال: بوكس وصدّ وشبشب'], ['ic_screen', 'شاشة ماتش في القهوة، وتقدر تشتري لحد 3'], ['ic_mic', 'بدرية بتغنّي، والقهوة بتسقّف'], ['ic_capp', '11 مشروب جديد بيظهروا مع المراحل'], ['ic_domino', 'خصوم أذكى بيتطوروا معاك'], ['ic_star', 'مفاجأة مختلفة كل ليلة، وجرافيك ألترا']] },
  { b: 17, l: [['ic_note', 'مقدمة للعبة، وزفة بالعريس والعروسة'], ['ic_shop', 'بتاع الزيت وبتاع اللفت'], ['ic_mic', 'شاشة «أصواتي»']] }
];
const row = ([i, t]) => `<div class="nws"><img src="a/${i}.png" alt=""><p>${t}</p></div>`;
function news(from) { const l = LOG.filter(x => x.b > from && x.b <= Math.max(me, LOG[0].b)).flatMap(x => x.l).slice(0, 9); if (!l.length) return false; T.modal(`<h2>نزل تحديث جديد!</h2><p style="text-align:center">إنت دلوقتي على النسخة ${me}. الجديد:</p>${l.map(row).join('')}<button class="btn" id="mA">يلا نشوف</button>`); $('mA').onclick = T.shut; return true; }
/* إشعار بينزل من فوق */
function bar(text, act, f) { let e = $('upB'); if (!e) { e = document.createElement('div'); e.id = 'upB'; document.body.append(e); } e.innerHTML = '<p></p>' + (act ? '<button class="go"></button>' : '') + '<button class="x" aria-label="اقفل الإشعار">✕</button>'; e.firstChild.textContent = text; if (act) { e.children[1].textContent = act; e.children[1].onclick = f; } e.lastChild.onclick = () => e.classList.remove('show'); requestAnimationFrame(() => e.classList.add('show')); if (!act) setTimeout(() => e.classList.remove('show'), 5000); }
const send = m => window.KahwetyUpdate && KahwetyUpdate.postMessage(m);
window.__upd = (state, b) => { window.__updS = state;
  if (state === 'available') bar(`فيه تحديث جديد: النسخة ${b}`, 'حدّث دلوقتي', () => { const S = window.__play && __play.S; if (S && !S.over && !confirmed()) return; send('go'); });
  else if (state === 'unreachable') bar('مش قادر أوصل للتحديثات. اتأكد من النت.', 'جرّب تاني', () => { bar('بدوّر على تحديث..'); send('check'); });
  else if (state === 'latest' && asked) bar(`إنت على آخر نسخة: ${b}`); asked = false; };
let asked = false, sure = 0; const confirmed = () => { if (Date.now() - sure < 6000) return true; sure = Date.now(); bar('الوردية هتتقفل. دوس تاني لو موافق.', 'حدّث', () => send('go')); return false; };
window.__updBtn = box => { if (!window.KahwetyUpdate) return; const b = document.createElement('button'); b.className = 'btn b'; b.textContent = 'دوّر على تحديث'; b.onclick = () => { asked = true; bar('بدوّر على تحديث..'); send('check'); }; box.after(b); };
/* أول فتحة بعد التحديث */
if (me) { const old = cfg.build || 0, veteran = Object.keys(cfg.stars || {}).length > 0; if (old !== me) { cfg.build = me; if (veteran || old) { cfg.seen = 1; const go = () => { if (T.shown() || (window.__play && __play.S) || $('story').classList.contains('show')) return setTimeout(go, 1500); if (news(old || me - 1)) T.save(); }; setTimeout(go, 700); } T.save(); } }
window.__news = news;
}
