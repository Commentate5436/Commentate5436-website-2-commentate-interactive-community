import viewer from "./profiles/viewer.js";
import morning from "./profiles/morning.js";
import pezpez from "./profiles/pezpez.js";
import alex from "./profiles/alex.js";

import tades from "./profiles/tades.js";
import tozi from "./profiles/tozi.js";
import deserve from "./profiles/Deserve.js";
import kuya from "./profiles/Kuya.js";
import vamper from "./profiles/vamper.js";
import geekbar from "./profiles/geekbar.js";
import geenaploy from "./profiles/geenaploy.js";
import onesways from "./profiles/onesways.js";
import noteface from "./profiles/noteface.js";
import lisvi from "./profiles/lisvi.js";
import advise from "./profiles/advise.js";
import grandna from "./profiles/grandna.js";
import xkj from "./profiles/xkj.js";
import lovya from "./profiles/lovya.js";
import noYears from "./profiles/no-years.js";
import sorowanai from "./profiles/sorowanai.js";
import velvetvenom from "./profiles/velvetvenom.js";
import leinberMens from "./profiles/leinber-mens.js";
import morbidia from "./profiles/morbidia.js";
import henmaside from "./profiles/henmaside.js";
import moon from "./profiles/moon.js";
import connie from "./profiles/connie.js";
import sports from "./profiles/sports.js";
import flipMoo from "./profiles/FlipMoo.js";
import pixkurin from "./profiles/PIXKURIN.js";
import linneyConzi from "./profiles/LinneyConzi.js";
import plasx from "./profiles/PLASX.js";
import veilAndVice from "./profiles/veil-and-vice.js";
import anchor from "./profiles/anchor.js";
import hazelshoneyroom from "./profiles/hazelshoneyroom.js";
import angel from "./profiles/angel.js";
import Spushhhh from "./profiles/Spushhhh.js";
import Phantomk from "./profiles/Phantomk.js";
import donni from "./profiles/donni.js";
import Porddie from "./profiles/Porddie.js";
import kLogs from "./profiles/K-LOGS.js";
import sunny from "./profiles/sunny.js";
import spider from "./profiles/spider.js";
import hennessy from "./profiles/hennessy.js";
import jasper from "./profiles/jasper.js";
import dots from "./profiles/dots.js";
import proxy from "./profiles/proxy.js";
import bluffin from "./profiles/bluffin.js";
import ounika from "./profiles/ounika.js";
import cargolenn from "./profiles/cargolenn.js";
import cloie from "./profiles/cloie.js";
import jayden from "./profiles/jayden.js";
import naProfile from "./profiles/na.js";
import peach from "./profiles/peach.js";
import sno from "./profiles/sno.js";
import savior from "./profiles/savior.js";
import trapdoor from "./profiles/trapdoor.js";
import avobrozn from "./profiles/avobrozn.js";
import newAccounts from "./profiles/newAccounts.js";
import conmic from "./profiles/conmic.js";

const VERIFIED_IMAGE = "assets/verified.png";

import {posts as seedPosts, settings} from "./data/content.js";
import {reactionImages} from "./reacts/reactions.js";
import clubs from "./clubs/clubs.js";

const profiles = [viewer, morning, pezpez, alex, tades, tozi, deserve, kuya, vamper, geekbar, geenaploy, onesways, noteface, lisvi, advise, grandna, xkj, lovya, noYears, velvetvenom, leinberMens, morbidia, henmaside, moon, connie, sports, flipMoo, pixkurin, linneyConzi, plasx, veilAndVice, anchor, hazelshoneyroom, angel, Spushhhh, Phantomk, donni, Porddie, kLogs, sorowanai, sunny, spider, hennessy, jasper, dots, proxy, bluffin, ounika, cargolenn, cloie, jayden, naProfile, peach, sno, savior, trapdoor, avobrozn, conmic, ...newAccounts].sort((a,b)=>a.displayName.localeCompare(b.displayName,undefined,{sensitivity:"base"}));
// The music player and admin comment composer use the site owner profile.
// viewer.js is the configured owner profile for this build.
const owner = viewer;
const presenceState = new Map(profiles.map(person => [
  person.id,
  person.presence === "online" ? true : person.presence === "offline" ? false : Math.random() > 0.38
]));


















let posts = structuredClone(seedPosts);
let admin = false, adminPin = "", visiblePosts = settings.initialVisiblePosts;
let activeProfileId = owner.id;
let persistentPostStorageAvailable = false;
let persistentActivityStorageAvailable = false;
let persistentPostsReady = Promise.resolve();
let persistentActivityReady = Promise.resolve();
const $ = s => document.querySelector(s);

