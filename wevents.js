import { profiles } from "./profiles/registry.js";
import { ventsPosts } from "./data/vents-content.js";
import { reactionImages } from "./reacts/reactions.js";

const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const profileId = sessionStorage.getItem("weventsProfileId");
const licensedProfiles = ["alex","kuya"].map(id => profiles.find(item => item.id === id)).filter(Boolean);
let person = licensedProfiles.find(item => item.id === profileId);
if(!person){
 window.location.replace("index.html");
 throw new Error("A valid WE.Vents profile is required.");
}
let activeProfileId = person.id;
let posts = ventsPosts.map(post => ({ ...post, comments: (post.comments||[]).map(comment => ({ ...comment, reactions: { ...(comment.reactions||{}) } })), reactions: { ...(post.reactions||{}) } }));
const presenceState = new Map(profiles.map(p => [p.id, p.presence === "online" ? true : p.presence === "offline" ? false : Math.random() > 0.38]));

const profile = id => profiles.find(p => p.id === id) || person;
const avatar = p => `<img class="avatar" src="${esc(p.avatar)}" alt="">`;
const avatarLink = p => `<button class="profile-avatar-link" type="button" data-profile="${esc(p.id)}" aria-label="View ${esc(p.displayName)} profile">${avatar(p)}</button>`;
const formatCount = value => new Intl.NumberFormat("en", { notation:"compact", maximumFractionDigits:1 }).format(Number(value)||0);
const reactionImage = key => {
 const match=/^reaction-image-(\d+)$/.exec(key);
 const name=match?reactionImages[Number(match[1])]:reactionImages.includes(key)?key:"";
 return name?`reacts/${name.split("/").map(encodeURIComponent).join("/")}`:"";
};
function usernameLabel(p,text){
 const effect=p.usernameEffect;
 const colors=Array.isArray(effect?.colors)?effect.colors.filter(color=>/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(color)):[];
 if(!effect?.enabled||colors.length<1)return esc(text);
 const repeated=[...colors,...colors];
 const duration=typeof effect.duration==="number"&&effect.duration>=1&&effect.duration<=10?`${effect.duration}s`:"2.4s";
 return `<span class="username-effect" aria-label="${esc(text)}" style="--username-gradient:${esc(`linear-gradient(90deg, ${repeated.join(", ")})`)};--username-duration:${duration};--username-glow-primary:${esc(colors[0])};--username-glow-secondary:${esc(colors.at(-1))}">${esc(text)}</span>`;
}
function badge(p){
 const badges=[];
 const effects=p.profileCardEffects||{};
 const label=p.badge||p.badgeImage;
 if(label)badges.push(`<span class="badge">${p.badgeImage?`${esc(p.badgeImage)} `:""}${esc(p.badge||"")}</span>`);
 if(p.verified)badges.push(`<img class="verified-badge" src="${esc(p.verifiedImage||"Badges/verified.png")}" alt="Verified" title="Verified">`);
 if(effects.moonydays)badges.push('<span class="profile-theme-badge profile-theme-badge--moonydays"><img src="Badges/MoonyLights.png" alt=""><span>Moony Lights</span></span>');
 if(effects.festiveBatHood)badges.push('<span class="profile-theme-badge profile-theme-badge--festive-bat"><img src="Badges/FeestiveBatHood.png" alt=""><span>Festive Bat Hood</span></span>');
 if(Array.isArray(p.badges)){
  p.badges.forEach(item=>{
   if(!item?.image)return;
   const name=item.name||item.label||"Profile badge";
   badges.push(`<span class="profile-theme-badge${item.label?"":" profile-badge-image"}" role="button" tabindex="0" data-badge-name="${esc(name)}" data-badge-image="${esc(item.image)}" data-badge-description="${esc(item.description||"Awarded to selected Commentate members.")}" title="${esc(name)}"><img src="${esc(item.image)}" alt="${esc(name)}">${item.label?`<span>${esc(item.label)}</span>`:""}</span>`);
  });
 }
 return badges.length?`<span class="profile-badges">${badges.join("")}</span>`:"";
}

