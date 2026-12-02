import { initializeApp } from "./vendor/firebase-app.js";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "./vendor/firebase-app-check.js";
import { initializeAuth, indexedDBLocalPersistence, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "./vendor/firebase-auth.js";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, onSnapshot, setDoc, addDoc, deleteDoc, terminate, clearIndexedDbPersistence } from "./vendor/firebase-firestore.js";

// ---------- Languages ----------
// Group names are stored in English and only shown translated, so changing language never changes the data.
const GROUPS=["Fruit","Vegetables","Bread","Dairy & Eggs","Meat","Fish","Pantry","Frozen","Drinks","Snacks","Household","Other"];
const T={
sq:{appName:"Pazari ynë",tagline:"Lista e familjes",tabFoods:"Ushqimet",tabDishes:"Gatimet",tabShop:"Pazari",
 loginIntro:"Hyr një herë. Aplikacioni të mban mend.",idLabel:"ID-ja jote",passphrase:"Fraza sekrete",numbers8:"8 shifrat",signIn:"Hyr",need8:"Shkruaj saktësisht 8 shifra.",forgotInfo:"Harrove frazën ose shifrat? Pyet administratorin e listës.",captcha:"Mbrohet nga reCAPTCHA e Google.",
 badLogin:"ID-ja, fraza ose shifrat nuk janë të sakta.",waitMin:m=>`Shumë përpjekje të gabuara. Prit ${m} min.`,tooMany:"Shumë përpjekje. Hyrja është ndalur përkohësisht. Provo më vonë.",noNet:"Nuk ka internet. Provo sërish kur të kesh sinjal.",
 addFind:"Shto ose gjej një ushqim",add:"Shto",foodsHint:"Prek rrethin për ta vënë ushqimin në listën e blerjes.",signOut:"Dil",otherStore:"Dyqan tjetër",orderBtn:"Rendit kategoritë",orderTitle:n=>`Renditja te ${n}`,orderHint:"E para = afër hyrjes. E fundit = afër arkës.",reset:"Rikthe",up:"Më lart",down:"Më poshtë",categories:"Kategoritë",newCategory:"+ Kategori e re…",catName:"Emri i kategorisë",noCats:"Ende pa kategori të tuat.",catHint:"Ushqimet e një kategorie të fshirë kalojnë te Të tjera.",catExists:"Kjo kategori ekziston tashmë.",close:"Mbyll",
 noFoods:"Ende pa ushqime.<br>Shkruaj një emër lart, zgjidh grupin dhe shtyp Shto.",noMatch:n=>`Nuk ka ushqim me emrin “${n}”.<br>Shtyp Shto për ta ruajtur.`,
 newDishBtn:"+ Gatim i ri",dishesHint:"Shtyp “Shto në listë” dhe të gjithë përbërësit shkojnë në listën e blerjes.",noDishes:"Ende pa gatime.<br>Shtyp “Gatim i ri”, jepi një emër dhe zgjidh ushqimet.",
 addToList:"Shto në listë",onList:"✓ Në listë",edit:"Ndrysho",noFoodsYet:"Ende pa ushqime",newDish:"Gatim i ri",editDish:"Ndrysho gatimin",dishName:"Emri i gatimit",dishExample:"P.sh. Tavë kosi",
 foodsInDish:"Ushqimet në këtë gatim",findFood:"Gjej një ushqim",inDish:n=>`Në këtë gatim (${n})`,addNamed:n=>`Shto “${n}”`,notFound:"Nuk u gjet. Zgjidh grupin dhe shtyp Shto për ta bërë ushqim të ri.",typeToAdd:"Ende pa ushqime. Shkruaj një emër lart për të shtuar.",deleteDish:"Fshi gatimin",
 cancel:"Anulo",save:"Ruaj",delete:"Fshi",editFood:"Ndrysho ushqimin",name:"Emri",group:"Grupi",
 toGet:"Për të marrë",basket:"Shporta",allDone:"Mbaruam!",listEmpty:"Lista është bosh. Shko te Ushqimet dhe prek ato që të duhen.",tapWhenIn:"Prek një ushqim kur ta kesh në karrocë.",doneShopping:"Mbarova pazarin",cooking:"Gatuajmë:",
 finishQ:"Ta mbyllim pazarin?",finishTxt:(b,l)=>`${b} ${b===1?"artikull":"artikuj"} në shportë do të dalin nga lista.`+(l?` ${l} që nuk u gjetën mbeten në listë për herën tjetër.`:""),notYet:"Jo ende",yesFinish:"Po, mbaro",
 dishAdded:(d,n)=>`${d}: ${n} ${n===1?"ushqim u shtua":"ushqime u shtuan"} në listë`,dishRemoved:d=>`${d} u hoq nga lista`,dishEmpty:"Ky gatim nuk ka ende ushqime. Shtyp Ndrysho për të shtuar.",
 offline:"Nuk ka sinjal. Prekjet ruhen dhe sinkronizohen më vonë.",saveFail:"Ruajtja dështoi. Do të provojë sërish kur të ketë sinjal.",denied:"Kjo llogari nuk lejohet ta ndryshojë listën.",deniedRead:"Kjo llogari nuk lejohet ta shohë listën.",stopped:"Lista ndaloi së përditësuari. Mbylle dhe hape sërish aplikacionin.",
 less:"Më pak",more:"Më shumë",
 groups:["Fruta","Perime","Bukë","Bulmet & vezë","Mish","Peshk","Qilari","Të ngrira","Pije","Ushqime të lehta","Shtëpiake","Të tjera"]},
en:{appName:"Our Shopping",tagline:"The family list",tabFoods:"Foods",tabDishes:"Dishes",tabShop:"Shop",
 loginIntro:"Sign in once. The app remembers you.",idLabel:"Your ID",passphrase:"Passphrase",numbers8:"8 numbers",signIn:"Sign in",need8:"Type exactly 8 numbers.",forgotInfo:"Forgot your passphrase or numbers? Ask the list's admin.",captcha:"Protected by Google reCAPTCHA.",
 badLogin:"The ID, passphrase or numbers are not right.",waitMin:m=>`Too many wrong tries. Wait ${m} min.`,tooMany:"Too many tries. Sign-in is paused for a while. Try again later.",noNet:"No internet. Try again when you have signal.",
 addFind:"Add or find a food",add:"Add",foodsHint:"Tap the circle to put a food on the shopping list.",signOut:"Sign out",otherStore:"Other store",orderBtn:"Set category order",orderTitle:n=>`Order at ${n}`,orderHint:"First = near the entrance. Last = near the checkout.",reset:"Reset",up:"Up",down:"Down",categories:"Categories",newCategory:"+ New category…",catName:"Category name",noCats:"No categories of your own yet.",catHint:"Foods in a deleted category move to Other.",catExists:"This category already exists.",close:"Close",
 noFoods:"No foods yet.<br>Type a name above, pick a group and tap Add.",noMatch:n=>`No food called “${n}”.<br>Tap Add to save it.`,
 newDishBtn:"+ New dish",dishesHint:"Tap “Add to list” and all foods of that dish go on the shopping list.",noDishes:"No dishes yet.<br>Tap “New dish”, give it a name and pick its foods.",
 addToList:"Add to list",onList:"✓ On list",edit:"Edit",noFoodsYet:"No foods yet",newDish:"New dish",editDish:"Edit dish",dishName:"Dish name",dishExample:"For example: Lentil soup",
 foodsInDish:"Foods in this dish",findFood:"Find a food",inDish:n=>`In this dish (${n})`,addNamed:n=>`Add “${n}”`,notFound:"Not found. Pick a group and tap Add to make it a new food.",typeToAdd:"No foods yet. Type a name above to add one.",deleteDish:"Delete dish",
 cancel:"Cancel",save:"Save",delete:"Delete",editFood:"Edit food",name:"Name",group:"Group",
 toGet:"To get",basket:"Basket",allDone:"All done!",listEmpty:"The list is empty. Go to Foods and tap what you need.",tapWhenIn:"Tap a food when it is in your cart.",doneShopping:"Done shopping",cooking:"Cooking:",
 finishQ:"Finish shopping?",finishTxt:(b,l)=>`${b} item${b===1?"":"s"} in the basket will leave the list.`+(l?` ${l} not found will stay on the list for next time.`:""),notYet:"Not yet",yesFinish:"Yes, finish",
 dishAdded:(d,n)=>`${d}: ${n} food${n===1?"":"s"} added to the list`,dishRemoved:d=>`${d} taken off the list`,dishEmpty:"This dish has no foods yet. Tap Edit to add some.",
 offline:"No signal. Your taps are saved and will sync later.",saveFail:"Could not save. It will try again when you have signal.",denied:"This account is not allowed to change the list.",deniedRead:"This account is not allowed to see the list.",stopped:"The list stopped updating. Close and reopen the app.",
 less:"Less",more:"More",
 groups:["Fruit","Vegetables","Bread","Dairy & eggs","Meat","Fish","Pantry","Frozen","Drinks","Snacks","Household","Other"]},
nl:{appName:"Onze boodschappen",tagline:"De lijst van het gezin",tabFoods:"Producten",tabDishes:"Gerechten",tabShop:"Winkel",
 loginIntro:"Log één keer in. De app onthoudt je.",idLabel:"Jouw ID",passphrase:"Wachtzin",numbers8:"8 cijfers",signIn:"Inloggen",need8:"Typ precies 8 cijfers.",forgotInfo:"Wachtzin of cijfers vergeten? Vraag de beheerder van de lijst.",captcha:"Beschermd door Google reCAPTCHA.",
 badLogin:"ID, wachtzin of cijfers kloppen niet.",waitMin:m=>`Te vaak fout geprobeerd. Wacht ${m} min.`,tooMany:"Te veel pogingen. Inloggen is tijdelijk gepauzeerd. Probeer het later opnieuw.",noNet:"Geen internet. Probeer het opnieuw als je bereik hebt.",
 addFind:"Product toevoegen of zoeken",add:"Toevoegen",foodsHint:"Tik op het rondje om een product op de boodschappenlijst te zetten.",signOut:"Uitloggen",otherStore:"Andere winkel",orderBtn:"Volgorde instellen",orderTitle:n=>`Volgorde bij ${n}`,orderHint:"Eerste = bij de ingang. Laatste = bij de kassa.",reset:"Herstellen",up:"Omhoog",down:"Omlaag",categories:"Categorieën",newCategory:"+ Nieuwe categorie…",catName:"Naam van de categorie",noCats:"Nog geen eigen categorieën.",catHint:"Producten uit een verwijderde categorie gaan naar Overig.",catExists:"Deze categorie bestaat al.",close:"Sluiten",
 noFoods:"Nog geen producten.<br>Typ hierboven een naam, kies een groep en tik op Toevoegen.",noMatch:n=>`Geen product met de naam “${n}”.<br>Tik op Toevoegen om het op te slaan.`,
 newDishBtn:"+ Nieuw gerecht",dishesHint:"Tik op “Op de lijst” en alle producten van dat gerecht komen op de boodschappenlijst.",noDishes:"Nog geen gerechten.<br>Tik op “Nieuw gerecht”, geef het een naam en kies de producten.",
 addToList:"Op de lijst",onList:"✓ Op de lijst",edit:"Wijzigen",noFoodsYet:"Nog geen producten",newDish:"Nieuw gerecht",editDish:"Gerecht wijzigen",dishName:"Naam van het gerecht",dishExample:"Bijvoorbeeld: Linzensoep",
 foodsInDish:"Producten in dit gerecht",findFood:"Product zoeken",inDish:n=>`In dit gerecht (${n})`,addNamed:n=>`“${n}” toevoegen`,notFound:"Niet gevonden. Kies een groep en tik op Toevoegen om het als nieuw product op te slaan.",typeToAdd:"Nog geen producten. Typ hierboven een naam om er een toe te voegen.",deleteDish:"Gerecht verwijderen",
 cancel:"Annuleren",save:"Opslaan",delete:"Verwijderen",editFood:"Product wijzigen",name:"Naam",group:"Groep",
 toGet:"Nog halen",basket:"Mandje",allDone:"Alles binnen!",listEmpty:"De lijst is leeg. Ga naar Producten en tik aan wat je nodig hebt.",tapWhenIn:"Tik op een product als het in je kar ligt.",doneShopping:"Klaar met winkelen",cooking:"We koken:",
 finishQ:"Klaar met winkelen?",finishTxt:(b,l)=>`${b} ${b===1?"product":"producten"} in het mandje ${b===1?"gaat":"gaan"} van de lijst.`+(l?` ${l} niet gevonden ${l===1?"blijft":"blijven"} op de lijst voor de volgende keer.`:""),notYet:"Nog niet",yesFinish:"Ja, klaar",
 dishAdded:(d,n)=>`${d}: ${n} ${n===1?"product":"producten"} op de lijst gezet`,dishRemoved:d=>`${d} van de lijst gehaald`,dishEmpty:"Dit gerecht heeft nog geen producten. Tik op Wijzigen om ze toe te voegen.",
 offline:"Geen bereik. Je wijzigingen worden bewaard en later gesynchroniseerd.",saveFail:"Opslaan mislukt. Het wordt opnieuw geprobeerd zodra je bereik hebt.",denied:"Dit account mag de lijst niet wijzigen.",deniedRead:"Dit account mag de lijst niet zien.",stopped:"De lijst wordt niet meer bijgewerkt. Sluit de app en open hem opnieuw.",
 less:"Minder",more:"Meer",
 groups:["Fruit","Groente","Brood","Zuivel & eieren","Vlees","Vis","Voorraadkast","Diepvries","Drinken","Snacks","Huishouden","Overig"]},
de:{appName:"Unser Einkauf",tagline:"Die Liste der Familie",tabFoods:"Lebensmittel",tabDishes:"Gerichte",tabShop:"Einkauf",
 loginIntro:"Einmal anmelden. Die App merkt sich dich.",idLabel:"Deine ID",passphrase:"Passphrase",numbers8:"8 Ziffern",signIn:"Anmelden",need8:"Gib genau 8 Ziffern ein.",forgotInfo:"Passphrase oder Ziffern vergessen? Frag den Verwalter der Liste.",captcha:"Geschützt durch Google reCAPTCHA.",
 badLogin:"ID, Passphrase oder Ziffern stimmen nicht.",waitMin:m=>`Zu viele falsche Versuche. Warte ${m} Min.`,tooMany:"Zu viele Versuche. Die Anmeldung ist vorübergehend gesperrt. Versuche es später erneut.",noNet:"Kein Internet. Versuche es erneut, wenn du Empfang hast.",
 addFind:"Lebensmittel hinzufügen oder suchen",add:"Hinzufügen",foodsHint:"Tippe auf den Kreis, um ein Lebensmittel auf die Einkaufsliste zu setzen.",signOut:"Abmelden",otherStore:"Anderer Laden",orderBtn:"Reihenfolge festlegen",orderTitle:n=>`Reihenfolge bei ${n}`,orderHint:"Erste = am Eingang. Letzte = an der Kasse.",reset:"Zurücksetzen",up:"Nach oben",down:"Nach unten",categories:"Kategorien",newCategory:"+ Neue Kategorie…",catName:"Name der Kategorie",noCats:"Noch keine eigenen Kategorien.",catHint:"Lebensmittel einer gelöschten Kategorie wandern zu Sonstiges.",catExists:"Diese Kategorie gibt es schon.",close:"Schließen",
 noFoods:"Noch keine Lebensmittel.<br>Gib oben einen Namen ein, wähle eine Gruppe und tippe auf Hinzufügen.",noMatch:n=>`Kein Lebensmittel namens „${n}“.<br>Tippe auf Hinzufügen, um es zu speichern.`,
 newDishBtn:"+ Neues Gericht",dishesHint:"Tippe auf „Auf die Liste“ und alle Zutaten des Gerichts kommen auf die Einkaufsliste.",noDishes:"Noch keine Gerichte.<br>Tippe auf „Neues Gericht“, gib ihm einen Namen und wähle die Zutaten.",
 addToList:"Auf die Liste",onList:"✓ Auf der Liste",edit:"Ändern",noFoodsYet:"Noch keine Zutaten",newDish:"Neues Gericht",editDish:"Gericht ändern",dishName:"Name des Gerichts",dishExample:"Zum Beispiel: Linsensuppe",
 foodsInDish:"Zutaten in diesem Gericht",findFood:"Lebensmittel suchen",inDish:n=>`In diesem Gericht (${n})`,addNamed:n=>`„${n}“ hinzufügen`,notFound:"Nicht gefunden. Wähle eine Gruppe und tippe auf Hinzufügen, um es neu anzulegen.",typeToAdd:"Noch keine Lebensmittel. Gib oben einen Namen ein, um eines hinzuzufügen.",deleteDish:"Gericht löschen",
 cancel:"Abbrechen",save:"Speichern",delete:"Löschen",editFood:"Lebensmittel ändern",name:"Name",group:"Gruppe",
 toGet:"Noch holen",basket:"Korb",allDone:"Alles da!",listEmpty:"Die Liste ist leer. Geh zu Lebensmittel und tippe an, was du brauchst.",tapWhenIn:"Tippe auf ein Lebensmittel, wenn es im Wagen liegt.",doneShopping:"Einkauf fertig",cooking:"Wir kochen:",
 finishQ:"Einkauf beenden?",finishTxt:(b,l)=>`${b} ${b===1?"Artikel":"Artikel"} im Korb ${b===1?"verschwindet":"verschwinden"} von der Liste.`+(l?` ${l} nicht gefunden ${l===1?"bleibt":"bleiben"} für das nächste Mal auf der Liste.`:""),notYet:"Noch nicht",yesFinish:"Ja, fertig",
 dishAdded:(d,n)=>`${d}: ${n} ${n===1?"Zutat":"Zutaten"} auf die Liste gesetzt`,dishRemoved:d=>`${d} von der Liste genommen`,dishEmpty:"Dieses Gericht hat noch keine Zutaten. Tippe auf Ändern, um welche hinzuzufügen.",
 offline:"Kein Empfang. Deine Änderungen werden gespeichert und später abgeglichen.",saveFail:"Speichern fehlgeschlagen. Es wird erneut versucht, sobald du Empfang hast.",denied:"Dieses Konto darf die Liste nicht ändern.",deniedRead:"Dieses Konto darf die Liste nicht sehen.",stopped:"Die Liste wird nicht mehr aktualisiert. Schließe die App und öffne sie neu.",
 less:"Weniger",more:"Mehr",
 groups:["Obst","Gemüse","Brot","Milch & Eier","Fleisch","Fisch","Vorrat","Tiefkühl","Getränke","Snacks","Haushalt","Sonstiges"]}
};
const pick=()=>{try{const s=localStorage.getItem("lang");if(T[s])return s}catch(e){}const n=(navigator.language||"").slice(0,2);return T[n]?n:"sq"};
let lang=pick();
const t=(k,...a)=>{const v=T[lang][k]??T.en[k];return typeof v==="function"?v(...a):v};
const gName=g=>T[lang].groups[GROUPS.indexOf(g)]??g;
// Your own categories live in the database (collection "groups"); the built-in ones are fixed.
let customGroups=[]; // [{id,name,at}]
const allGroups=()=>[...GROUPS.slice(0,-1),...customGroups.map(c=>c.name).filter(n=>!GROUPS.includes(n)),"Other"];
const NEW_GROUP="__new__";
// Categories with a picture banner as their title. Matched on the category name, in any letter case.
const BANNERS={
  baby:["bebat","bebet","bebe","bebja","bebi","baby","babies","baby's","babys"],
  fridge:["frigorifer","frigoriferi","frigo","fridge","koelkast","kühlschrank","kuhlschrank"],
  cosmetics:["kozmetike","kozmetikë","kozmetika","kozmetik","cosmetics","cosmetica","kosmetik"]
};
// The built-in categories each have their own banner.
const GROUP_BANNERS={"Fruit":"fruit","Vegetables":"veg","Bread":"bread","Dairy & Eggs":"dairy","Meat":"meat","Fish":"fish","Pantry":"pantry","Frozen":"frozen","Drinks":"drinks","Snacks":"snacks","Household":"house","Other":"other"};
const bannerOf=g=>{if(GROUP_BANNERS[g])return GROUP_BANNERS[g];const n=String(g).trim().toLowerCase();for(const k in BANNERS)if(BANNERS[k].includes(n))return k;return""};
const grpHead=(g,withBanner=true)=>{const b=withBanner?bannerOf(g):"";return `<div class="grp${b?" ban ban-"+b:""}"><span>${esc(gName(g))}</span>${b?"<i></i>":""}</div>`};