const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const profile = id => profiles.find(p=>p.id===id) || morning;
const formatCount = value => new Intl.NumberFormat("en", {notation:"compact", maximumFractionDigits:1}).format(Number(value)||0);
const reactionImage = key => {
 const match=/^reaction-image-(\d+)$/.exec(key);
 const name=match?reactionImages[Number(match[1])]:reactionImages.includes(key)?key:"";
 return name?`reacts/${name.split("/").map(encodeURIComponent).join("/")}`:"";
};
function usernameLabel(person,text){
 const effect=person.usernameEffect;
 const colors=Array.isArray(effect?.colors)?effect.colors.filter(color=>/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(color)):[];
 if(!effect?.enabled||colors.length<1)return esc(text);
 const repeatedColors=[...colors,...colors];
 const gradient=esc(`linear-gradient(90deg, ${repeatedColors.join(", ")})`);
 const badgeClass=effect.badgeOfHonor?" username-effect--badge-of-honor":"";
 const duration=typeof effect.duration==="number"&&effect.duration>=1&&effect.duration<=10?`${effect.duration}s`:"2.4s";
 return `<span class="username-effect${badgeClass}" aria-label="${esc(text)}" style="--username-gradient:${gradient};--username-duration:${duration};--username-glow-primary:${esc(colors[0])};--username-glow-secondary:${esc(colors[colors.length-1])}">${esc(text)}</span>`;
}
const avatar = p => `<img class="avatar" src="${esc(p.avatar)}" alt="">`;
const avatarLink = p => `<button class="profile-avatar-link" type="button" data-profile="${esc(p.id)}" aria-label="View ${esc(p.displayName)} profile">${avatar(p)}</button>`;
const badge = p => {
 const effects=p.profileCardEffects||{};
 const badges=[];
 const label=p.badge||p.badgeImage;
 if(label)badges.push(`<span class="badge">${p.badgeImage?`${esc(p.badgeImage)} `:""}${esc(p.badge||"")}</span>`);
 if(p.verified){
  const verifiedImage=p.verifiedImage||VERIFIED_IMAGE;
  badges.push(`<img class="verified-badge" src="${esc(verifiedImage)}" alt="Verified" title="Verified">`);
 }
 if(effects.moonydays)badges.push('<span class="profile-theme-badge profile-theme-badge--moonydays"><img src="Badges/MoonyLights.png" alt=""><span>Moony Lights</span></span>');
 if(effects.festiveBatHood)badges.push('<span class="profile-theme-badge profile-theme-badge--festive-bat"><img src="Badges/FeestiveBatHood.png" alt=""><span>Festive Bat Hood</span></span>');
 if(Array.isArray(p.badges)){
  p.badges.forEach(badgeConfig=>{
   if(!badgeConfig)return;
   let badgeImage=badgeConfig.image||"";
   if(!badgeImage&&badgeConfig.id){
    badgeImage=badgeConfig.id.includes("/")||badgeConfig.id.toLowerCase().endsWith(".png")
     ?badgeConfig.id
     :`Badges/${badgeConfig.id}.png`;
   }
   if(!badgeImage)return;
   const name=badgeConfig.name||badgeConfig.label||"Profile badge";
   const hasLabel=Boolean(badgeConfig.label);
   const description=badgeConfig.description||"Awarded to selected Commentate members.";
   badges.push(`<span class="profile-theme-badge${hasLabel?"":" profile-badge-image"}${badgeConfig.className?` ${esc(badgeConfig.className)}`:""}" role="button" tabindex="0" data-badge-name="${esc(name)}" data-badge-image="${esc(badgeImage)}" data-badge-description="${esc(description)}" title="${esc(name)}" aria-label="View ${esc(name)} badge"><img src="${esc(badgeImage)}" alt="${esc(name)}">${badgeConfig.label?`<span>${esc(badgeConfig.label)}</span>`:""}</span>`);
  });
 }
 return badges.length?`<span class="profile-badges">${badges.join("")}</span>`:"";
};
function renderOnlinePeople(){
 const list=$("#onlineList");
 if(!list)return;
 const onlineTotal=profiles.filter(person=>presenceState.get(person.id)).length;
 $("#onlineCount").textContent=String(onlineTotal);
 $("#onlineSummary").textContent=`${onlineTotal} online · ${profiles.length} accounts`;
 list.innerHTML=profiles.map(person=>{
  const isOnline=presenceState.get(person.id)===true;
  return `<article class="online-person${isOnline?"":" is-offline"}">
   <button class="online-person-main" type="button" data-profile="${esc(person.id)}" aria-label="View ${esc(person.displayName)} profile, ${isOnline?"online":"offline"}">
    <img class="online-avatar" src="${esc(person.avatar)}" alt="">
    <span class="online-person-names"><b>${usernameLabel(person,person.displayName)}</b><small>@${usernameLabel(person,person.username)}</small></span>
    <span class="online-presence"><i></i>${isOnline?"ONLINE":"OFFLINE"}</span>
   </button>
   <div class="online-person-badges">${badge(person)}</div>
  </article>`;
 }).join("");
}
function postAgeLabel(index){return index===0?"NEW!":"Made awhile ago."}
function setupPostVideos(){
 $("#feed").querySelectorAll(".post-video-player").forEach(player=>{
  const video=player.querySelector("video");
  const toggle=player.querySelector(".video-play-toggle");
  const seek=player.querySelector(".video-seek");
  const progressStar=player.querySelector(".video-progress-star");
  const time=player.querySelector(".video-time");
  const speed=player.querySelector(".video-speed");
  const rewind=player.querySelector(".video-rewind");
  const stop=player.querySelector(".video-stop");
  const fullscreen=player.querySelector(".video-fullscreen");

  const updateProgress=()=>{
   const percent=video.duration?video.currentTime/video.duration*100:0;
   seek.value=String(percent);
   seek.style.setProperty("--progress",`${percent}%`);
   progressStar.style.left=`${percent}%`;
   time.textContent=`${fmt(video.currentTime)} / ${fmt(video.duration)}`;
  };
  const updatePlayback=()=>{
   const isPlaying=!video.paused;
   toggle.textContent=isPlaying?"Ⅱ":"▶";
   toggle.setAttribute("aria-label",isPlaying?"Pause video":"Play video");
   toggle.setAttribute("aria-pressed",String(isPlaying));
  };

  toggle.addEventListener("click",()=>{
   if(video.paused){
    video.play().catch(()=>toast("This video couldn't be played."));
   }else{
    video.pause();
   }
  });
  seek.addEventListener("input",()=>{
   if(video.duration)video.currentTime=video.duration*Number(seek.value)/100;
  });
  rewind.addEventListener("click",()=>{video.currentTime=Math.max(0,video.currentTime-10)});
  stop.addEventListener("click",()=>{video.pause();video.currentTime=0});
  speed.addEventListener("change",()=>{video.playbackRate=Number(speed.value)});
  fullscreen.addEventListener("click",()=>{
   if(document.fullscreenElement){
    document.exitFullscreen().catch(()=>toast("Fullscreen could not be closed."));
   }else if(player.requestFullscreen){
    player.requestFullscreen().catch(()=>toast("Fullscreen is unavailable for this video."));
   }else{
    toast("Fullscreen is not supported in this browser.");
   }
  });
  video.addEventListener("play",()=>{
   window.clearTimeout(Number(player.dataset.endEffectTimer));
   player.classList.remove("video-ended");
   updatePlayback();
  });
  video.addEventListener("pause",updatePlayback);
  video.addEventListener("timeupdate",updateProgress);
  video.addEventListener("loadedmetadata",updateProgress);
  video.addEventListener("durationchange",updateProgress);
  video.addEventListener("ended",()=>{
   updatePlayback();
   player.classList.add("video-ended");
   player.dataset.endEffectTimer=String(window.setTimeout(()=>{
    player.classList.remove("video-ended");
    delete player.dataset.endEffectTimer;
   },2000));
  });
  updateProgress();
  updatePlayback();
 });
}
function render(){
 const feed=$("#feed"); const shown=posts.slice(0,visiblePosts);
 $("#postCount").textContent=posts.length;$("#statPosts").textContent=posts.length;$("#statProfiles").textContent=profiles.length;
 feed.innerHTML=shown.map((post,index)=>{
  const p=profile(post.profileId);
  const media=post.image?`<button class="image-viewer-trigger post-image-trigger" type="button" data-image-viewer="${esc(post.image)}" aria-label="View full post image"><img class="post-media" src="${esc(post.image)}" alt="Post image"></button>`:post.video?`<div class="post-video-player"><video class="post-media" src="${esc(post.video)}" playsinline preload="metadata"></video><div class="video-controls"><button class="video-play-toggle" type="button" aria-label="Play video" aria-pressed="false">▶</button><div class="video-progress"><input class="video-seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Seek video"><span class="video-progress-star" aria-hidden="true">★</span></div><span class="video-time">0:00 / 0:00</span><button class="video-tool video-rewind" type="button" title="Rewind 10 seconds" aria-label="Rewind 10 seconds">↶10</button><button class="video-tool video-stop" type="button" title="Stop and reset video" aria-label="Stop and reset video">■</button><label class="video-speed-label">SPEED<select class="video-speed" aria-label="Playback speed"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><button class="video-tool video-fullscreen" type="button" title="Toggle fullscreen" aria-label="Toggle fullscreen">⛶</button></div><div class="video-end-star" aria-hidden="true">✦</div></div>`:"";
  const postSettings={visibleComments:settings.initialVisibleComments,commentsEnabled:true,reactionsEnabled:true,...(post.settings||{})};
  const allComments=post.comments||[];
  const commentLimit=admin?10:postSettings.visibleComments;
  const comments=allComments.slice(Math.max(0,allComments.length-commentLimit));
  return `<article class="post${post.id === "p-new-years-awards" ? " awards-event-post" : ""}" data-post="${esc(post.id)}">${post.id === "p-new-years-awards" ? `<div class="awards-event-banner" aria-label="New Year's Awards event"><span>🏆 NEW YEAR'S AWARDS</span><small>OFFICIAL COMMUNITY EVENT</small></div>` : ""}<div class="post-head">${avatarLink(p)}<div class="post-user"><button class="post-profile-link" type="button" data-profile="${esc(p.id)}"><b>${usernameLabel(p,p.displayName)}</b>${badge(p)}<small>@${usernameLabel(p,p.username)} · ${postAgeLabel(index)}</small></button></div><button class="post-menu" data-edit-post="${esc(post.id)}" title="Edit post">···</button></div>
  <div class="post-text">${esc(post.text).replace(/\n/g,"<br>")}</div>${media}
  <div class="post-actions"><button class="action ${post.liked?'liked':''}" data-like="${esc(post.id)}">♥ ${formatCount(post.likes)} likes</button><button class="action" data-focus="${esc(post.id)}">↩ ${formatCount((post.comments||[]).length)} comments</button>${postSettings.reactionsEnabled?`<button class="action react-picker-trigger" data-react="${esc(post.id)}" aria-label="Choose a reaction">＋ <span>react</span></button>`:""}${admin?`<button class="action" data-delete="${esc(post.id)}">delete</button>`:""}</div>
  <div class="reactions">${postSettings.reactionsEnabled?Object.entries(post.reactions||{}).map(([e,n])=>{const image=reactionImage(e);return `<button class="react" data-react-existing="${esc(post.id)}|${esc(e)}" aria-label="React with ${image?"image":"emoji"} ${esc(e)}">${image?`<img src="${esc(image)}" alt="">`:`<span>${esc(e)}</span>`}<b>${formatCount(n)}</b></button>`}).join(""):""}</div>
  <div class="comments">${comments.map(c=>{let cp=profile(c.profileId);return `<div class="comment">${avatarLink(cp)}<div class="comment-content"><button class="comment-profile-link" type="button" data-profile="${esc(cp.id)}"><b>${usernameLabel(cp,cp.username)}</b>${badge(cp)}</button>${esc(c.text)}${c.image?`<button class="image-viewer-trigger comment-image-trigger" type="button" data-image-viewer="${esc(c.image)}" aria-label="View full comment image"><img class="comment-image" src="${esc(c.image)}" alt="Comment image"></button>`:""}<div class="comment-actions"><button class="comment-react-picker" type="button" data-comment-react-picker="${esc(post.id)}|${esc(c.id)}" aria-label="Choose a reaction" title="Choose a reaction">＋</button>${Object.entries(c.reactions||{}).map(([emoji,count])=>{const image=reactionImage(emoji);return `<button class="comment-react-count" data-comment-react="${esc(post.id)}|${esc(c.id)}|${esc(emoji)}" aria-label="React with ${image?"image":"emoji"} ${esc(emoji)}">${image?`<img src="${esc(image)}" alt="">`:`<span>${esc(emoji)}</span>`}<b>${formatCount(count)}</b></button>`}).join("")}${admin?`<button class="comment-edit" data-edit-comment="${esc(post.id)}|${esc(c.id)}">edit</button><button class="comment-edit" data-delete-comment="${esc(post.id)}|${esc(c.id)}">delete</button>`:""}</div></div></div>`}).join("")}
  ${!postSettings.commentsEnabled?`<div class="comment-compose"><input placeholder="Comments are turned off for this post" disabled></div>`:admin?`<div class="comment-compose"><input id="comment-${esc(post.id)}" placeholder="Write a comment as @${esc(profile(activeProfileId).username)}…"><button class="tiny-send" data-comment="${esc(post.id)}">SEND</button></div>`:`<div class="comment-compose"><input placeholder="Spectator view · comments are read-only. Create a free account to chat" disabled></div>`}
  </div></article>`;
 }).join("");
 setupPostVideos();
 renderOnlinePeople();
 $("#feedGate").classList.toggle("hidden",visiblePosts>=posts.length);
 $("#gateUnlock").textContent=admin?"ALL POSTS UNLOCKED":"ENTER ADMIN PIN →";
}
function modal(title,body,actions="",className=""){ $("#modalRoot").innerHTML=`<div class="modal-backdrop${className?` ${esc(className)}-backdrop`:""}"><div class="modal ${esc(className)}"><h2>${title}</h2>${body}${actions}</div></div>`;$("#modalRoot").querySelector(".modal-backdrop").addEventListener("click",e=>{if(e.target.classList.contains("modal-backdrop"))closeModal()})}
function closeModal(){$("#modalRoot").innerHTML=""}function badgeModal(name,image,description){
 modal("MEMBER BADGE",`
  <div class="badge-detail">
   <img src="${esc(image)}" alt="${esc(name)}">
   <div>
    <h3>${esc(name)}</h3>
    <p>${esc(description)}</p>
   </div>
  </div>`,
 `<div class="modal-actions"><button class="primary-btn" id="closeBadge">CLOSE</button></div>`,
 "badge-modal");
 $("#closeBadge").onclick=closeModal;
}
function openImageViewer(src){
 const root=$("#modalRoot");
 const close=()=>{
  root.innerHTML="";
  document.removeEventListener("keydown",onKeydown);
 };
 const onKeydown=event=>{if(event.key==="Escape")close()};
 root.innerHTML=`<div class="image-viewer-backdrop"><button class="image-viewer-close" type="button" aria-label="Close image">×</button><img class="image-viewer-full" src="${esc(src)}" alt="Full-size image"></div>`;
 root.querySelector(".image-viewer-backdrop").addEventListener("click",event=>{if(event.target===event.currentTarget)close()});
 root.querySelector(".image-viewer-close").addEventListener("click",close);
 document.addEventListener("keydown",onKeydown);
}
function toast(msg){let t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2300)}
async function loadSavedPosts() {
 try {
  let response=await fetch("./api/posts",{cache:"no-store"});
  let saved;
  let apiStorage=false;
  if(response.ok){
   saved=await response.json();
   apiStorage=true;
  }else if(response.status===404){
   saved=[];
  }else{
   throw new Error(`Saved posts request failed (${response.status}).`);
  }
  if(!Array.isArray(saved)||!saved.every(post=>post&&typeof post.id==="string"&&typeof post.profileId==="string"&&typeof post.text==="string")){
   throw new Error("Saved posts data is invalid.");
  }
  persistentPostStorageAvailable=apiStorage;
  const existingIds=new Set(posts.map(post=>post.id));
  posts.unshift(...saved.filter(post=>!existingIds.has(post.id)));
  render();
 }catch(error){
  console.error("Could not load saved posts:",error);
  toast("Saved posts couldn't be loaded. Check the server and try refreshing.");
 }
}
async function loadSavedActivity() {
 await persistentPostsReady;
 try {
  let response=await fetch("./api/activity",{cache:"no-store"});
  let activity;
  let apiStorage=false;
  if(response.ok){
   activity=await response.json();
   apiStorage=true;
  }else if(response.status===404){
   response=await fetch("./data/activity.json",{cache:"no-store"});
   if(!response.ok)throw new Error(`Saved activity request failed (${response.status}).`);
   activity=await response.json();
  }else{
   throw new Error(`Saved activity request failed (${response.status}).`);
  }
  if(!activity||!Array.isArray(activity.comments)||!Array.isArray(activity.postReactions)||!Array.isArray(activity.commentReactions)){
   throw new Error("Saved activity data is invalid.");
  }
  for(const entry of activity.comments){
   if(!entry||typeof entry.postId!=="string"||!entry.comment||typeof entry.comment.id!=="string"||typeof entry.comment.profileId!=="string"||typeof entry.comment.text!=="string"||!posts.some(post=>post.id===entry.postId)){
    throw new Error("Saved comment refers to a missing post or is invalid.");
   }
  }
  for(const entry of activity.postReactions){
   if(!entry||typeof entry.postId!=="string"||typeof entry.emoji!=="string"||!Number.isInteger(entry.count)||entry.count<1||!posts.some(post=>post.id===entry.postId)){
    throw new Error("Saved post reaction is invalid.");
   }
  }
  for(const entry of activity.commentReactions){
   const post=entry&&posts.find(item=>item.id===entry.postId);
   const comment=post?.comments?.some(item=>item.id===entry.commentId)
    ||activity.comments.some(item=>item.postId===entry.postId&&item.comment.id===entry.commentId);
   if(!post||typeof entry.emoji!=="string"||!Number.isInteger(entry.count)||entry.count<1||!comment){
    throw new Error("Saved comment reaction is invalid.");
   }
  }
  persistentActivityStorageAvailable=apiStorage;
  for(const entry of activity.comments){
   const post=posts.find(item=>item.id===entry.postId);
   post.comments=post.comments||[];
   if(!post.comments.some(comment=>comment.id===entry.comment.id))post.comments.push(entry.comment);
  }
  for(const entry of activity.postReactions){
   const post=posts.find(item=>item.id===entry.postId);
   post.reactions=post.reactions||{};
   post.reactions[entry.emoji]=(Number(post.reactions[entry.emoji])||0)+entry.count;
  }
  for(const entry of activity.commentReactions){
   const comment=posts.find(item=>item.id===entry.postId)?.comments?.find(item=>item.id===entry.commentId);
   comment.reactions=comment.reactions||{};
   comment.reactions[entry.emoji]=(Number(comment.reactions[entry.emoji])||0)+entry.count;
  }
  render();
 }catch(error){
  persistentActivityStorageAvailable=false;
  console.error("Could not load saved activity:",error);
  toast("Saved comments or reactions couldn't be loaded. Check the server and try refreshing.");
 }
}
async function saveActivity(action,requiresAdmin=false) {
 await persistentActivityReady;
 if(!persistentActivityStorageAvailable)return false;
 const headers={"Content-Type":"application/json"};
 if(requiresAdmin)headers["X-Admin-Pin"]=adminPin;
 const response=await fetch("./api/activity",{method:"POST",headers,body:JSON.stringify(action)});
 const result=await response.json();
 if(!response.ok)throw new Error(result.error||`Save failed (${response.status}).`);
 return true;
}
function askPin() {
 modal("HOLD ON. ARE YOU ADMIN?",`<p>Please type in the admin key to unlock posting, comments and older posts.</p><label>ADMIN KEY</label><input id="pinInput" placeholder="Enter admin pin" autocomplete="off"><p id="pinError" style="color:#ff6684"></p>`,`<div class="modal-actions"><button class="secondary-btn" id="cancelModal">CANCEL</button><button class="primary-btn" id="submitPin">UNLOCK ACCESS →</button></div>`);
 $("#cancelModal").onclick=closeModal;
 $("#submitPin").onclick=()=>{
  if($("#pinInput").value===settings.adminPin){
   admin=true;
   adminPin=$("#pinInput").value;
   visiblePosts=posts.length;
   closeModal();
   render();
   toast("Admin access unlocked.");
  }else{
   $("#pinError").textContent="That pin doesn't look right. Try again.";
  }
 };
 $("#pinInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("#submitPin").click()});
}
function postEditor(post=null,useSelectedProfile=false) {
 if(!admin)return askPin();
 const p=post||{text:"",image:"",video:""};
 modal(post?"EDIT POST":"CREATE A POST",`<p>New posts are saved to this project when using <b>npm start</b>. Edits remain in this browser session.</p><label>POST TEXT</label><textarea id="postText">${esc(p.text)}</textarea><label>IMAGE PATH OR URL (OPTIONAL)</label><input id="postImage" value="${esc(p.image||"")}" placeholder="assets/my-image.jpg"><label>VIDEO PATH OR URL (OPTIONAL)</label><input id="postVideo" value="${esc(p.video||"")}" placeholder="assets/my-video.mp4">`,`<div class="modal-actions"><button class="secondary-btn" id="cancelModal">CANCEL</button><button class="primary-btn" id="savePost">SAVE POST</button></div>`);
 $("#cancelModal").onclick=closeModal;
 $("#savePost").onclick=async()=>{
  const text=$("#postText").value.trim();
  if(!text)return toast("Add some post text first.");
  const image=$("#postImage").value.trim();
  const video=$("#postVideo").value.trim();
  await persistentPostsReady;
  if(post){
   post.text=text;
   post.image=image;
   post.video=video;
  }else{
   const newPost={id:"p"+Date.now(),profileId:useSelectedProfile?activeProfileId:owner.id,text,date:new Date().toISOString(),image,video,likes:0,reactions:{},comments:[]};
   if(persistentPostStorageAvailable){
    try{
     const response=await fetch("./api/posts",{method:"POST",headers:{"Content-Type":"application/json","X-Admin-Pin":adminPin},body:JSON.stringify(newPost)});
     const result=await response.json();
     if(!response.ok)throw new Error(result.error||`Save failed (${response.status}).`);
     posts.unshift(result);
    }catch(error){
     console.error("Could not save post:",error);
     return toast(`Post wasn't saved: ${error.message}`);
    }
   }else{
    posts.unshift(newPost);
   }
  }
  closeModal();
  render();
  toast(post?"Post saved for this session.":persistentPostStorageAvailable?"Post saved to this project.":"Post saved for this session only. Use npm start to save it to the project.");
 };
}
function updateAccountSwitchButton(){
 const button=$("#accountSwitch");
 const selected=profile(activeProfileId);
 button.title=`Switch account (currently @${selected.username})`;
 button.setAttribute("aria-label",`Switch posting and commenting account. Current account: @${selected.username}`);
}
function switchPostingAccount(){
 if(!admin)return askPin();
 modal("SWITCH ACCOUNT",`<p>New posts and comments will use the selected account.</p><label>POST AND COMMENT AS</label><select id="activeProfileSelect">${profiles.map(person=>`<option value="${esc(person.id)}" ${person.id===activeProfileId?"selected":""}>${esc(person.displayName)} · @${esc(person.username)}</option>`).join("")}</select>`,`<div class="modal-actions"><button class="secondary-btn" id="cancelModal">CANCEL</button><button class="primary-btn" id="saveAccount">SWITCH ACCOUNT</button></div>`);
 $("#cancelModal").onclick=closeModal;
 $("#saveAccount").onclick=()=>{
  const selected=profiles.find(person=>person.id===$("#activeProfileSelect").value);
  if(!selected)return toast("Choose an existing account.");
  activeProfileId=selected.id;
  updateAccountSwitchButton();
  closeModal();
  render();
  toast(`Now posting and commenting as @${selected.username}.`);
 };
}
async function commentEditor(postId){
 if(!admin)return askPin();
 const input=$(`#comment-${CSS.escape(postId)}`);
 const text=input?.value.trim();
 if(!text)return toast("Write a comment first.");
 const post=posts.find(item=>item.id===postId);
 if(!post)return toast("That post could not be found.");
 const comment={id:`c${Date.now()}-${Math.random().toString(36).slice(2,8)}`,profileId:activeProfileId,text,image:"",likes:0,reactions:{}};
 try{
  await saveActivity({type:"comment",postId,comment},true);
 }catch(error){
  console.error("Could not save comment:",error);
  return toast(`Comment wasn't saved: ${error.message}`);
 }
 post.comments=post.comments||[];
 post.comments.push(comment);
 render();
 document.querySelector(`[data-post="${CSS.escape(postId)}"] .comment-compose`)?.scrollIntoView({behavior:"smooth",block:"nearest"});
 toast(persistentActivityStorageAvailable?`Comment saved as @${profile(activeProfileId).username}.`:`Comment added as @${profile(activeProfileId).username} for this session only.`);
}
async function addReaction(postId,emoji,commentId=""){
 if(typeof emoji!=="string"||!emoji.trim()||emoji.trim().length>255||emoji.includes("|")){
  return toast("Reaction must be 255 characters or fewer and cannot contain |.");
 }
 emoji=emoji.trim();
 const post=posts.find(item=>item.id===postId);
 const target=commentId?post?.comments?.find(item=>item.id===commentId):post;
 if(!target)return;
 try{
  await saveActivity({type:"reaction",target:commentId?"comment":"post",postId,commentId,emoji});
 }catch(error){
  console.error("Could not save reaction:",error);
  return toast(`Reaction wasn't saved: ${error.message}`);
 }
 target.reactions=target.reactions||{};
 target.reactions[emoji]=(Number(target.reactions[emoji])||0)+1;
 render();
 if(!persistentActivityStorageAvailable)toast("Reaction added for this session only.");
}
function openReactionPicker(postId,commentId=""){
 const choices=reactionImages.map(name=>{
  const src=`reacts/${name.split("/").map(encodeURIComponent).join("/")}`;
  return `<button class="reaction-choice" type="button" data-reaction-image="${esc(name)}" aria-label="Choose ${esc(name)}"><img src="${esc(src)}" alt="${esc(name)}"></button>`;
 }).join("");
 modal("CHOOSE A REACTION",`<p>Pick an image or GIF reaction.</p><div class="reaction-picker-grid" id="reactionPickerGrid">${choices}</div>`,`<div class="modal-actions"><button class="secondary-btn" id="cancelReaction">CANCEL</button></div>`);
 $("#cancelReaction").onclick=closeModal;
 $("#reactionPickerGrid").addEventListener("click",event=>{
  const choice=event.target.closest("[data-reaction-image]");
  if(!choice)return;
  const reaction=choice.dataset.reactionImage;
  closeModal();
  void addReaction(postId,reaction,commentId);
 });
}
function renderClubs(){
 $("#clubsView").innerHTML=`
  <div class="clubs-heading"><div><div class="eyebrow">YOUR COMMUNITY, YOUR CREW</div><h1>Find your <em>club.</em></h1><p>Verified spaces made by the people who make Commentate feel like home.</p></div><span class="clubs-heading-mark" aria-hidden="true">✦</span></div>
  <div class="clubs-grid">${clubs.map(club=>`
   <button class="club-card" type="button" data-club="${esc(club.id)}" style="--club-bg:url(&quot;${esc(club.background)}&quot;)">
    <span class="club-cover"></span><span class="club-card-content"><img class="club-avatar" src="${esc(club.avatar)}" alt=""><span class="club-copy"><b>${esc(club.name)}${club.verified?` <img class="club-verified" src="${esc(VERIFIED_IMAGE)}" alt="Verified">`:""}</b><small>${formatCount(club.members)} members · ${formatCount(club.following)} following</small></span><span class="club-open" aria-hidden="true">↗</span></span>
    <span class="club-card-stats"><span>♥ ${formatCount(club.likes)} likes</span><span>✦ ${formatCount(club.reactions.reduce((total,reaction)=>total+(Number(reaction.count)||0),0))} reactions</span></span>
   </button>`).join("")}</div>`;
}
function showView(view){
 const clubsOpen=view==="clubs";
 $("#feedView").classList.toggle("hidden",clubsOpen);
 $("#clubsView").classList.toggle("hidden",!clubsOpen);
 $("#homeNav").classList.toggle("active",!clubsOpen);
 $("#clubsNav").classList.toggle("active",clubsOpen);
}
function clubModal(id){
 const club=clubs.find(item=>item.id===id);
 if(!club)return;
 const reactions=club.reactions.length
  ?club.reactions.map(reaction=>{const image=reaction.image&&reactionImage(reaction.image);const label=reaction.label||reaction.image||"Reaction";return `<span class="club-reaction-stat">${image?`<img src="${esc(image)}" alt="${esc(label)}">`:esc(label)} <b>${formatCount(reaction.count)}</b></span>`}).join("")
  :`<span class="club-no-reactions">No reactions yet</span>`;
 modal(`<div class="club-modal-hero" style="--club-bg:url(&quot;${esc(club.background)}&quot;)"><img src="${esc(club.avatar)}" alt=""><div><h2>${esc(club.name)}${club.verified?` <img class="club-verified" src="${esc(VERIFIED_IMAGE)}" alt="Verified">`:""}</h2><p>Verified Commentate club</p></div></div>`,
  `<div class="club-detail-stats"><div><b>${formatCount(club.members)}</b><span>MEMBERS</span></div><div><b>${formatCount(club.following)}</b><span>FOLLOWING</span></div><div><b>${formatCount(club.likes)}</b><span>LIKES</span></div></div><h3 class="club-detail-heading">REACTIONS</h3><div class="club-reaction-stats">${reactions}</div><p>Edit this club's members, following, likes, and reactions in <code>clubs/clubs.js</code>.</p>`,
  `<div class="modal-actions"><button class="primary-btn" id="closeProfile">CLOSE</button></div>`);
 $("#closeProfile").onclick=closeModal;
}
function profileModal(id){
 let p=profile(id);
 const effects=p.profileCardEffects||{};
 const effectClass=effects.deadRose?"profile-card--dead-rose":effects.angelicLight?"profile-card--angelic-light":effects.moonydays?"profile-card--moonydays":effects.festiveBatHood?"profile-card--festive-bat":"";
 const theme=effects.deadRose?{name:"dead-rose"}:effects.angelicLight?{name:"angelic-light"}:effects.moonydays?{name:"moonydays",image:"Badges/MoonyLights.png"}:effects.festiveBatHood?{name:"festive-bat",image:"Badges/FeestiveBatHood.png"}:null;
 const heroClass=theme?`profile-hero profile-hero--${theme.name}`:"profile-hero";
 const bannerTint=/^#[\da-f]{6}$/i.test(p.profileBannerTint||"")?p.profileBannerTint:null;
 const heroStyle=p.profileBackground&&(!theme||effects.angelicLight||effects.deadRose)?`style="background-image:linear-gradient(180deg,${bannerTint?`${esc(bannerTint)}99`:"rgba(10,10,14,.35)"} 0%,${bannerTint?"rgba(45,5,12,.82)":"rgba(10,10,14,.85)"} 100%),url('${esc(p.profileBackground)}');background-size:cover;background-position:center;padding:14px;border-radius:12px"`:"";
 const themeArt=theme&&theme.image?`<img class="profile-card-theme-art" src="${theme.image}" alt="">`:"";
 const angelicProfileDec=effects.angelicLight?`<img class="profile-card-angelic-profile-dec" src="VFX/Angelics-light-profile-dec.png" alt="">`:"";
 const deadRoseProfileDec=effects.deadRose?`<img class="profile-card-dead-rose-profile-dec" src="VFX/Dead-rose-profile.png" alt="">`:"";
 modal(`<div class="${heroClass}" ${heroStyle}>${themeArt}${angelicProfileDec}${deadRoseProfileDec}${avatar(p)}<div><h2 class="profile-card-name">${usernameLabel(p,p.displayName)}</h2><p class="profile-card-handle">@${usernameLabel(p,p.username)} ${badge(p)}</p></div></div>`,`<p>${esc(p.bio)}</p><div class="profile-stats"><span><b>${formatCount(p.followers)}</b> FOLLOWERS</span>${p.following===undefined?"":`<span><b>${formatCount(p.following)}</b> FOLLOWING</span>`}<span><b>${posts.filter(x=>x.profileId===p.id).length}</b> POSTS</span><span><b>${p.artist?"ARTIST":esc(p.role||"MEMBER")}</b></span></div><p>${p.artist?`♫ ${esc(p.musicName)}`:"Not listed as an artist."}</p><p>Profile ID: <code>${esc(p.id)}</code></p>`,`<div class="modal-actions"><button class="secondary-btn" id="copyProfile">COPY PROFILE ID</button><button class="primary-btn" id="closeProfile">CLOSE</button></div>`,effectClass);
 $("#closeProfile").onclick=closeModal;
 $("#copyProfile").onclick=()=>{navigator.clipboard?.writeText(p.id);toast("Profile ID copied.")};
}function openBundlesPrompt(){
 modal("WHATS UR ACCOUNT ID?",`<p class="bundle-prompt-copy">IFM YOU WANNA SEE JUST HOW THE BUNDLES WOULD LOOK ON YOURE CARD. COPY UR ID AND PAST IT HERE!</p><label class="bundle-id-label" for="bundleAccountId">ACCOUNT ID</label><input id="bundleAccountId" class="bundle-id-input" type="text" autocomplete="off" spellcheck="false" placeholder="Example: k-logs"><p id="bundleIdError" class="bundle-id-error" aria-live="polite"></p>`,`<div class="modal-actions"><button class="primary-btn" id="bundleSubmit">VIEW BUNDLES</button></div>`,"bundle-prompt");
 const input=$("#bundleAccountId"),error=$("#bundleIdError");
 const submit=()=>{
  const id=input.value.trim().toLowerCase();
  const person=profiles.find(item=>item.id.toLowerCase()===id);
  if(!person){error.textContent="That account ID wasn't found. Check it and try again.";input.focus();return;}
  closeModal();
  window.setTimeout(()=>showBundleShop(person),240);
 };
 $("#bundleSubmit").onclick=submit;
 input.addEventListener("keydown",event=>{if(event.key === "Enter")submit()});
 input.focus();
}
function showBundleShop(person){
 const bundleCards=`<article class="bundle-option bundle-option--angelic"><div class="bundle-option-art"><img src="VFX/Angelics-light-top-banner.png" alt="Angelic Light bundle preview"><span>ANGELIC LIGHT</span></div><h3>Angelic Light</h3><p>Golden light, celestial detail, and a soft glowing profile frame.</p><div class="bundle-comes-with"><b>COMES WITH</b><ul><li><img src="VFX/Angelics-light-top-banner.png" alt="">Profile card banner</li><li><img src="VFX/Angelics-light-profile-dec.png" alt="">Profile decoration</li><li><img src="Badges/Angelics-light-badge.png" alt="">Angelic's First Light username trophy</li></ul></div><div class="bundle-price">US$79.99</div><small>ART MADE BY: COMMENTATE VFX</small><button type="button" class="bundle-select" data-bundle-select="Angelic Light">SELECT BUNDLE</button></article><article class="bundle-option bundle-option--dead-rose"><div class="bundle-option-art"><img src="VFX/Dead-rose-top-banner.png" alt="Dead Rose bundle preview"><span>DEAD ROSE</span></div><h3>Dead Rose</h3><p>Neon red rose symbols, a dark crimson frame, and a dramatic profile decoration.</p><div class="bundle-price">US$99.99</div><small>ART MADE BY: COMMENTATE VFX</small><button type="button" class="bundle-select" data-bundle-select="Dead Rose">SELECT BUNDLE</button></article>`;
 const bannerTint=/^#[\da-f]{6}$/i.test(person.profileBannerTint||"")?person.profileBannerTint:null;
 const previewHeroStyle=person.profileBackground?`style="background-image:linear-gradient(180deg,${bannerTint?`${esc(bannerTint)}99`:"rgba(10,10,14,.35)"} 0%,${bannerTint?"rgba(45,5,12,.82)":"rgba(10,10,14,.85)"} 100%),url('${esc(person.profileBackground)}');background-size:cover;background-position:center;padding:14px;border-radius:12px"`:"";
 const previewProfile=`<div class="modal bundle-profile-preview profile-card--angelic-light"><h2><div class="profile-hero profile-hero--angelic-light" ${previewHeroStyle}><img class="profile-card-angelic-profile-dec" src="VFX/Angelics-light-profile-dec.png" alt="">${avatar(person)}<div><h2 class="profile-card-name">${usernameLabel(person,person.displayName)}</h2><p class="profile-card-handle">@${usernameLabel(person,person.username)} ${badge(person)}</p></div></div></h2><p>${esc(person.bio)}</p><div class="profile-stats"><span><b>${formatCount(person.followers)}</b> FOLLOWERS</span>${person.following===undefined?"":`<span><b>${formatCount(person.following)}</b> FOLLOWING</span>`}<span><b>${posts.filter(x=>x.profileId===person.id).length}</b> POSTS</span><span><b>${person.artist?"ARTIST":esc(person.role||"MEMBER")}</b></span></div><p>${person.artist?`♫ ${esc(person.musicName)}`:"Not listed as an artist."}</p><p>Profile ID: <code>${esc(person.id)}</code></p><div class="modal-actions"><button class="secondary-btn" type="button">COPY PROFILE ID</button><button class="primary-btn" type="button">CLOSE</button></div></div>`;
 modal("BUNDLES",`<div class="bundle-shop-head"><span>BUNDLE PREVIEW</span><small>PROFILE ID: ${esc(person.id)}</small></div><div class="bundle-shop-stage">${previewProfile}<div class="bundle-stage-copy"><b>YOUR ACCOUNT, UPGRADED</b><p>Preview premium VFX bundles on your profile card before choosing one.</p></div></div><div class="bundle-card-grid">${bundleCards}</div>`,`<div class="modal-actions"><button class="primary-btn" id="closeBundleShop">CLOSE SHOP</button></div>`,"bundle-shop");
 $("#closeBundleShop").onclick=closeModal;
 document.querySelectorAll("[data-bundle-select]").forEach(button=>button.onclick=()=>toast(`${button.dataset.bundleSelect} bundle selected.`));
}
$("#bundlesNav").onclick=openBundlesPrompt;$("#adminBtn").onclick=askPin;$("#gateUnlock").onclick=askPin;$("#openUpdates").onclick=()=>modal("WHAT'S NEW — COMMENTATE",`<p><b>01 / The feed is alive.</b><br>Newest posts appear first. The public view starts with two posts.</p><p><b>02 / Community profiles.</b><br>Tap a username or avatar to open a profile card.</p><p><b>03 / Admin controls.</b><br>Use the admin key to unlock older posts, create posts and add comments.</p><p><b>04 / Music corner.</b><br>Drag the player by its title bar and resize from the bottom-right corner.</p>`,`<div class="modal-actions"><button class="primary-btn" id="closeProfile">LET'S GO</button></div>`);$("#modalRoot").addEventListener("click",e=>{if(e.target.id==="closeProfile")closeModal()});
function setPeoplePanelOpen(open){
 const panel=$("#onlinePanel");
 panel.classList.toggle("hidden",!open);
 panel.setAttribute("aria-hidden",String(!open));
 $("#peopleToggle").setAttribute("aria-expanded",String(open));
 renderOnlinePeople();
}
function togglePeoplePanel(){setPeoplePanelOpen($("#onlinePanel").classList.contains("hidden"))}
$("#peopleNav").onclick=()=>{
 if(settings.peopleRequiresAdmin&&!admin)return askPin();
 togglePeoplePanel();
};
$("#peopleToggle").onclick=togglePeoplePanel;
$("#onlineClose").onclick=()=>setPeoplePanelOpen(false);
$("#onlineMinimize").onclick=()=>{
 const minimized=$("#onlinePanel").classList.toggle("minimized");
 $("#onlineMinimize").textContent=minimized?"+":"−";
 $("#onlineMinimize").title=minimized?"Restore people panel":"Minimize people panel";
 $("#onlineMinimize").setAttribute("aria-label",$("#onlineMinimize").title);
};
const peoplePanel=$("#onlinePanel"),peoplePanelHead=$("#onlinePanelHead");
let peoplePanelDrag=null;
peoplePanelHead.addEventListener("pointerdown",event=>{
 if(event.target.closest("button"))return;
 const rect=peoplePanel.getBoundingClientRect();
 peoplePanelDrag={x:event.clientX-rect.left,y:event.clientY-rect.top};
 peoplePanelHead.setPointerCapture(event.pointerId);
});
peoplePanelHead.addEventListener("pointermove",event=>{
 if(!peoplePanelDrag)return;
 const left=Math.max(0,Math.min(window.innerWidth-peoplePanel.offsetWidth,event.clientX-peoplePanelDrag.x));
 const top=Math.max(0,Math.min(window.innerHeight-peoplePanel.offsetHeight,event.clientY-peoplePanelDrag.y));
 peoplePanel.style.left=`${left}px`;
 peoplePanel.style.top=`${top}px`;
 peoplePanel.style.right="auto";
 peoplePanel.style.bottom="auto";
});
peoplePanelHead.addEventListener("pointerup",()=>{peoplePanelDrag=null});
function cycleRandomPresence(){
 const randomProfiles=profiles.filter(person=>!(["online","offline"].includes(person.presence)));
 if(randomProfiles.length){
  const person=randomProfiles[Math.floor(Math.random()*randomProfiles.length)];
  presenceState.set(person.id,!presenceState.get(person.id));
  renderOnlinePeople();
 }
 window.setTimeout(cycleRandomPresence,18000+Math.random()*18000);
}
$("#clubsNav").onclick=()=>{
 showView("clubs");
 renderClubs();
};
$("#homeNav").onclick=()=>showView("feed");