function modal(title,body,actions="",className=""){
 $("#modalRoot").innerHTML=`<div class="modal-backdrop${className?` ${esc(className)}-backdrop`:""}"><div class="modal ${esc(className)}"><h2>${title}</h2>${body}${actions}</div></div>`;
 $("#modalRoot").querySelector(".modal-backdrop").addEventListener("click",event=>{if(event.target.classList.contains("modal-backdrop"))closeModal()});
}
function closeModal(){ $("#modalRoot").innerHTML=""; }
function profileModal(id){
 const p=profile(id);
 const effects=p.profileCardEffects||{};
 const effectClass=effects.angelicLight?"profile-card--angelic-light":effects.moonydays?"profile-card--moonydays":effects.festiveBatHood?"profile-card--festive-bat":effects.pitchBlackWhite?"profile-card--pitch-black-white":"";
 const theme=effects.angelicLight?{name:"angelic-light"}:effects.moonydays?{name:"moonydays",image:"Badges/MoonyLights.png"}:effects.festiveBatHood?{name:"festive-bat",image:"Badges/FeestiveBatHood.png"}:null;
 const heroClass=theme?`profile-hero profile-hero--${theme.name}`:"profile-hero";
 const bannerTint=/^#[\da-f]{6}$/i.test(p.profileBannerTint||"")?p.profileBannerTint:null;
 const heroStyle=p.profileBackground&&(!theme||effects.angelicLight)?`style="background-image:linear-gradient(180deg,${bannerTint?`${esc(bannerTint)}99`:"rgba(10,10,14,.35)"} 0%,${bannerTint?"rgba(45,5,12,.82)":"rgba(10,10,14,.85)"} 100%),url('${esc(p.profileBackground)}');background-size:cover;background-position:center;padding:14px;border-radius:12px"`:"";
 const themeArt=theme?.image?`<img class="profile-card-theme-art" src="${theme.image}" alt="">`:"";
 const angelic=effects.angelicLight?`<img class="profile-card-angelic-profile-dec" src="VFX/Angelics-light-profile-dec.png" alt="">`:"";
 modal(`<div class="${heroClass}" ${heroStyle}>${themeArt}${angelic}${avatar(p)}<div><h2 class="profile-card-name">${usernameLabel(p,p.displayName)}</h2><p class="profile-card-handle">@${usernameLabel(p,p.username)} ${badge(p)}</p></div></div>`,`<p>${esc(p.bio)}</p><div class="profile-stats"><span><b>${formatCount(p.followers)}</b> FOLLOWERS</span>${p.following===undefined?"":`<span><b>${formatCount(p.following)}</b> FOLLOWING</span>`}<span><b>${posts.filter(post=>post.profileId===p.id).length}</b> POSTS</span><span><b>${p.artist?"ARTIST":esc(p.role||"MEMBER")}</b></span></div><p>${p.artist?`♫ ${esc(p.musicName)}`:"Not listed as an artist."}</p><p>Profile ID: <code>${esc(p.id)}</code></p>`,`<div class="modal-actions"><button class="secondary-btn" id="copyProfile">COPY PROFILE ID</button><button class="primary-btn" id="closeProfile">CLOSE</button></div>`,effectClass);
 $("#closeProfile").onclick=closeModal;
 $("#copyProfile").onclick=()=>navigator.clipboard?.writeText(p.id);
}
function badgeModal(name,image,description){
 modal("MEMBER BADGE",`<div class="badge-detail"><img src="${esc(image)}" alt="${esc(name)}"><div><h3>${esc(name)}</h3><p>${esc(description)}</p></div></div>`,`<div class="modal-actions"><button class="primary-btn" id="closeBadge">CLOSE</button></div>`,"badge-modal");
 $("#closeBadge").onclick=closeModal;
}