const $=id=>document.getElementById(id);
// FRAMEGUARD: the app refuses to run inside another website's frame (stops click-tricking).
if(window.top!==window.self){document.documentElement.hidden=true;throw new Error("framed")}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Each copy of the header gets its own colour ids, so both copies show their colours.
[...document.querySelectorAll(".heroSlot")].forEach((slot,i)=>{slot.outerHTML=$("heroTpl").innerHTML.replaceAll("__","_"+i)});

function fillGroupSelects(){
  const all=allGroups();
  for(const s of document.querySelectorAll(".grpSel")){
    const v=s.value;
    s.innerHTML=all.map(g=>`<option value="${esc(g)}">${esc(gName(g))}</option>`).join("")+`<option value="${NEW_GROUP}">${esc(t("newCategory"))}</option>`;
    s.value=all.includes(v)?v:(v&&v!==NEW_GROUP?"Other":all[0]);
    s.dataset.last=s.value;
  }
}
function applyLang(){
  document.documentElement.lang=lang;
  for(const el of document.querySelectorAll("[data-t]"))el.innerHTML=t(el.dataset.t);
  for(const el of document.querySelectorAll("[data-tp]"))el.placeholder=t(el.dataset.tp);
  for(const s of document.querySelectorAll(".langSel"))s.value=lang;
  for(const c of document.querySelectorAll(".langCode"))c.textContent=lang.toUpperCase();
  fillGroupSelects();
  document.title=t("appName");
}
for(const s of document.querySelectorAll(".langSel"))s.onchange=()=>{lang=s.value;try{localStorage.setItem("lang",lang)}catch(e){}applyLang();render()};
applyLang();