document.body.addEventListener("click",e=>{
 let el=e.target.closest("[data-image-viewer]");if(el){openImageViewer(el.dataset.imageViewer);return}
 el=e.target.closest("[data-badge-name]");if(el){badgeModal(el.dataset.badgeName,el.dataset.badgeImage,el.dataset.badgeDescription);return}
 el=e.target.closest("[data-profile]");if(el){profileModal(el.dataset.profile);return}
 el=e.target.closest("[data-club]");if(el){clubModal(el.dataset.club);return}
 el=e.target.closest("[data-like]");if(el){let p=posts.find(x=>x.id===el.dataset.like);p.liked=!p.liked;p.likes=Math.max(0,(p.likes||0)+(p.liked?1:-1));render();return}
 el=e.target.closest("[data-react]");if(el){openReactionPicker(el.dataset.react);return}
 el=e.target.closest("[data-comment-react-picker]");if(el){let [pid,cid]=el.dataset.commentReactPicker.split("|");openReactionPicker(pid,cid);return}
 el=e.target.closest("[data-react-existing]");if(el){let [id,emoji]=el.dataset.reactExisting.split("|");void addReaction(id,emoji);return}
 el=e.target.closest("[data-comment-react]");if(el){let [pid,cid,emoji]=el.dataset.commentReact.split("|");void addReaction(pid,emoji,cid);return}
 el=e.target.closest("[data-comment]");if(el){commentEditor(el.dataset.comment);return}
 if(e.target.closest("[data-comment-lock]")){askPin();return}
 el=e.target.closest("[data-focus]");if(el){document.querySelector(`[data-post="${CSS.escape(el.dataset.focus)}"] .comment-compose input`)?.focus();return}
 el=e.target.closest("[data-edit-post]");if(el){postEditor(posts.find(p=>p.id===el.dataset.editPost));return}
 el=e.target.closest("[data-delete]");if(el&&admin){posts=posts.filter(p=>p.id!==el.dataset.delete);render();return}
 el=e.target.closest("[data-like-comment]");if(el){let [pid,cid]=el.dataset.likeComment.split("|");let c=posts.find(p=>p.id===pid).comments.find(c=>c.id===cid);c.likes=(c.likes||0)+1;render();return}
 el=e.target.closest("[data-edit-comment]");if(el){if(!admin)return askPin();let [pid,cid]=el.dataset.editComment.split("|");let c=posts.find(p=>p.id===pid).comments.find(c=>c.id===cid);let t=prompt("Edit comment:",c.text);if(t!==null){c.text=t;render()}return}
 el=e.target.closest("[data-delete-comment]");if(el&&admin){let [pid,cid]=el.dataset.deleteComment.split("|");let p=posts.find(p=>p.id===pid);p.comments=p.comments.filter(c=>c.id!==cid);render();return}
});
document.body.addEventListener("keydown",e=>{
 if(e.key!=="Enter"&&e.key!==" ")return;
 const el=e.target.closest("[data-badge-name]");
 if(!el)return;
 e.preventDefault();
 badgeModal(el.dataset.badgeName,el.dataset.badgeImage,el.dataset.badgeDescription);
});
$("#adminBtn").insertAdjacentHTML("beforebegin",`<button id="newPost" class="icon-btn" title="Create post" aria-label="Create post">＋</button><button id="accountPost" class="icon-btn" title="Create a post as the selected account" aria-label="Create a post as the selected account">★</button><button id="accountSwitch" class="icon-btn account-switch-button" title="Switch posting account" aria-label="Switch posting and commenting account"><span aria-hidden="true">⟳</span></button>`);$("#newPost").onclick=()=>admin?postEditor():askPin();$("#accountPost").onclick=()=>postEditor(null,true);$("#accountSwitch").onclick=switchPostingAccount;updateAccountSwitchButton();
$("#openPlayer").onclick=()=>$("#musicPlayer").classList.remove("hidden");$("#musicToggle").onclick=()=>$("#musicPlayer").classList.toggle("hidden");$("#closePlayer").onclick=()=>$("#musicPlayer").classList.add("hidden");$("#minPlayer").onclick=()=>$("#musicPlayer").classList.toggle("compact");
const tracks=[
 {title:"Loze gaze.",src:"assets/Love gaze..mp4",artist:"MoringShedding_grey"},
 {title:"Made Us.",src:"assets/Made Us..mp4",artist:"deserve"},
 {title:"Bleeding",src:"assets/Bleeding.mp4",artist:"MoringShedding_grey"},
 {title:"Early Moring",src:"assets/Early Moring.mp4",artist:"MoringShedding_grey"},
 {title:"OG EECHOSHARE",src:"assets/OG%20EECHOSHARE.mp3",artist:"MoringShedding_grey"}
];let track=0;const audio=$("#audio");
function fmt(s){return !isFinite(s)?"0:00":`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`}
function madeBy(t){return `Made by @${t.artist}`}
function loadTrack(i,play=false){track=(i+tracks.length)%tracks.length;$("#trackTitle").textContent=tracks[track].title;$("#nowTitle").textContent=tracks[track].title;$("#nowArtist").textContent=madeBy(tracks[track]);$("#trackArtist").textContent=madeBy(tracks[track]);audio.src=tracks[track].src;$("#trackList").innerHTML=tracks.map((t,j)=>`<button class="track-item ${j===track?'active':''}" data-track="${j}">♫ ${t.title}<small>Made by @${t.artist}</small></button>`).join("");if(play)audio.play().catch(()=>toast("Press play to start audio."));}
$("#playTrack").onclick=()=>{if(audio.paused)audio.play().catch(()=>{});else audio.pause()};audio.onplay=()=>$("#playTrack").textContent="Ⅱ";audio.onpause=()=>$("#playTrack").textContent="▶";$("#nextTrack").onclick=()=>loadTrack(track+1,true);$("#prevTrack").onclick=()=>loadTrack(track-1,true);$("#trackList").onclick=e=>{let b=e.target.closest("[data-track]");if(b)loadTrack(+b.dataset.track,true)};audio.ontimeupdate=()=>{$("#seek").value=audio.duration?audio.currentTime/audio.duration*100:0;$("#elapsed").textContent=fmt(audio.currentTime);$("#duration").textContent=fmt(audio.duration)};$("#seek").oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*$("#seek").value/100};audio.onended=()=>{if(audio.loop){return;}loadTrack(track+1,true)};