function render(){
 $("#postCount").textContent=posts.length;
 $("#statPosts").textContent=posts.length;
 $("#statProfiles").textContent=profiles.length;
 $("#feed").innerHTML=posts.map(post=>{
  const p=profile(post.profileId);
  const comments=(post.comments||[]);
  return `<article class="post" data-post="${esc(post.id)}"><div class="post-head">${avatarLink(p)}<div class="post-user"><button class="post-profile-link" type="button" data-profile="${esc(p.id)}"><b>${usernameLabel(p,p.displayName)}</b>${badge(p)}<small>@${usernameLabel(p,p.username)}</small></button></div></div><div class="post-text">${esc(post.text).replace(/\n/g,"<br>")}</div><div class="post-actions"><button class="action" data-like="${esc(post.id)}">♥ ${formatCount(post.likes)} likes</button><button class="action" data-focus="${esc(post.id)}">↩ ${comments.length} comments</button><button class="action react-picker-trigger" type="button" data-react="${esc(post.id)}" aria-label="Choose a reaction">＋ <span>react</span></button></div><div class="reactions">${Object.entries(post.reactions||{}).map(([emoji,count])=>{const image=reactionImage(emoji);return `<button class="react" data-react-existing="${esc(post.id)}|${esc(emoji)}" aria-label="React with ${image?"image":"emoji"} ${esc(emoji)}">${image?`<img src="${esc(image)}" alt="">`:`<span>${esc(emoji)}</span>`}<b>${formatCount(count)}</b></button>`}).join("")}</div><div class="comments">${comments.map(comment=>{const cp=profile(comment.profileId);return `<div class="comment">${avatarLink(cp)}<div class="comment-content"><button class="comment-profile-link" type="button" data-profile="${esc(cp.id)}"><b>${usernameLabel(cp,cp.username)}</b>${badge(cp)}</button>${esc(comment.text)}<div class="comment-actions"><button class="comment-react-picker" type="button" data-comment-react-picker="${esc(post.id)}|${esc(comment.id)}" aria-label="Choose a reaction">＋</button>${Object.entries(comment.reactions||{}).map(([emoji,count])=>{const image=reactionImage(emoji);return `<button class="comment-react-count" data-comment-react="${esc(post.id)}|${esc(comment.id)}|${esc(emoji)}">${image?`<img src="${esc(image)}" alt="">`:`<span>${esc(emoji)}</span>`}<b>${formatCount(count)}</b></button>`}).join("")}</div></div></div>`}).join("")}<div class="comment-compose"><input id="comment-${esc(post.id)}" placeholder="Write a comment as @${esc(profile(activeProfileId).username)}…"><button class="tiny-send" type="button" data-comment="${esc(post.id)}">SEND</button></div></div></article>`;
 }).join("");
 renderOnlinePeople();
}

function reactionPicker(postId,commentId=""){
 const choices=reactionImages.map((name,index)=>`<button class="reaction-choice" type="button" data-reaction-image="reaction-image-${index}" aria-label="React with ${esc(name)}"><img src="${esc(reactionImage(`reaction-image-${index}`))}" alt=""></button>`).join("");
 modal("CHOOSE A REACTION",`<p>Pick an image reaction.</p><div class="reaction-picker-grid">${choices}</div>`,`<div class="modal-actions"><button class="secondary-btn" id="cancelReaction">CANCEL</button></div>`,"reaction-picker");
 $("#cancelReaction").onclick=closeModal;
 document.querySelectorAll("[data-reaction-image]").forEach(button=>{
  button.onclick=()=>{
   const key=button.dataset.reactionImage;
   if(commentId){
    const comment=posts.find(p=>p.id===postId)?.comments.find(c=>c.id===commentId);
    if(comment){comment.reactions[key]=(comment.reactions[key]||0)+1;}
   }else{
    const post=posts.find(p=>p.id===postId);
    if(post){post.reactions[key]=(post.reactions[key]||0)+1;}
   }
   closeModal();
   render();
  };
 });
}

document.addEventListener("click",event=>{
 const profileButton=event.target.closest("[data-profile]");
 if(profileButton){profileModal(profileButton.dataset.profile);return;}
 const badgeButton=event.target.closest("[data-badge-name]");
 if(badgeButton){badgeModal(badgeButton.dataset.badgeName,badgeButton.dataset.badgeImage,badgeButton.dataset.badgeDescription);return;}
 const like=event.target.closest("[data-like]");
 if(like){const post=posts.find(p=>p.id===like.dataset.like);post.likes=(post.likes||0)+1;render();return;}
 const react=event.target.closest("[data-react-existing]");
 if(react){const [postId,key]=react.dataset.reactExisting.split("|");const post=posts.find(p=>p.id===postId);post.reactions[key]=(post.reactions[key]||0)+1;render();return;}
 const picker=event.target.closest("[data-react]");
 if(picker){reactionPicker(picker.dataset.react);return;}
 const commentPicker=event.target.closest("[data-comment-react-picker]");
 if(commentPicker){const [postId,commentId]=commentPicker.dataset.commentReactPicker.split("|");reactionPicker(postId,commentId);return;}
 const commentReact=event.target.closest("[data-comment-react]");
 if(commentReact){const [postId,commentId,key]=commentReact.dataset.commentReact.split("|");const comment=posts.find(p=>p.id===postId)?.comments.find(c=>c.id===commentId);comment.reactions[key]=(comment.reactions[key]||0)+1;render();return;}
 const send=event.target.closest("[data-comment]");
 if(send){const input=$("#comment-"+send.dataset.comment);const text=input.value.trim();if(!text)return;const post=posts.find(p=>p.id===send.dataset.comment);post.comments.push({id:`c${Date.now()}`,profileId:activeProfileId,text,image:"",likes:0,reactions:{}});render();return;}
 const focus=event.target.closest("[data-focus]");
 if(focus){$("#comment-"+focus.dataset.focus)?.focus();return;}
});