if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

const cfg=window.FIREBASE_CONFIG||{};
if(!cfg.apiKey||cfg.apiKey==="PASTE_HERE"){$("setup").hidden=false;throw new Error("No Firebase config")}

const app=initializeApp(cfg);
// App Check: Firebase only answers requests that come from this real app on a real device,
// checked invisibly by Google reCAPTCHA. Scripts that call Firebase directly are refused.
// It switches on once the reCAPTCHA site key is filled in config.js.
if(window.APP_CHECK_KEY){$("captchaNote").hidden=false;initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider(window.APP_CHECK_KEY),isTokenAutoRefreshEnabled:true})}
const auth=initializeAuth(app,{persistence:indexedDBLocalPersistence});
const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
const col=collection(fs,"foods");
const dcol=collection(fs,"dishes");
const gcol=collection(fs,"groups");
const scol=collection(fs,"stores");

let foods=new Map(), dishes=new Map(), editId=null, view="foods", unsub=null, dunsub=null, gunsub=null, sunsub=null, catFor=null, draft=null, toastT=null, noteKey="", flying=new Set();
const toast=m=>{$("toast").textContent=m;$("toast").hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$("toast").hidden=true,2200)};
const note=k=>{noteKey=k||"";$("note").hidden=!k;$("note").textContent=k?t(k):""};
const lmsg=m=>{$("lMsg").hidden=!m;$("lMsg").textContent=m||""};