const savedVolume=Number(localStorage.getItem("commentateRadioVolume"));
$("#volume").value=Number.isFinite(savedVolume)&&savedVolume>=0&&savedVolume<=100?savedVolume:70;
let radioLastVolume=Number($("#volume").value)||70;
function setRadioVolume(value){
 const volume=Math.max(0,Math.min(100,Number(value)||0));
 audio.volume=volume/100;
 audio.muted=volume===0;
 if(volume>0){
  radioLastVolume=volume;
  localStorage.setItem("commentateRadioVolume",String(volume));
 }
 $("#volume").value=volume;
 $("#volumeValue").textContent=`${volume}%`;
 $("#muteTrack").textContent=volume===0?"MUTE":"VOL";
 $("#muteTrack").setAttribute("aria-pressed",audio.muted?"true":"false");
}
setRadioVolume($("#volume").value);
$("#volume").oninput=()=>setRadioVolume($("#volume").value);
$("#muteTrack").onclick=()=>{
 if(audio.muted||audio.volume===0){
  setRadioVolume(radioLastVolume);
 }else{
  setRadioVolume(0);
 }
};

const savedSpeed=localStorage.getItem("commentateRadioSpeed");
$("#playbackSpeed").value=["0.75","1","1.25","1.5","2"].includes(savedSpeed)?savedSpeed:"1";
audio.playbackRate=Number($("#playbackSpeed").value);
$("#playbackSpeed").onchange=()=>{
 audio.playbackRate=Number($("#playbackSpeed").value);
 localStorage.setItem("commentateRadioSpeed",$("#playbackSpeed").value);
};