let onlineSearchQuery="";
function renderOnlinePeople(){
 const online=profiles.filter(p=>presenceState.get(p.id)).length;
 const query=onlineSearchQuery.trim().toLowerCase();
 const visibleProfiles=profiles.filter(p=>!query||[p.displayName,p.username,p.id].some(value=>String(value).toLowerCase().includes(query)));
 $("#onlineCount").textContent=online;
 $("#onlineSummary").textContent=query?`${online} online · ${visibleProfiles.length} match${visibleProfiles.length===1?"":"es"}`:`${online} online · ${profiles.length} accounts`;
 $("#onlineList").innerHTML=visibleProfiles.length?visibleProfiles.map(p=>{
  const isOnline=presenceState.get(p.id);
  return `<article class="online-person${isOnline?"":" is-offline"}"><button class="online-person-main" type="button" data-profile="${esc(p.id)}"><img class="online-avatar" src="${esc(p.avatar)}" alt=""><span class="online-person-names"><b>${usernameLabel(p,p.displayName)}</b><small>@${usernameLabel(p,p.username)}</small></span><span class="online-presence"><i></i>${isOnline?"ONLINE":"OFFLINE"}</span></button></article>`;
 }).join(""):`<div class="online-empty">No people found.</div>`;
}
$("#onlineSearch").oninput=event=>{
 onlineSearchQuery=event.target.value;
 renderOnlinePeople();
};
function setPeoplePanelOpen(open){
 $("#onlinePanel").classList.toggle("hidden",!open);
 $("#onlinePanel").setAttribute("aria-hidden",String(!open));
 $("#peopleToggle").setAttribute("aria-expanded",String(open));
}
$("#peopleToggle").onclick=()=>setPeoplePanelOpen($("#onlinePanel").classList.contains("hidden"));
$("#peopleNav").onclick=()=>setPeoplePanelOpen(true);
$("#onlineClose").onclick=()=>setPeoplePanelOpen(false);
$("#onlineMinimize").onclick=()=>$("#onlinePanel").classList.toggle("minimized");

function switchPostingAccount(){
 modal("SWITCH ACCOUNT",`<p>New posts and comments will use the selected account.</p><label>POST AND COMMENT AS</label><select id="activeProfileSelect">${licensedProfiles.map(p=>`<option value="${esc(p.id)}" ${p.id===activeProfileId?"selected":""}>${esc(p.displayName)} · @${esc(p.username)}</option>`).join("")}</select>`,`<div class="modal-actions"><button class="secondary-btn" id="cancelAccount">CANCEL</button><button class="primary-btn" id="saveAccount">SWITCH ACCOUNT</button></div>`);
 $("#cancelAccount").onclick=closeModal;
 $("#saveAccount").onclick=()=>{
  const selected=licensedProfiles.find(p=>p.id===$("#activeProfileSelect").value);
  if(!selected)return;
  activeProfileId=selected.id;
  person=selected;
  sessionStorage.setItem("weventsProfileId",selected.id);
  closeModal();
  render();
 };
}
$("#accountSwitch").onclick=switchPostingAccount;