const grpIdx=g=>{const a=allGroups(),i=a.indexOf(g);return i<0?a.length-1:i};
const sorted=arr=>arr.sort((a,b)=>grpIdx(a.group)-grpIdx(b.group)||a.name.localeCompare(b.name));
// Groups foods by category. "order" is the list of categories to follow (default: the standard order).
const byGroup=(arr,order=allGroups())=>{
  const pos=g=>{const i=order.indexOf(g);return i<0?order.length:i},m=new Map();
  const list=arr.map(f=>({f,g:order.includes(f.group)?f.group:"Other"})).sort((a,b)=>pos(a.g)-pos(b.g)||a.f.name.localeCompare(b.f.name));
  for(const{f,g}of list){if(!m.has(g))m.set(g,[]);m.get(g).push(f)}
  return m;
};

// ----- Stores: each store has its own category order, shared between the phones -----
const STORES=[{id:"ah",name:"Albert Heijn"},{id:"jumbo",name:"Jumbo"},{id:"aldi",name:"Aldi"},{id:"plus",name:"Plus"},{id:"other",name:null}];
let storeOrders=new Map(), curStore="other", orderDraft=null;
try{const v=localStorage.getItem("store");if(STORES.some(x=>x.id===v))curStore=v}catch(e){}
const storeName=id=>{const x=STORES.find(y=>y.id===id);return x&&x.name?x.name:t("otherStore")};
// The saved order for a store, with new categories added at the end and removed ones dropped.
const orderFor=id=>{const all=allGroups(),saved=(storeOrders.get(id)||[]).filter(g=>all.includes(g));return [...saved,...all.filter(g=>!saved.includes(g))]};
const shopOrder=()=>curStore==="other"?allGroups():orderFor(curStore);
const fail=e=>note(e&&e.code==="permission-denied"?"denied":"saveFail");