const savedRepeat=localStorage.getItem("commentateRadioRepeat")==="true";
audio.loop=savedRepeat;
$("#repeatTrack").setAttribute("aria-pressed",savedRepeat?"true":"false");
$("#repeatTrack").classList.toggle("active",savedRepeat);
$("#repeatTrack").onclick=()=>{
 audio.loop=!audio.loop;
 $("#repeatTrack").setAttribute("aria-pressed",audio.loop?"true":"false");
 $("#repeatTrack").classList.toggle("active",audio.loop);
 localStorage.setItem("commentateRadioRepeat",String(audio.loop));
};
loadTrack(0);
const player=$("#musicPlayer"),head=player.querySelector(".player-head");let drag=null;head.addEventListener("pointerdown",e=>{if(e.target.tagName==="BUTTON")return;let r=player.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top};head.setPointerCapture(e.pointerId)});head.addEventListener("pointermove",e=>{if(!drag)return;player.style.left=(e.clientX-drag.x)+"px";player.style.top=(e.clientY-drag.y)+"px";player.style.right="auto";player.style.bottom="auto"});head.addEventListener("pointerup",()=>drag=null);

const DEVICE_STORAGE_KEY="commentateDeviceLayout";
function detectDeviceLayout(){
 const width=window.innerWidth;
 if(width<=700||navigator.userAgent.toLowerCase().includes("mobi"))return "phone";
 if(width<=1050)return "tablet";
 return "desktop";
}
function applyDeviceLayout(device,showReset=false){
 document.body.dataset.device=device;
 const names={phone:"Phone",tablet:"Tablet",desktop:"Desktop"};
 const deviceButton=$("#deviceLayoutBtn");
 if(deviceButton){
  deviceButton.title=`Change device layout (currently ${names[device]||"detected"})`;
  deviceButton.setAttribute("aria-label",`Change device layout, currently ${names[device]||"detected"}`);
 }
 if(showReset){
  toast(`${names[device]||"Selected"} layout saved.`);
 }
}
function openDeviceSetup(){
 if(document.getElementById("deviceSetup"))return;
 const backdrop=document.createElement("div");
 backdrop.id="deviceSetup";
 backdrop.className="device-setup-backdrop";
 backdrop.innerHTML=`
  <section class="device-setup" role="dialog" aria-modal="true" aria-labelledby="deviceSetupTitle">
   <button class="device-close-button" type="button" aria-label="Close device layout chooser">×</button>
   <div class="device-setup-kicker">WELCOME TO COMMENTATE</div>
   <h2 id="deviceSetupTitle">What device are you using?</h2>
   <p>Choose a layout for this device. We can reload the page and adjust the sidebar, feed and controls automatically.</p>
   <div class="device-options">
    <button class="device-option" type="button" data-device-choice="phone"><span class="device-option-icon" aria-hidden="true">▯</span><b>Phone</b><small>Compact one-column layout</small></button>
    <button class="device-option" type="button" data-device-choice="tablet"><span class="device-option-icon" aria-hidden="true">▭</span><b>Tablet</b><small>Balanced sidebar layout</small></button>
    <button class="device-option" type="button" data-device-choice="desktop"><span class="device-option-icon" aria-hidden="true">▰</span><b>Desktop</b><small>Full three-column layout</small></button>
   </div>
  </section>`;
 document.body.appendChild(backdrop);
 const close=()=>backdrop.remove();
 backdrop.querySelector(".device-close-button").addEventListener("click",close);
 backdrop.addEventListener("click",e=>{if(e.target===backdrop)close();});
 backdrop.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
 backdrop.querySelectorAll("[data-device-choice]").forEach(button=>{
  button.addEventListener("click",()=>{
   const device=button.dataset.deviceChoice;
   localStorage.setItem(DEVICE_STORAGE_KEY,device);
   applyDeviceLayout(device);
   window.location.reload();
  });
 });
}
$("#deviceLayoutBtn").addEventListener("click",openDeviceSetup);
const savedDeviceLayout=localStorage.getItem(DEVICE_STORAGE_KEY);
const allowedDeviceLayouts=["phone","tablet","desktop"];
applyDeviceLayout(allowedDeviceLayouts.includes(savedDeviceLayout)?savedDeviceLayout:detectDeviceLayout());
if(!allowedDeviceLayouts.includes(savedDeviceLayout)){
 window.setTimeout(openDeviceSetup,1600);
}
render();cycleRandomPresence();setTimeout(()=>$("#loader").classList.add("done"),1500);
persistentPostsReady=loadSavedPosts();
persistentActivityReady=loadSavedActivity();