const DEVICE_STORAGE_KEY="commentateDeviceLayout";
function detectDeviceLayout(){if(window.innerWidth<=700||navigator.userAgent.toLowerCase().includes("mobi"))return "phone";if(window.innerWidth<=1050)return "tablet";return "desktop";}
function applyDeviceLayout(device){document.body.dataset.device=device;$("#deviceLayoutBtn").title=`Change device layout (currently ${device})`;}
function openDeviceSetup(){
 if($("#deviceSetup"))return;
 const backdrop=document.createElement("div");
 backdrop.id="deviceSetup";
 backdrop.className="device-setup-backdrop";
 backdrop.innerHTML=`<section class="device-setup" role="dialog" aria-modal="true"><button class="device-close-button" type="button" aria-label="Close">×</button><div class="device-setup-kicker">WELCOME TO WE.VENTS.COM</div><h2>What device are you using?</h2><p>Choose a layout for this device.</p><div class="device-options"><button class="device-option" type="button" data-device-choice="phone"><span>▯</span><b>Phone</b><small>Compact one-column layout</small></button><button class="device-option" type="button" data-device-choice="tablet"><span>▭</span><b>Tablet</b><small>Balanced sidebar layout</small></button><button class="device-option" type="button" data-device-choice="desktop"><span>▰</span><b>Desktop</b><small>Full three-column layout</small></button></div></section>`;
 document.body.appendChild(backdrop);
 const close=()=>backdrop.remove();
 backdrop.querySelector(".device-close-button").onclick=close;
 backdrop.addEventListener("click",event=>{if(event.target===backdrop)close()});
 backdrop.querySelectorAll("[data-device-choice]").forEach(button=>button.onclick=()=>{localStorage.setItem(DEVICE_STORAGE_KEY,button.dataset.deviceChoice);applyDeviceLayout(button.dataset.deviceChoice);close()});
}
$("#deviceLayoutBtn").onclick=openDeviceSetup;
const savedDevice=localStorage.getItem(DEVICE_STORAGE_KEY);
applyDeviceLayout(["phone","tablet","desktop"].includes(savedDevice)?savedDevice:detectDeviceLayout());

const tracks=[
 {title:"Loze gaze.",src:"assets/Love gaze..mp4",artist:"MoringShedding_grey"},
 {title:"Made Us.",src:"assets/Made Us..mp4",artist:"deserve"},
 {title:"Bleeding",src:"assets/Bleeding.mp4",artist:"MoringShedding_grey"},
 {title:"Early Moring",src:"assets/Early Moring.mp4",artist:"MoringShedding_grey"},
 {title:"OG EECHOSHARE",src:"assets/OG%20EECHOSHARE.mp3",artist:"MoringShedding_grey"},
 {title:"Will you answer?",src:"assets/Will%20you%20answer.mp4",artist:"jett",featured:true}
];
let track=0;
const audio=$("#audio");
function fmt(seconds){return !isFinite(seconds)?"0:00":`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,"0")}`}
function updateTrackPlaybackIcon(isPlaying){
 const item=tracks[track];
 const heart=Boolean(item?.featured)&&isPlaying;
 const icon=heart?"♥":item?.featured?"★":"♫";
 $("#albumArt").textContent=heart?"♥":item?.featured?"★":"✦";
 $("#albumArt").classList.toggle("album-art--heart",heart);
 $("#trackList").querySelectorAll(".track-item").forEach(button=>{
  const selected=Number(button.dataset.track)===track;
  button.classList.toggle("track-item--playing",selected&&heart);
  if(selected){
   const trackIcon=button.querySelector(".track-icon");
   trackIcon.textContent=icon;
   trackIcon.classList.toggle("track-icon--heart",heart);
  }
 });
}
function loadTrack(index,play=false){track=(index+tracks.length)%tracks.length;$("#trackTitle").textContent=tracks[track].title;$("#nowTitle").textContent=tracks[track].title;$("#nowArtist").textContent=`Made by @${tracks[track].artist}`;$("#trackArtist").textContent=`Made by @${tracks[track].artist}`;audio.src=tracks[track].src;$("#trackList").innerHTML=tracks.map((item,index)=>`<button class="track-item ${index===track?"active":""} ${item.featured?"track-item--featured":""}" type="button" data-track="${index}"><span class="track-icon" aria-hidden="true">${item.featured?"★":"♫"}</span><span class="track-item-copy"><span class="track-title">${item.title}</span><small>Made by @${item.artist}</small>${item.featured?'<span class="most-listened">MOST LISTENED</span>':''}</span></button>`).join("");updateTrackPlaybackIcon(false);if(play)audio.play().catch(()=>{})}
function openRadio(){
 $("#musicPlayer").classList.remove("hidden");
 $("#musicToggle").setAttribute("aria-expanded","true");
}
function closeRadio(){
 $("#musicPlayer").classList.add("hidden");
 $("#musicToggle").setAttribute("aria-expanded","false");
}
$("#openPlayer").onclick=openRadio;
$("#musicToggle").onclick=()=>{$("#musicPlayer").classList.contains("hidden")?openRadio():closeRadio()};
$("#closePlayer").onclick=closeRadio;
$("#minPlayer").onclick=()=>$("#musicPlayer").classList.toggle("compact");
$("#playTrack").onclick=()=>audio.paused?audio.play().catch(()=>{}):audio.pause();
$("#nextTrack").onclick=()=>loadTrack(track+1,true);
$("#prevTrack").onclick=()=>loadTrack(track-1,true);
$("#trackList").onclick=event=>{const button=event.target.closest("[data-track]");if(button)loadTrack(+button.dataset.track,true)};
audio.onplay=()=>{$("#playTrack").textContent="Ⅱ";updateTrackPlaybackIcon(true)};
audio.onpause=()=>{$("#playTrack").textContent="▶";updateTrackPlaybackIcon(false)};
audio.ontimeupdate=()=>{$("#seek").value=audio.duration?audio.currentTime/audio.duration*100:0;$("#elapsed").textContent=fmt(audio.currentTime);$("#duration").textContent=fmt(audio.duration)};
$("#seek").oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*$("#seek").value/100};
audio.onended=()=>{if(!audio.loop)loadTrack(track+1,true)};