// Writes are not awaited: the screen updates at once, and Firebase sends them when there is signal.
function save(id,patch){
  const cur=foods.get(id);if(!cur)return;
  const next={name:cur.name,group:cur.group,qty:cur.qty,onList:cur.onList,inBasket:cur.inBasket,at:cur.at||Date.now(),...patch};
  setDoc(doc(col,id),next).catch(fail);
}
// A new food gets its id right away, so a dish can use it even before it reaches the database.
function create(name,group,onList=true){
  const r=doc(col),data={name,group,qty:1,onList,inBasket:false,at:Date.now()};
  foods.set(r.id,{id:r.id,...data});
  setDoc(r,data).catch(fail);
  return r.id;
}
const remove=id=>deleteDoc(doc(col,id)).catch(fail);
const saveDish=(id,data)=>setDoc(doc(dcol,id),data).catch(fail);
const dishItems=d=>(d.items||[]).filter(it=>foods.has(it.id));

// Put all foods of a dish on the list (adding to amounts already there), or take them off again.
function toggleDish(id){
  const d=dishes.get(id);if(!d)return;
  const items=dishItems(d);
  if(!d.planned){
    if(!items.length){toast(t("dishEmpty"));return}
    for(const it of items){const f=foods.get(it.id);save(f.id,f.onList?{qty:Math.min(99,f.qty+it.qty),inBasket:false}:{onList:true,inBasket:false,qty:it.qty})}
    saveDish(id,{name:d.name,items:d.items,planned:true});
    toast(t("dishAdded",d.name,items.length));
  }else{
    for(const it of items){const f=foods.get(it.id);if(!f.onList)continue;const q=f.qty-it.qty;save(f.id,q>0?{qty:q}:{onList:false,inBasket:false,qty:1})}
    saveDish(id,{name:d.name,items:d.items,planned:false});
    toast(t("dishRemoved",d.name));
  }
}

function renderFoods(){
  const raw=$("newName").value.trim(),q=raw.toLowerCase();
  let arr=[...foods.values()];
  if(q)arr=arr.filter(f=>f.name.toLowerCase().includes(q));
  if(!foods.size){$("foods").innerHTML=`<div class="empty">${t("noFoods")}</div>`;return}
  if(!arr.length){$("foods").innerHTML=`<div class="empty">${t("noMatch",esc(raw))}</div>`;return}
  let h="";
  for(const[g,list]of byGroup(arr)){
    h+=grpHead(g);
    for(const f of list){
      h+=`<div class="row${f.onList?" on":""}">
        <button class="tick" data-tog="${esc(f.id)}" aria-label="${esc(f.name)}"><span>${f.onList?"✓":""}</span></button>
        <span class="name">${esc(f.name)}</span>
        ${f.onList?`<span class="step"><button data-dec="${esc(f.id)}" aria-label="${esc(t("less"))}">−</button><b>${esc(f.qty)}</b><button data-inc="${esc(f.id)}" aria-label="${esc(t("more"))}">+</button></span>`:""}
        <button class="edit" data-edit="${esc(f.id)}" aria-label="${esc(t("edit"))} ${esc(f.name)}">⋯</button>
      </div>`;
    }
  }
  $("foods").innerHTML=h;
}
function renderDishes(){
  const arr=[...dishes.values()].sort((a,b)=>a.name.localeCompare(b.name));
  if(!arr.length){$("dishes").innerHTML=`<div class="empty">${t("noDishes")}</div>`;return}
  $("dishes").innerHTML=arr.map(d=>{
    const items=dishItems(d);
    const list=items.map(it=>(it.qty>1?it.qty+"× ":"")+foods.get(it.id).name).join(", ")||t("noFoodsYet");
    return `<div class="dish${d.planned?" on":""}">
      <div class="txt"><h3>${esc(d.name)}</h3><p>${esc(list)}</p><button class="link dedit" data-dedit="${esc(d.id)}">${esc(t("edit"))}</button></div>
      <button class="btn" data-dadd="${esc(d.id)}">${esc(d.planned?t("onList"):t("addToList"))}</button>
    </div>`}).join("");
}
function itemsHtml(arr,withBanner=false){
  let h="";
  for(const[g,list]of byGroup(arr,shopOrder())){
    h+=grpHead(g,withBanner);
    for(const f of list)h+=`<button class="item" data-move="${esc(f.id)}"${flying.has(f.id)?' data-flying="1"':""}>${f.qty>1?`<span class="q">${esc(f.qty)}×</span>`:""}<span class="n">${esc(f.name)}</span></button>`;
  }
  return h;
}
function renderStores(){
  $("stores").innerHTML=STORES.map(x=>`<button type="button" class="store store-${x.id}${x.id===curStore?" on":""}" data-store="${x.id}" aria-pressed="${x.id===curStore}">${esc(storeName(x.id))}</button>`).join("");
  $("orderBtn").hidden=curStore==="other";
}
function renderShop(){
  renderStores();
  const on=[...foods.values()].filter(f=>f.onList);
  const L=on.filter(f=>!f.inBasket),B=on.filter(f=>f.inBasket);
  $("nL").textContent=L.length;$("nB").textContent=B.length;
  $("lst").innerHTML=on.length?(L.length?itemsHtml(L,true):`<div class="all">${esc(t("allDone"))}</div>`):`<div class="empty">${esc(t("listEmpty"))}</div>`;
  $("bsk").innerHTML=B.length?itemsHtml(B):`<div class="empty">${esc(t("tapWhenIn"))}</div>`;
  $("doneBar").hidden=!B.length||view!=="shop";
}
function render(){
  const n=[...foods.values()].filter(f=>f.onList&&!f.inBasket).length;
  $("cnt").hidden=!n;$("cnt").textContent=n;
  const planned=[...dishes.values()].filter(d=>d.planned).map(d=>d.name).sort();
  $("cooking").hidden=!planned.length;$("cooking").innerHTML=planned.length?`${esc(t("cooking"))} <b>${esc(planned.join(", "))}</b>`:"";
  if(noteKey)$("note").textContent=t(noteKey);
  renderFoods();renderDishes();renderShop();
  if($("dlgDish").open)renderDraft();
}
function show(v){
  view=v;$("vFoods").hidden=v!=="foods";$("vDishes").hidden=v!=="dishes";$("vShop").hidden=v!=="shop";
  $("tFoods").setAttribute("aria-selected",v==="foods");$("tDishes").setAttribute("aria-selected",v==="dishes");$("tShop").setAttribute("aria-selected",v==="shop");
  try{localStorage.setItem("shopView",v)}catch(e){}
  renderShop();
}
$("tFoods").onclick=()=>show("foods");$("tDishes").onclick=()=>show("dishes");$("tShop").onclick=()=>show("shop");