// VERSION CHECK — bump version.json whenever you publish a new GitHub Pages update.
const COMMENTATE_VERSION_URL = new URL("./version.json", import.meta.url);
let commentateVersionCheckStarted = false;

async function checkForCommentateUpdate() {
  try {
    const response = await fetch(`${COMMENTATE_VERSION_URL.href}?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    const latest = await response.json();
    const latestVersion = String(latest.version || "");
    if (latestVersion && latestVersion !== window.commentateCurrentVersion) {
      showCommentateUpdateNotice(latestVersion);
    }
  } catch (error) {
    // Keep the website usable if the version file is temporarily unavailable.
  }
}

function showCommentateUpdateNotice(version) {
  if (document.getElementById("commentate-update-notice")) return;
  const notice = document.createElement("div");
  notice.id = "commentate-update-notice";
  notice.className = "update-notice-backdrop";
  notice.innerHTML = `
    <section class="update-notice" role="dialog" aria-modal="true" aria-labelledby="updateNoticeTitle">
      <div class="update-notice-kicker">COMMENTATE · UPDATE AVAILABLE</div>
      <h2 id="updateNoticeTitle">SORRY TO STOP YOU.</h2>
      <p>You're currently on the old version. Click the refresh button to load the newest update.</p>
      <div class="update-notice-version">NEW VERSION ${esc(version)}</div>
      <button class="update-refresh-button" type="button">REFRESH WEBSITE ↻</button>
    </section>
  `;
  document.body.appendChild(notice);
  notice.querySelector(".update-refresh-button").addEventListener("click", () => {
    window.location.reload();
  });
}

async function startCommentateVersionCheck() {
  if (commentateVersionCheckStarted) return;
  commentateVersionCheckStarted = true;
  try {
    const response = await fetch(`${COMMENTATE_VERSION_URL.href}?t=${Date.now()}`, { cache: "no-store" });
    if (response.ok) {
      const data = await response.json();
      window.commentateCurrentVersion = String(data.version || "1.0.5");
    } else {
      window.commentateCurrentVersion = "1.0.5";
    }
  } catch (error) {
    window.commentateCurrentVersion = "1.0.5";
  }
  // Check every minute; visitors already on the page will be notified after deployment.
  window.setInterval(checkForCommentateUpdate, 60000);
}

startCommentateVersionCheck();