const savedVolume=Number(localStorage.getItem("commentateRadioVolume"));
$("#volume").value=Number.isFinite(savedVolume)&&savedVolume>=0&&savedVolume<=100?savedVolume:70;
let radioLastVolume=Number($("#volume").value)||70;
function setRadioVolume(value){
 const volume=Math.max(0,Math.min(100,Number(value)||0));
 audio.volume=volume/100;
 audio.muted=volume===0;
 if(volume>0){radioLastVolume=volume;localStorage.setItem("commentateRadioVolume",String(volume))}
 $("#volume").value=volume;
 $("#volumeValue").textContent=`${volume}%`;
 $("#muteTrack").textContent=volume===0?"MUTE":"VOL";
}
setRadioVolume($("#volume").value);
$("#volume").oninput=()=>setRadioVolume($("#volume").value);
$("#muteTrack").onclick=()=>setRadioVolume(audio.muted||audio.volume===0?radioLastVolume:0);
const savedSpeed=localStorage.getItem("commentateRadioSpeed");
$("#playbackSpeed").value=["0.75","1","1.25","1.5","2"].includes(savedSpeed)?savedSpeed:"1";
audio.playbackRate=Number($("#playbackSpeed").value);
$("#playbackSpeed").onchange=()=>{audio.playbackRate=Number($("#playbackSpeed").value);localStorage.setItem("commentateRadioSpeed",$("#playbackSpeed").value)};
const savedRepeat=localStorage.getItem("commentateRadioRepeat")==="true";
audio.loop=savedRepeat;
$("#repeatTrack").setAttribute("aria-pressed",savedRepeat?"true":"false");
$("#repeatTrack").onclick=()=>{audio.loop=!audio.loop;$("#repeatTrack").setAttribute("aria-pressed",audio.loop?"true":"false");localStorage.setItem("commentateRadioRepeat",String(audio.loop))};
loadTrack(0);

const player=$("#musicPlayer"),head=player.querySelector(".player-head");
let drag=null;
head.addEventListener("pointerdown",event=>{if(event.target.tagName==="BUTTON")return;const rect=player.getBoundingClientRect();drag={x:event.clientX-rect.left,y:event.clientY-rect.top};head.setPointerCapture(event.pointerId)});
head.addEventListener("pointermove",event=>{if(!drag)return;player.style.left=`${event.clientX-drag.x}px`;player.style.top=`${event.clientY-drag.y}px`;player.style.right="auto";player.style.bottom="auto"});
head.addEventListener("pointerup",()=>drag=null);

render();
window.setTimeout(()=>$("#weventsLoader").classList.add("done"),1200);