// ----- Foods -----
$("newName").oninput=renderFoods;
$("addF").onsubmit=e=>{
  e.preventDefault();
  const name=$("newName").value.trim().replace(/\s+/g," ");if(!name)return;
  const same=[...foods.values()].find(f=>f.name.toLowerCase()===name.toLowerCase());
  if(same){if(!same.onList)save(same.id,{onList:true,inBasket:false,qty:1})}
  else create(name,$("newGrp").value);
  $("newName").value="";render();
};
$("foods").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  const d=b.dataset,id=d.tog||d.inc||d.dec||d.edit,f=foods.get(id);if(!f)return;
  if(d.tog)save(id,f.onList?{onList:false,inBasket:false,qty:1}:{onList:true,inBasket:false,qty:1});
  else if(d.inc)save(id,{qty:Math.min(99,f.qty+1)});
  else if(d.dec)save(id,f.qty>1?{qty:f.qty-1}:{onList:false,inBasket:false,qty:1});
  else if(d.edit){editId=id;$("eName").value=f.name;$("eGrp").value=allGroups().includes(f.group)?f.group:"Other";$("eGrp").dataset.last=$("eGrp").value;$("dlgEdit").showModal()}
};
$("editF").onsubmit=()=>{const n=$("eName").value.trim();if(editId&&n)save(editId,{name:n,group:$("eGrp").value})};
$("eCancel").onclick=()=>$("dlgEdit").close();
$("eDel").onclick=()=>{if(editId)remove(editId);$("dlgEdit").close()};

// ----- Dishes -----
const MAX_ITEMS=60; // the database rules allow at most 60 foods per dish
function openDish(id){
  const d=id?dishes.get(id):null;
  draft={id:id||doc(dcol).id,items:new Map(d?dishItems(d).map(it=>[it.id,it.qty]):[]),planned:!!(d&&d.planned),isNew:!d};
  $("dName").value=d?d.name:"";$("dFind").value="";
  $("dDel").hidden=!d;renderDraft();$("dlgDish").showModal();
}
function renderDraft(){
  $("dTitle").textContent=t(draft.isNew?"newDish":"editDish");
  const q=$("dFind").value.trim(),ql=q.toLowerCase();
  let arr=[...foods.values()];if(ql)arr=arr.filter(f=>f.name.toLowerCase().includes(ql));
  const exact=[...foods.values()].some(f=>f.name.toLowerCase()===ql);
  $("dNew").hidden=!q||exact;$("dNewBtn").textContent=t("addNamed",q);
  const inDish=arr.filter(f=>draft.items.has(f.id)),rest=arr.filter(f=>!draft.items.has(f.id));
  const row=f=>{const on=draft.items.has(f.id);return `<div class="row${on?" on":""}">
    <button type="button" class="tick" data-dt="${esc(f.id)}" aria-label="${esc(f.name)}"><span>${on?"✓":""}</span></button>
    <span class="name">${esc(f.name)}</span>
    ${on?`<span class="step"><button type="button" data-dm="${esc(f.id)}" aria-label="${esc(t("less"))}">−</button><b>${esc(draft.items.get(f.id))}</b><button type="button" data-dp="${esc(f.id)}" aria-label="${esc(t("more"))}">+</button></span>`:""}
  </div>`};
  let h="";
  if(inDish.length)h+=`<div class="grp">${esc(t("inDish",inDish.length))}</div>`+sorted(inDish).map(row).join("");
  for(const[g,list]of byGroup(rest))h+=`<div class="grp">${esc(gName(g))}</div>`+list.map(row).join("");
  $("dItems").innerHTML=h||`<div class="empty small">${esc(q?t("notFound"):t("typeToAdd"))}</div>`;
}
$("dFind").oninput=renderDraft;
$("dFind").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();if(!$("dNew").hidden)$("dNewBtn").click()}};
$("dNewBtn").onclick=()=>{
  const name=$("dFind").value.trim().replace(/\s+/g," ");if(!name)return;
  if(draft.items.size>=MAX_ITEMS)return;
  const id=create(name,$("dNewGrp").value,false);
  draft.items.set(id,1);$("dFind").value="";renderDraft();render();
};
$("dItems").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset,id=d.dt||d.dm||d.dp;
  if(d.dt){draft.items.has(id)?draft.items.delete(id):(draft.items.size<MAX_ITEMS&&draft.items.set(id,1))}
  else if(d.dp)draft.items.set(id,Math.min(99,draft.items.get(id)+1));
  else if(d.dm){const q=draft.items.get(id)-1;q>0?draft.items.set(id,q):draft.items.delete(id)}
  renderDraft();
};
$("dishF").onsubmit=()=>{
  const name=$("dName").value.trim();if(!name||!draft)return;
  saveDish(draft.id,{name,items:[...draft.items].map(([id,qty])=>({id,qty})),planned:draft.planned});
};
$("dCancelDish").onclick=()=>$("dlgDish").close();
$("dDel").onclick=()=>{if(draft)deleteDoc(doc(dcol,draft.id)).catch(fail);$("dlgDish").close()};
$("newDish").onclick=()=>openDish(null);
$("dishes").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.dadd)toggleDish(b.dataset.dadd);else if(b.dataset.dedit)openDish(b.dataset.dedit);
};

// ----- Your own categories -----
const MAX_GROUPS=40;
function renderCats(){
  $("catList").innerHTML=customGroups.length?customGroups.map(c=>`<div class="row"><span class="name">${esc(c.name)}</span><button type="button" class="del" data-cdel="${esc(c.id)}">${esc(t("delete"))}</button></div>`).join(""):`<div class="empty small">${esc(t("noCats"))}</div>`;
}
function openCats(fromSelect){catFor=fromSelect||null;$("catName").value="";$("catMsg").hidden=true;renderCats();$("dlgCat").showModal()}
$("catBtn").onclick=()=>openCats(null);
$("catClose").onclick=()=>$("dlgCat").close();
$("catF").onsubmit=e=>{
  e.preventDefault();
  const name=$("catName").value.trim().replace(/\s+/g," ");if(!name)return;
  const taken=allGroups().some(g=>g.toLowerCase()===name.toLowerCase()||gName(g).toLowerCase()===name.toLowerCase());
  if(taken||customGroups.length>=MAX_GROUPS){$("catMsg").textContent=t("catExists");$("catMsg").hidden=false;return}
  const r=doc(gcol),data={name,at:Date.now()};
  customGroups=[...customGroups,{id:r.id,...data}];
  setDoc(r,data).catch(fail);
  fillGroupSelects();render();
  // If the dialog was opened from a group dropdown, pick the new category there and close.
  if(catFor){catFor.value=name;catFor.dataset.last=name;$("dlgCat").close()}
  else{$("catName").value="";$("catMsg").hidden=true;renderCats()}
};
$("catList").onclick=e=>{
  const b=e.target.closest("[data-cdel]");if(!b)return;
  const c=customGroups.find(x=>x.id===b.dataset.cdel);if(!c)return;
  // Foods in this category move to "Other" so they keep a valid group.
  for(const f of foods.values())if(f.group===c.name)save(f.id,{group:"Other"});
  customGroups=customGroups.filter(x=>x.id!==c.id);
  deleteDoc(doc(gcol,c.id)).catch(fail);
  fillGroupSelects();render();renderCats();
};
// "+ New category…" at the end of every group dropdown opens the dialog.
document.addEventListener("change",e=>{
  const s=e.target;if(!s.classList||!s.classList.contains("grpSel"))return;
  if(s.value===NEW_GROUP){s.value=s.dataset.last||allGroups()[0];openCats(s)}
  else s.dataset.last=s.value;
});

// ----- Store picker and category order -----
$("stores").onclick=e=>{
  const b=e.target.closest("[data-store]");if(!b)return;
  curStore=b.dataset.store;try{localStorage.setItem("store",curStore)}catch(e){}
  renderShop();
};
function renderOrder(){
  $("orderList").innerHTML=orderDraft.map((g,i)=>`<div class="row"><span class="name">${i+1}. ${esc(gName(g))}</span><span class="step"><button type="button" data-up="${i}" aria-label="${esc(t("up"))}"${i===0?" disabled":""}>▲</button><button type="button" data-down="${i}" aria-label="${esc(t("down"))}"${i===orderDraft.length-1?" disabled":""}>▼</button></span></div>`).join("");
}
$("orderBtn").onclick=()=>{orderDraft=orderFor(curStore);$("orderTitle").textContent=t("orderTitle",storeName(curStore));renderOrder();$("dlgOrder").showModal()};
$("orderList").onclick=e=>{
  const b=e.target.closest("button");if(!b||b.disabled)return;
  const i=Number(b.dataset.up??b.dataset.down),j=b.dataset.up!==undefined?i-1:i+1;
  [orderDraft[i],orderDraft[j]]=[orderDraft[j],orderDraft[i]];renderOrder();
};
$("orderReset").onclick=()=>{orderDraft=allGroups();renderOrder()};
$("orderCancel").onclick=()=>$("dlgOrder").close();
$("orderSave").onclick=()=>{
  storeOrders.set(curStore,[...orderDraft]);
  setDoc(doc(scol,curStore),{order:[...orderDraft]}).catch(fail);
  $("dlgOrder").close();renderShop();
};

// ----- Shop -----
$("vShop").onclick=e=>{
  const b=e.target.closest("[data-move]");if(!b)return;
  const f=foods.get(b.dataset.move);if(!f||flying.has(f.id))return;
  if(f.inBasket||!eagleOn())save(f.id,{inBasket:!f.inBasket});
  else eagleCarry(b,f);
};

// The eagle: swoops in, grabs the product, carries it in an arc and drops it in the basket.
for(const n of [1,2]){const i=new Image();i.src=`eagle-${n}.png`}
const eagleOn=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches&&typeof Element.prototype.animate==="function";
function eagleCarry(btn,f){
  flying.add(f.id);
  const r=btn.getBoundingClientRect(),B=$("bsk").getBoundingClientRect(),W=innerWidth,H=innerHeight;
  const EW=124,EH=136,GX=.741,GY=.74; // eagle size and where its talons are in the picture
  // Where the product lands: top of the basket column, kept on screen.
  const tx=B.left+B.width/2,ty=Math.min(Math.max(B.top+50,120),H-140);
  const cx=r.left+r.width/2,cy=r.top+r.height/2,dx=tx-cx,dy=ty-cy;
  const ghost=btn.cloneNode(true);ghost.classList.add("carried");ghost.removeAttribute("data-move");ghost.removeAttribute("data-flying");
  Object.assign(ghost.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px",visibility:"visible"});
  const eagle=document.createElement("div");eagle.className="flyer";
  eagle.innerHTML='<img class="w1" src="eagle-1.png" alt=""><img class="w2" src="eagle-2.png" alt="">';
  // The talons sit on the top middle of the product.
  const ex=cx-EW*GX,ey=r.top+6-EH*GY;
  const at=(x,y,extra="")=>`translate(${x}px,${y}px) ${extra}`;
  btn.style.visibility="hidden";
  document.body.append(ghost,eagle);
  const D=1250,ease="cubic-bezier(.45,.05,.35,1)";
  eagle.animate([
    {transform:at(ex-W*.7,ey-H*.4,"rotate(22deg) scale(.8)"),opacity:0,offset:0},
    {opacity:1,offset:.06},
    {transform:at(ex,ey-8,"rotate(6deg) scale(1)"),offset:.28},
    {transform:at(ex,ey-14,"rotate(-4deg)"),offset:.34},
    {transform:at(ex+dx/2,ey+dy/2-90,"rotate(-6deg)"),offset:.58},
    {transform:at(ex+dx,ey+dy-10,"rotate(8deg)"),offset:.8},
    {transform:at(ex+dx,ey+dy,"rotate(0deg)"),offset:.88,opacity:1},
    {transform:at(ex+dx+W*.6,ey+dy-H*.45,"rotate(-22deg) scale(.8)"),opacity:0,offset:1}
  ],{duration:D,easing:ease,fill:"forwards"});
  ghost.animate([
    {transform:"translate(0,0) scale(1)",offset:0},
    {transform:"translate(0,0) scale(1)",offset:.28},
    {transform:"translate(0,-6px) scale(1.04)",offset:.34},
    {transform:`translate(${dx/2}px,${dy/2-90}px) scale(.9) rotate(${dx>0?-4:4}deg)`,offset:.58},
    {transform:`translate(${dx}px,${dy-10}px) scale(.85)`,offset:.8},
    {transform:`translate(${dx}px,${dy}px) scale(.8)`,offset:.88,opacity:1},
    {transform:`translate(${dx}px,${dy+8}px) scale(.55)`,opacity:0,offset:1}
  ],{duration:D,easing:ease,fill:"forwards"});
  // The product lands in the basket when the eagle lets go.
  setTimeout(()=>{flying.delete(f.id);save(f.id,{inBasket:true});render()},D*.88);
  setTimeout(()=>{ghost.remove();eagle.remove()},D+50);
}
$("doneBtn").onclick=()=>{
  const on=[...foods.values()].filter(f=>f.onList),left=on.filter(f=>!f.inBasket).length,b=on.length-left;
  $("doneTxt").textContent=t("finishTxt",b,left);
  $("dlgDone").showModal();
};
$("dCancel").onclick=()=>$("dlgDone").close();
$("dOk").onclick=()=>{
  $("dlgDone").close();
  for(const f of foods.values())if(f.onList&&f.inBasket)save(f.id,{onList:false,inBasket:false,qty:1});
  for(const d of dishes.values())if(d.planned)saveDish(d.id,{name:d.name,items:d.items,planned:false});
};

// ----- Sign in -----
// Sign out also wipes the offline copy of the list from this phone.
$("outBtn").onclick=async()=>{
  try{await signOut(auth);await terminate(fs);await clearIndexedDbPersistence(fs)}catch(e){}
  location.reload();
};
// Sign in with ID + passphrase + 8 numbers. No real email is used: the ID becomes a made-up
// address that cannot receive mail, and passphrase + numbers together form one long secret,
// which Firebase stores hashed. The error never says which of the three was wrong.
const LOGIN_DOMAIN=window.LOGIN_DOMAIN||"pazari-yne.invalid";
// Limit on tries on this phone: after 5 wrong tries the app makes you wait 1 minute,
// and the wait doubles with every further wrong try, up to 60 minutes.
// Firebase also limits tries on its side; this is an extra speed bump in the app.
const LOCK_KEY="signinLock";
const getLock=()=>{try{return JSON.parse(localStorage.getItem(LOCK_KEY))||{fails:0,until:0}}catch(e){return{fails:0,until:0}}};
const setLock=l=>{try{localStorage.setItem(LOCK_KEY,JSON.stringify(l))}catch(e){}};
$("loginF").onsubmit=async e=>{
  e.preventDefault();lmsg("");
  const lock=getLock(),now=Date.now();
  if(lock.until>now){lmsg(t("waitMin",Math.ceil((lock.until-now)/60000)));return}
  const id=$("lId").value.trim().toLowerCase(),pass=$("lPass").value,num=$("lNum").value.trim();
  if(!/^[0-9]{8}$/.test(num)){lmsg(t("need8"));return}
  const btn=$("loginF").querySelector(".btn");btn.disabled=true;
  try{await signInWithEmailAndPassword(auth,`${id}@${LOGIN_DOMAIN}`,`${pass}#${num}`);setLock({fails:0,until:0})}
  catch(err){
    const code=err&&err.code;
    if(code==="auth/network-request-failed")lmsg(t("noNet"));
    else if(code==="auth/too-many-requests")lmsg(t("tooMany"));
    else{
      const fails=lock.fails+1,mins=fails>=5?Math.min(60,2**(fails-5)):0;
      setLock({fails,until:mins?Date.now()+mins*60000:0});
      lmsg(mins?t("waitMin",mins):t("badLogin"));
    }
  }
  finally{$("lPass").value="";$("lNum").value="";btn.disabled=false}
};

onAuthStateChanged(auth,user=>{
  if(unsub){unsub();unsub=null}
  if(dunsub){dunsub();dunsub=null}
  if(gunsub){gunsub();gunsub=null}
  if(sunsub){sunsub();sunsub=null}
  $("login").hidden=!!user;$("app").hidden=!user;
  if(!user){foods=new Map();dishes=new Map();customGroups=[];return}
  try{const v=localStorage.getItem("shopView");if(v==="shop"||v==="dishes")show(v)}catch(e){}
  render();
  sunsub=onSnapshot(scol,snap=>{
    const m=new Map();
    snap.forEach(d=>{const x=d.data()||{};if(Array.isArray(x.order))m.set(d.id,x.order.filter(g=>typeof g==="string"))});
    storeOrders=m;renderShop();
  },()=>{});
  gunsub=onSnapshot(gcol,snap=>{
    const a=[];
    snap.forEach(d=>{const x=d.data()||{};if(typeof x.name==="string"&&x.name)a.push({id:d.id,name:x.name,at:Number(x.at)||0})});
    customGroups=a.sort((p,q)=>p.at-q.at||p.name.localeCompare(q.name));
    fillGroupSelects();render();if($("dlgCat").open)renderCats();
  },()=>{});
  dunsub=onSnapshot(dcol,snap=>{
    const m=new Map();
    snap.forEach(d=>{const x=d.data()||{};if(typeof x.name!=="string")return;
      const items=Array.isArray(x.items)?x.items.filter(i=>i&&typeof i.id==="string").map(i=>({id:i.id,qty:Math.max(1,Number(i.qty)||1)})):[];
      m.set(d.id,{id:d.id,name:x.name,items,planned:!!x.planned})});
    dishes=m;render();
  },()=>{});
  unsub=onSnapshot(col,snap=>{
    const m=new Map();
    snap.forEach(d=>{const x=d.data()||{};if(typeof x.name!=="string")return;m.set(d.id,{id:d.id,name:x.name,group:String(x.group||"Other"),qty:Math.max(1,Number(x.qty)||1),onList:!!x.onList,inBasket:!!x.inBasket,at:x.at})});
    foods=m;render();
    note(snap.metadata.fromCache&&!navigator.onLine?"offline":"");
  },err=>note(err&&err.code==="permission-denied"?"deniedRead":"stopped"));
});
