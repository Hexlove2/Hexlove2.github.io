import{t as e}from"./cardTilt.CwyuLt4w.js";import{c as t,l as n,s as r,t as i,u as a}from"./backend.B0J7feXh.js";var o=class{base;token;live=!0;label;constructor(e,t){this.base=e,this.token=t,this.label=e.replace(/^https?:\/\//,``)}url(e,t={},n=!1){let r=new URL(e,this.base);for(let[e,n]of Object.entries(t))n!==``&&n!==void 0&&r.searchParams.set(e,String(n));return n&&r.searchParams.set(`token`,this.token),r.toString()}async call(e,t,n={},r,a){let o;try{o=await fetch(this.url(t,n),{method:e,headers:{Authorization:`Bearer ${this.token}`,...r===void 0?{}:{"Content-Type":`application/json`}},body:r===void 0?void 0:JSON.stringify(r),signal:a})}catch(e){throw a?.aborted||e instanceof DOMException&&e.name===`AbortError`?e:new i(`无法连接本地 Sunday Server (${this.label})，请确认服务已启动`,0)}let s={};try{s=await o.json()}catch{if(o.ok)throw new i(`服务端返回了无效 JSON (${t})`,o.status)}if(!o.ok)throw new i(String(s.error??`HTTP ${o.status}`),o.status,s);return s}ping(){return this.call(`GET`,`/api/ping`)}hosts(){return this.call(`GET`,`/api/hosts`)}connect(e){return this.call(`POST`,`/api/connect`,{host:e})}async listDir(e,t){return(await this.call(`GET`,`/api/fs/list`,{host:e,path:t})).entries}async readText(e,t){return(await this.call(`GET`,`/api/fs/read`,{host:e,path:t})).content??``}async rawImageUrl(e,t){let n=await fetch(this.url(`/api/fs/raw`,{host:e,path:t}),{headers:{Authorization:`Bearer ${this.token}`}});if(!n.ok)throw new i(`无法读取图片 (HTTP ${n.status})`,n.status);let r=await n.blob(),a=URL.createObjectURL(r);return{url:a,revoke:()=>URL.revokeObjectURL(a)}}getConfig(){return this.call(`GET`,`/api/yolo/config`)}async saveConfig(e){await this.call(`PUT`,`/api/yolo/config`,{},e)}discover(e,t,n=``){return this.call(`POST`,`/api/yolo/discover`,{},{host:e,runtime:t,wslDistro:n})}probe(e,t,n,r=``,i=``,a=``){return this.call(`POST`,`/api/yolo/probe`,{},{host:e,runtime:t,python:n,wslDistro:r,profileId:i,workspace:a})}scanDataset(e,t){return this.call(`POST`,`/api/yolo/dataset/scan`,{},{host:e,path:t})}listDatasetImages(e,t,n){return this.call(`POST`,`/api/yolo/dataset/images`,{},{host:e,path:t,task:n||``})}async listDatasetSplits(e=``,t=``){return(await this.call(`GET`,`/api/yolo/splits`,{host:e,path:t})).splits||[]}async saveDatasetSplit(e){return(await this.call(`POST`,`/api/yolo/splits`,{},e)).split}async deleteDatasetSplit(e){await this.call(`DELETE`,`/api/yolo/splits/${encodeURIComponent(e)}`)}discoverWorkspace(e,t,n=!0){return this.call(`POST`,`/api/yolo/workspace/discover`,{},{host:e,path:t,saveToRoot:n})}async scanWeights(e,t,n=``,r=``){return(await this.call(`POST`,`/api/yolo/weights/scan`,{},{host:e,path:t,runtime:n,wslDistro:r})).items}async listRuns(e=!1,t=``,n=!1){let r={};return e&&(r.refresh=1),t&&(r.profileId=t),n&&!e&&(r.activeOnly=1),(await this.call(`GET`,`/api/yolo/runs`,r)).runs}async startRun(e,t){let n=await fetch(this.url(`/api/yolo/runs/start`),{method:`POST`,headers:{Authorization:`Bearer ${this.token}`,"Content-Type":`application/json`},body:JSON.stringify(e)});if(!n.ok||!n.body){let e=await n.json().catch(()=>({}));throw new i(String(e.error??`HTTP ${n.status}`),n.status)}let r=n.body.pipeThrough(new TextDecoderStream).getReader(),a=``,o=null;for(;;){let{value:e,done:n}=await r.read();if(n)break;a+=e;let s;for(;(s=a.indexOf(`
`))>=0;){let e=a.slice(0,s).trim();if(a=a.slice(s+1),!e)continue;let n=JSON.parse(e);if(t(n),n.stage===`error`)throw new i(n.error||`启动训练失败`,400);n.stage===`started`&&n.run&&(o=n.run)}}if(!o)throw new i(`启动流意外中断`,0);return o}getRun(e,t){let n={};return t?.csv===!1&&(n.csv=0),t?.artifacts===!1&&(n.artifacts=0),t?.yaml===!1?n.yaml=0:t?.yaml===!0&&(n.yaml=1),t?.job===!1&&(n.job=0),t?.csvSig&&(n.csvSig=t.csvSig),this.call(`GET`,`/api/yolo/runs/${encodeURIComponent(e)}`,n,void 0,t?.signal)}async stopRun(e,t=!1){await this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/stop`,{},{force:t})}prioritizeRun(e){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/prioritize`)}resumeRun(e){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/resume`)}retryColabFinalize(e){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/colab-finalize`)}renameRun(e,t){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/rename`,{},{name:t})}colabStatus(){return this.call(`GET`,`/api/yolo/colab/status`)}colabStopAll(){return this.call(`POST`,`/api/yolo/colab/stop-all`)}driveStatus(e=!0){return this.call(`GET`,`/api/yolo/drive/status`,{items:e?`1`:`0`})}driveDeleteItem(e){return this.call(`DELETE`,`/api/yolo/drive/item`,{path:e})}async listEvalHistory(e=``,t=``){return(await this.call(`GET`,`/api/yolo/eval/history`,{seriesId:e,runId:t})).records||[]}async deleteEval(e){await this.call(`DELETE`,`/api/yolo/eval/${encodeURIComponent(e)}`)}async runEval(e,t){let n=await fetch(this.url(`/api/yolo/eval/run`),{method:`POST`,headers:{Authorization:`Bearer ${this.token}`,"Content-Type":`application/json`},body:JSON.stringify(e)});if(!n.ok||!n.body){let e=await n.json().catch(()=>({}));throw new i(String(e.error??`HTTP ${n.status}`),n.status)}let r=n.body.pipeThrough(new TextDecoderStream).getReader(),a=``,o=[];for(;;){let{value:e,done:n}=await r.read();if(n)break;a+=e;let s;for(;(s=a.indexOf(`
`))>=0;){let e=a.slice(0,s).trim();if(a=a.slice(s+1),!e)continue;let n=JSON.parse(e);if(t(n),n.stage===`error`)throw new i(n.error||`性能评测失败`,400);if(n.stage===`result`&&n.record&&o.push(n.record),n.stage===`done`&&n.records)return n.records}}return o}async deleteRun(e,t=!1){await this.call(`DELETE`,`/api/yolo/runs/${encodeURIComponent(e)}`,t?{remote:1}:{})}ws(e,t){return new WebSocket(this.url(e,t,!0).replace(/^http/,`ws`))}followLog(e,t,n,r){let i={id:e};typeof r?.offset==`number`&&r.offset>=0&&(i.offset=r.offset),typeof r?.interval==`number`&&r.interval>0&&(i.interval=r.interval),r?.once&&(i.once=1);let a=this.ws(`/ws/yolo/log`,i),o=!1;return a.onmessage=e=>{if(o)return;let r=JSON.parse(e.data);r.type===`data`&&t(r.text||``,r.size||0,{offset:typeof r.offset==`number`?r.offset:r.size||0,size:r.size||0,reset:!!r.reset}),r.type===`error`&&n(r.message||`日志流出错`)},a.onclose=()=>!o&&!r?.once&&n(`日志连接已关闭`),{close:()=>{o=!0,a.close(1e3)}}}stats(e,t,n){let r={host:e};typeof n==`number`&&n>=2&&(r.interval=Math.round(n));let i=this.ws(`/ws/stats`,r),a=!1;return i.onmessage=e=>{a||t(JSON.parse(e.data))},i.onclose=()=>!a&&t({type:`error`,message:`资源监控已断开`}),{close:()=>{a=!0,i.close(1e3)}}}async artifactImageUrl(e,t,n=``){let r={path:t};n&&(r.v=n);let a=await fetch(this.url(`/api/yolo/runs/${encodeURIComponent(e)}/artifact`,r),{headers:{Authorization:`Bearer ${this.token}`}});if(!a.ok)throw new i(`无法读取产物 (HTTP ${a.status})`,a.status);let o=await a.blob(),s=URL.createObjectURL(o);return{url:s,revoke:()=>URL.revokeObjectURL(s)}}downloadArtifact(e,t){let n=document.createElement(`a`);n.href=this.url(`/api/yolo/runs/${encodeURIComponent(e)}/artifact`,{path:t,download:1},!0),n.rel=`noopener`,n.click()}events(){let e=null,t=!1,n=0,r=()=>{e=this.ws(`/ws/events`,{}),e.onclose=()=>{t||(n=window.setTimeout(r,4e3))}};return r(),{close:()=>{t=!0,clearTimeout(n),e?.close(1e3)}}}},s=[{name:`weng`,hostname:`192.168.1.42`,user:`ShengGu`,port:`22`},{name:`lab-nas`,hostname:`192.168.1.10`,user:`sunday`,port:`22`},{name:`coffee`,hostname:`100.82.14.9`,user:`win`,port:`22`}],c=[{name:`yolo26n.pt`,path:`/data/weights/yolo26n.pt`,size:542e4,mtime:17319e5,family:`yolo26`,tier:`n`,task:`hbb`,custom:!1},{name:`yolo26s.pt`,path:`/data/weights/yolo26s.pt`,size:198e5,mtime:17319e5,family:`yolo26`,tier:`s`,task:`hbb`,custom:!1},{name:`yolo26s-obb.pt`,path:`/data/weights/yolo26s-obb.pt`,size:204e5,mtime:17319e5,family:`yolo26`,tier:`s`,task:`obb`,custom:!1},{name:`yolo26n-seg.pt`,path:`/data/weights/yolo26n-seg.pt`,size:621e4,mtime:17319e5,family:`yolo26`,tier:`n`,task:`seg`,custom:!1},{name:`yolo26n-pose.pt`,path:`/data/weights/yolo26n-pose.pt`,size:618e4,mtime:17319e5,family:`yolo26`,tier:`n`,task:`pose`,custom:!1},{name:`yolo11n.pt`,path:`/data/weights/yolo11n.pt`,size:561e4,mtime:17318e5,family:`yolo11`,tier:`n`,task:`hbb`,custom:!1},{name:`yolo11m-seg.pt`,path:`/data/weights/yolo11m-seg.pt`,size:452e5,mtime:17318e5,family:`yolo11`,tier:`m`,task:`seg`,custom:!1},{name:`yolo11s-obb.pt`,path:`/data/weights/yolo11s-obb.pt`,size:199e5,mtime:17318e5,family:`yolo11`,tier:`s`,task:`obb`,custom:!1},{name:`pcb_v3_best.pt`,path:`/data/weights/pcb_v3_best.pt`,size:201e5,mtime:1732e6,family:null,tier:null,task:null,custom:!0}];function l(e,t=1){let n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[];for(let u=1;u<=e;u++){let d=u/Math.max(e,1),f=Math.sin(u*1.9+t)*.012*(1-d*.5);n.push(u),r.push(Number((1.65*Math.exp(-2.6*d)+.36+f).toFixed(4))),i.push(Number((2.15*Math.exp(-3.1*d)+.28+f*.9).toFixed(4))),a.push(Number((1.05*Math.exp(-2.2*d)+.19+f*.4).toFixed(4))),o.push(Number(Math.min(.985,.34+.61*(1-Math.exp(-4.2*d))+f).toFixed(4))),s.push(Number(Math.min(.89,.16+.62*(1-Math.exp(-3.4*d))+f).toFixed(4))),c.push(Number(Math.min(.98,.42+.52*(1-Math.exp(-3.9*d))+f*1.1).toFixed(4))),l.push(Number(Math.min(.96,.31+.59*(1-Math.exp(-3.7*d))+f*1.2).toFixed(4)))}return{epochs:n,series:{"train/box_loss":r,"train/cls_loss":i,"train/dfl_loss":a,"metrics/mAP50(B)":o,"metrics/mAP50-95(B)":s,"metrics/precision(B)":c,"metrics/recall(B)":l}}}function u(e,t){let n=document.createElement(`canvas`);n.width=640,n.height=420;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,640,420);i.addColorStop(0,`#2a352f`),i.addColorStop(1,`#18211d`),r.fillStyle=i,r.fillRect(0,0,640,420),r.strokeStyle=`rgba(130, 195, 160, 0.14)`,r.lineWidth=1.5;for(let e=24;e<640;e+=36)r.beginPath(),r.moveTo(e,0),r.lineTo(e,420),r.stroke();for(let e=24;e<420;e+=36)r.beginPath(),r.moveTo(0,e),r.lineTo(640,e),r.stroke();return r.fillStyle=`#333b3f`,r.fillRect(105+e%3*10,92,138,92),r.fillStyle=`#b98f4a`,r.fillRect(345,168+e%2*14,130,62),r.fillStyle=`#5c6670`,r.fillRect(210,265,96,54),r.fillStyle=`rgba(255,255,255,0.45)`,r.font=`13px monospace`,r.fillText(`DEMO SAMPLE · ${t}`,18,28),new Promise(e=>{n.toBlob(t=>{let n=URL.createObjectURL(t);e({url:n,revoke:()=>URL.revokeObjectURL(n)})},`image/png`)})}var d=class{live=!1;label=`Demo 模式`;cfg={profiles:[{id:`demo-weng-wsl`,name:`weng · WSL Ubuntu · yolo`,host:`weng`,runtime:`wsl`,wslDistro:`Ubuntu`,python:`/home/shenggu/miniconda3/envs/yolo/bin/python`,workspace:`/home/shenggu/.yolo-studio`,probe:{pythonVersion:`3.11.17`,executable:`/home/shenggu/miniconda3/envs/yolo/bin/python`,platform:`Linux`,home:`/home/shenggu`,torchVersion:`2.14.1+cu132`,cudaAvailable:!0,cudaVersion:`13.2`,gpus:[{index:0,name:`RTX 4060 Ti`,totalMemMB:8188}],ultralyticsVersion:`8.4.177`,supportsYolo11:!0,supportsYolo26:!0,storage:{workspacePath:`/home/shenggu/.yolo-studio`,mountLabel:`/`,disk:{totalBytes:0xfbb6a6d000,usedBytes:425e8,freeBytes:0xf1d1744700,percent:3.9},hostDrive:{drive:`C:`,basePath:`C:\\Users\\ShengGu\\AppData\\Local\\Packages\\CanonicalGroupLimited.Ubuntu\\LocalState`,totalBytes:864266711040,usedBytes:599871741952,freeBytes:264394969088,percent:69.4,note:`WSL 虚拟盘所在盘`},workspaceUsage:{totalBytes:682e6,datasetsBytes:42e7,weightsBytes:98e6,runsBytes:164e6}},errors:[],probedAt:Date.now()/1e3}},{id:`demo-coffee-win`,name:`coffee · Windows · conda-yolo`,host:`coffee`,runtime:`windows`,python:`C:\\Users\\win\\miniconda3\\envs\\yolo\\python.exe`,workspace:`D:\\yolo-studio`,probe:{pythonVersion:`3.10.14`,executable:`C:\\Users\\win\\miniconda3\\envs\\yolo\\python.exe`,platform:`Windows`,home:`C:\\Users\\win`,torchVersion:`2.5.1+cu124`,cudaAvailable:!0,cudaVersion:`12.4`,gpus:[{index:0,name:`RTX 3080 Ti`,totalMemMB:12288}],ultralyticsVersion:`8.4.46`,supportsYolo11:!0,supportsYolo26:!0,storage:{workspacePath:`D:\\yolo-studio`,mountLabel:`D:`,disk:{totalBytes:0xe8e0db6000,usedBytes:412e9,freeBytes:588204886016,percent:41.2},hostDrive:null,workspaceUsage:{totalBytes:124e7,datasetsBytes:81e7,weightsBytes:12e7,runsBytes:31e7}},errors:[],probedAt:Date.now()/1e3}}],modelHub:{host:`lab-nas`,path:`/data/weights`,weights:c,scannedAt:Date.now()/1e3-3600},dataSources:[{id:`ds-pcb`,name:`PCB 旋转元件 (OBB)`,host:`lab-nas`,path:`/data/labels/pcb_obb`},{id:`ds-fruit`,name:`产线分拣检测 (HBB)`,host:`lab-nas`,path:`/data/labels/line_hbb`}],browser:{datasetHost:`lab-nas`,lastPaths:{"lab-nas":`/data/labels`},bookmarks:[{host:`lab-nas`,path:`/data/labels`,label:`labels`}]},projectRoot:{host:`lab-nas`,path:`/data/SundayLearning`,scannedAt:Math.floor(Date.now()/1e3)-600,elapsedMs:420,totalProjects:3,totalDatasets:5,recommendations:[{path:`/data/SundayLearning/Betelnut/BetelnutUpDown/AI/labels/camera5`,relPath:`Betelnut/BetelnutUpDown/AI/labels/camera5`,projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,folderLabel:`camera5`,layout:`flat`,totalImages:167,labeledImages:162,totalBytes:584e5,latestMtime:Math.floor(Date.now()/1e3)-1800,detectedTask:`hbb`,poseKpts:null,classNames:{0:`up`,1:`down`,2:`clean`},classNamesSource:`../class.txt`,classCount:3},{path:`/data/SundayLearning/TrackCounting/labels/pins`,relPath:`TrackCounting/labels/pins`,projectKey:`TrackCounting`,projectName:`TrackCounting`,folderLabel:`pins`,layout:`flat`,totalImages:384,labeledImages:342,totalBytes:1242e5,latestMtime:Math.floor(Date.now()/1e3)-9600,detectedTask:`obb`,poseKpts:null,classNames:{0:`pins`},classNamesSource:`../pins.txt`,classCount:1},{path:`/data/SundayLearning/Fries/labels/seg`,relPath:`Fries/labels/seg`,projectKey:`Fries`,projectName:`Fries`,folderLabel:`seg`,layout:`flat`,totalImages:818,labeledImages:818,totalBytes:245e6,latestMtime:Math.floor(Date.now()/1e3)-86400,detectedTask:`seg`,poseKpts:null,classNames:{0:`fry`},classNamesSource:`../class.txt`,classCount:1}],projects:[{projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,latestMtime:Math.floor(Date.now()/1e3)-1800,totalImages:972,datasetCount:2,datasets:[{path:`/data/SundayLearning/Betelnut/BetelnutUpDown/AI/labels/camera5`,relPath:`Betelnut/BetelnutUpDown/AI/labels/camera5`,projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,folderLabel:`camera5`,layout:`flat`,totalImages:167,labeledImages:162,totalBytes:584e5,latestMtime:Math.floor(Date.now()/1e3)-1800,detectedTask:`hbb`,poseKpts:null,classNames:{0:`up`,1:`down`,2:`clean`},classNamesSource:`../class.txt`,classCount:3},{path:`/data/SundayLearning/Betelnut/BetelnutUpDown/AI/labels/camera1`,relPath:`Betelnut/BetelnutUpDown/AI/labels/camera1`,projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,folderLabel:`camera1`,layout:`flat`,totalImages:805,labeledImages:798,totalBytes:281e6,latestMtime:Math.floor(Date.now()/1e3)-5400,detectedTask:`hbb`,poseKpts:null,classNames:{0:`up`,1:`down`,2:`clean`},classNamesSource:`../class.txt`,classCount:3}]},{projectKey:`TrackCounting`,projectName:`TrackCounting`,latestMtime:Math.floor(Date.now()/1e3)-9600,totalImages:687,datasetCount:2,datasets:[{path:`/data/SundayLearning/TrackCounting/labels/pins`,relPath:`TrackCounting/labels/pins`,projectKey:`TrackCounting`,projectName:`TrackCounting`,folderLabel:`pins`,layout:`flat`,totalImages:384,labeledImages:342,totalBytes:1242e5,latestMtime:Math.floor(Date.now()/1e3)-9600,detectedTask:`obb`,poseKpts:null,classNames:{0:`pins`},classNamesSource:`../pins.txt`,classCount:1},{path:`/data/SundayLearning/TrackCounting/labels/ram`,relPath:`TrackCounting/labels/ram`,projectKey:`TrackCounting`,projectName:`TrackCounting`,folderLabel:`ram`,layout:`flat`,totalImages:303,labeledImages:303,totalBytes:986e5,latestMtime:Math.floor(Date.now()/1e3)-21e3,detectedTask:`hbb`,poseKpts:null,classNames:{0:`ram`},classNamesSource:`../ram.txt`,classCount:1}]},{projectKey:`Fries`,projectName:`Fries`,latestMtime:Math.floor(Date.now()/1e3)-86400,totalImages:818,datasetCount:1,datasets:[{path:`/data/SundayLearning/Fries/labels/seg`,relPath:`Fries/labels/seg`,projectKey:`Fries`,projectName:`Fries`,folderLabel:`seg`,layout:`flat`,totalImages:818,labeledImages:818,totalBytes:245e6,latestMtime:Math.floor(Date.now()/1e3)-86400,detectedTask:`seg`,poseKpts:null,classNames:{0:`fry`},classNamesSource:`../class.txt`,classCount:1}]}]}};runs=[{runId:`20261124-174012_pcb-yolo26s-obb`,name:`PCB 元件旋转检测 · YOLO26s`,seriesId:`series-pcb-obb`,seriesName:`PCB 元件旋转检测 · YOLO26s`,version:2,parentRunId:`20261123-102000_pcb-yolo26s-obb-v1`,versionNote:`补标 32 张反光样本，epochs 80→100`,datasetStats:{mode:`remote_cache`,copied:64,skipped:896,totalFiles:960,reusedCache:!0},profileId:`demo-weng-wsl`,profileName:`weng · WSL Ubuntu · yolo`,host:`weng`,runtime:`wsl`,wslDistro:`Ubuntu`,python:`/home/shenggu/miniconda3/envs/yolo/bin/python`,runDir:`/home/shenggu/.yolo-studio/runs/20261124-174012_pcb-yolo26s-obb`,family:`yolo26`,task:`obb`,model:`yolo26s-obb.pt`,datasetHost:`lab-nas`,datasetPath:`/data/labels/pcb_obb`,createdAt:Date.now()/1e3-1100,startedAt:Date.now()/1e3-1080,status:`running`,pid:4821,winPid:11204,epoch:64,totalEpochs:100,bestMap50:.9462,bestMap5095:.7428,etaSec:420},{runId:`20261123-102000_pcb-yolo26s-obb-v1`,name:`PCB 元件旋转检测 · YOLO26s`,seriesId:`series-pcb-obb`,seriesName:`PCB 元件旋转检测 · YOLO26s`,version:1,parentRunId:null,versionNote:`初版基线训练`,datasetStats:{mode:`remote_cache`,copied:896,skipped:0,totalFiles:896,reusedCache:!1},profileId:`demo-weng-wsl`,profileName:`weng · WSL Ubuntu · yolo`,host:`weng`,runtime:`wsl`,wslDistro:`Ubuntu`,python:`/home/shenggu/miniconda3/envs/yolo/bin/python`,runDir:`/home/shenggu/.yolo-studio/runs/20261123-102000_pcb-yolo26s-obb-v1`,family:`yolo26`,task:`obb`,model:`yolo26s-obb.pt`,datasetHost:`lab-nas`,datasetPath:`/data/labels/pcb_obb`,createdAt:Date.now()/1e3-95e3,startedAt:Date.now()/1e3-94980,endedAt:Date.now()/1e3-92100,status:`done`,epoch:80,totalEpochs:80,bestMap50:.9184,bestMap5095:.7015,etaSec:0},{runId:`20261123-221504_belt-yolo11m-seg`,name:`传送带缺陷分割 · YOLO11m`,seriesId:`20261123-221504_belt-yolo11m-seg`,seriesName:`传送带缺陷分割 · YOLO11m`,version:1,profileId:`demo-coffee-win`,profileName:`coffee · Windows · conda-yolo`,host:`coffee`,runtime:`windows`,python:`C:\\Users\\win\\miniconda3\\envs\\yolo\\python.exe`,runDir:`C:\\Users\\win\\.yolo-studio\\runs\\20261123-221504_belt-yolo11m-seg`,family:`yolo11`,task:`seg`,model:`yolo11m-seg.pt`,datasetHost:`lab-nas`,datasetPath:`/data/labels/belt_seg`,createdAt:Date.now()/1e3-72e3,startedAt:Date.now()/1e3-72e3,endedAt:Date.now()/1e3-69500,status:`done`,epoch:120,totalEpochs:120,bestMap50:.9614,bestMap5095:.7812,etaSec:0}];async ping(){return{ok:!0,name:`Demo Mode`,version:`0.8.0`,features:[`remote`,`yolo`]}}async hosts(){return s}async connect(e){let t=e===`weng`||e===`coffee`;return{home:t?`/C:/Users/ShengGu`:`/data`,windows:t}}async listDir(e,t){return t===`/data`||t===`/`?[{name:`labels`,type:`dir`,size:0,mtime:1732e6,mode:16877},{name:`weights`,type:`dir`,size:0,mtime:1732e6,mode:16877}]:t.endsWith(`/labels`)?[{name:`pcb_obb`,type:`dir`,size:0,mtime:1732e6,mode:16877},{name:`line_hbb`,type:`dir`,size:0,mtime:1732e6,mode:16877}]:[{name:`pcb_0001.jpg`,type:`file`,size:32e4,mtime:1732e6,mode:33188},{name:`pcb_0001.txt`,type:`file`,size:420,mtime:1732e6,mode:33188},{name:`classes.txt`,type:`file`,size:32,mtime:1732e6,mode:33188}]}async readText(e,t){return t.includes(`line_hbb`)?`0 0.275 0.33 0.21 0.22
1 0.64 0.47 0.20 0.15
2 0.40 0.69 0.15 0.13
`:`0 0.17 0.22 0.38 0.20 0.39 0.43 0.18 0.45
1 0.54 0.39 0.74 0.42 0.73 0.57 0.53 0.54
2 0.33 0.63 0.48 0.62 0.48 0.76 0.33 0.77
`}async rawImageUrl(e,t){return u(Number(t.match(/(\d+)/)?.[1]??1),t.split(`/`).pop()||`sample.jpg`)}async getConfig(){return structuredClone(this.cfg)}async saveConfig(e){this.cfg=structuredClone(e)}async discover(e,t){return t===`wsl`?{host:e,windowsHost:!0,runtime:t,distros:[`Ubuntu`],pythons:[`/home/shenggu/miniconda3/envs/yolo/bin/python`,`/home/shenggu/miniconda3/bin/python`,`/usr/bin/python3`],home:`/home/shenggu`,defaultWorkspace:`/home/shenggu/.yolo-studio`}:{host:e,windowsHost:t===`windows`,runtime:t,distros:t===`windows`?[`Ubuntu`]:[],pythons:t===`windows`?[`C:\\Users\\ShengGu\\anaconda3\\envs\\yolo\\python.exe`,`C:\\Users\\ShengGu\\anaconda3\\python.exe`]:[`/home/sunday/miniconda3/envs/yolo26/bin/python`,`/usr/bin/python3`],home:t===`windows`?`C:\\Users\\ShengGu`:`/home/sunday`,defaultWorkspace:t===`windows`?`D:\\remote`:`/home/sunday/.yolo-studio`}}async probe(e,t,n,r=``,i=``,a=``){let o=a||(t===`windows`?`D:\\remote`:`/home/shenggu/.yolo-studio`);return{pythonVersion:`3.11.17`,executable:n,platform:t===`windows`?`Windows`:`Linux`,home:t===`windows`?`C:\\Users\\ShengGu`:`/home/shenggu`,torchVersion:`2.14.1+cu132`,cudaAvailable:!0,cudaVersion:`13.2`,gpus:[{index:0,name:`RTX 4060 Ti`,totalMemMB:8188}],ultralyticsVersion:`8.4.177`,supportsYolo11:!0,supportsYolo26:!0,storage:{workspacePath:o,mountLabel:t===`windows`?o.slice(0,2).toUpperCase():`/`,disk:{totalBytes:864266711040,usedBytes:599871741952,freeBytes:264394969088,percent:69.4},hostDrive:t===`wsl`?{drive:`C:`,basePath:`C:\\Users\\ShengGu\\AppData\\Local\\Packages\\CanonicalGroupLimited.Ubuntu\\LocalState`,totalBytes:864266711040,usedBytes:599871741952,freeBytes:264394969088,percent:69.4,note:`WSL 虚拟盘所在盘`}:null,workspaceUsage:{totalBytes:682e6,datasetsBytes:42e7,weightsBytes:98e6,runsBytes:164e6}},errors:[],probedAt:Date.now()/1e3}}async scanDataset(e,t){let n=t.includes(`hbb`),r=Array.from({length:12},(e,n)=>{let r=String(n+1).padStart(4,`0`);return{name:`sample_${r}.jpg`,imagePath:`${t.replace(/\/$/,``)}/sample_${r}.jpg`,labelPath:`${t.replace(/\/$/,``)}/sample_${r}.txt`,size:29e4+n*14e3,objects:3,classes:[0,1,2]}});return{host:e,path:t,windows:!1,layout:`flat`,totalImages:486,labeledImages:480,backgroundImages:6,emptyLabelFiles:2,orphanLabels:0,totalBytes:1624e5,detectedTask:n?`hbb`:`obb`,colHist:n?{5:1642}:{9:1824},poseKpts:null,classCounts:{0:740,1:612,2:472},classNames:n?{0:`chip`,1:`pad`,2:`defect`}:{0:`ic_chip`,1:`capacitor`,2:`resistor`},classNamesSource:`classes.txt`,warnings:[`有 6 张无标注图片（将作为负样本/背景图参与训练）`],samples:r}}async listDatasetImages(e,t,n){let r=await this.scanDataset(e,t),i=[`easy`,`medium`,`hard`],a=r.samples.map((e,t)=>{let n=e.objects===0?`easy`:i[t%3],r=e.objects===0?0:n===`easy`?18+t%12:n===`medium`?48+t%15:78+t%20,a=n===`hard`?.46:n===`medium`?.18:0;return{rel:e.name,name:e.name,imagePath:e.imagePath,labelPath:e.labelPath,origSplit:null,size:e.size,mtime:Math.floor(Date.now()/1e3)-t*60,objects:e.objects,classes:e.classes,difficulty:n,difficultyScore:r,difficultyReason:e.objects===0?`无目标背景图`:`${e.objects}目标 · ${a>0?`重叠${Math.round(a*100)}%`:`无重叠`}`,overlapRatio:a,maxIou:a,overlapPairs:Math.round(a*e.objects),smallRatio:n===`hard`?.35:.05}}),o={easy:a.filter(e=>e.difficulty===`easy`).length,medium:a.filter(e=>e.difficulty===`medium`).length,hard:a.filter(e=>e.difficulty===`hard`).length,bg:a.filter(e=>e.objects===0).length};return{host:e,path:t,windows:!1,layout:r.layout,totalImages:a.length,classNames:r.classNames,classCounts:r.classCounts,difficultySummary:o,items:a}}async listDatasetSplits(e=``,t=``){let n=this.cfg.datasetSplits||[];return e&&t?n.filter(n=>n.datasetHost===e&&n.datasetPath===t):structuredClone(n)}async saveDatasetSplit(e){let t=Date.now()/1e3,n=this.cfg.datasetSplits=this.cfg.datasetSplits||[],r=e.id?n.find(t=>t.id===e.id):void 0;if(r)return Object.assign(r,e,{valCount:e.valRels.length,updatedAt:t}),structuredClone(r);let i={id:`split-${Date.now()}-${Math.random().toString(16).slice(2,8)}`,name:e.name,note:e.note||``,datasetHost:e.datasetHost,datasetPath:e.datasetPath,valRels:[...e.valRels],valCount:e.valRels.length,totalImages:e.totalImages||e.valRels.length,createdAt:t,updatedAt:t};return n.unshift(i),structuredClone(i)}async deleteDatasetSplit(e){this.cfg.datasetSplits=(this.cfg.datasetSplits||[]).filter(t=>t.id!==e)}async discoverWorkspace(e,t,n=!0){let r=this.cfg.projectRoot,i=Math.floor(Date.now()/1e3),a={host:e,rootPath:t||r.path,scannedAt:i,scannedDirs:128,elapsedMs:380,truncated:!1,totalProjects:r.projects.length,totalDatasets:r.projects.reduce((e,t)=>e+t.datasetCount,0),recommendations:structuredClone(r.recommendations),projects:structuredClone(r.projects)};return n&&(this.cfg.projectRoot={host:a.host,path:a.rootPath,scannedAt:a.scannedAt,elapsedMs:a.elapsedMs,totalProjects:a.totalProjects,totalDatasets:a.totalDatasets,projects:structuredClone(a.projects),recommendations:structuredClone(a.recommendations)}),a}async scanWeights(){return c}deviceKey(e){return`${e.host}::${e.runtime}::${e.wslDistro||``}`}recalcDemoQueue(){let e=new Map;for(let t of this.runs)if(t.queuePosition=null,t.status===`queued`){let n=this.deviceKey(t),r=e.get(n)??[];r.push(t),e.set(n,r)}for(let t of e.values())t.sort((e,t)=>(e.queueOrder??e.createdAt)-(t.queueOrder??t.createdAt)),t.forEach((e,t)=>{e.queuePosition=t+1})}promoteDemoQueue(e){if(!this.runs.some(t=>this.deviceKey(t)===e&&(t.status===`running`||t.status===`starting`||t.status===`exporting`))){let t=this.runs.filter(t=>this.deviceKey(t)===e&&t.status===`queued`).sort((e,t)=>(e.queueOrder??e.createdAt)-(t.queueOrder??t.createdAt))[0];t&&(t.status=`running`,t.startedAt=Date.now()/1e3,t.pid=9e3+Math.floor(Math.random()*900),t.epoch=Math.max(1,t.epoch),t.etaSec=t.totalEpochs*8)}this.recalcDemoQueue()}async listRuns(){return this.recalcDemoQueue(),structuredClone(this.runs)}async startRun(e,t){let n=this.cfg.profiles.find(t=>t.id===e.profileId)??this.cfg.profiles[0],r=this.deviceKey(n),i=this.runs.some(e=>this.deviceKey(e)===r&&(e.status===`running`||e.status===`starting`||e.status===`exporting`||e.status===`queued`)),a=(e.queueMode??`queue`)!==`parallel`&&i,o=[{stage:`checking`,message:`正在连接训练节点（Demo 演示）…`},{stage:`syncing_weights`,message:`命中模型库权重 ${e.weight.name}，流式同步中…`,bytesDone:12e6,bytesTotal:2e7},{stage:`syncing_dataset`,message:`增量同步数据集（Demo：跳过 460 个缓存，更新 26 个文件）…`,done:26,total:26,bytesDone:92e5,bytesTotal:92e5},{stage:`writing_job`,message:`正在写入 job.json & runner.py…`},{stage:`launching`,message:a?`已写入远程训练队列，前序任务结束后将自动接力开训…`:`以脱离模式启动远程训练进程…`}];for(let e of o)t(e),await new Promise(e=>setTimeout(e,240));let s=Date.now()/1e3,c=`demo-${Date.now()}`,l=e.seriesId||c,u=e.seriesName||e.name||`${e.modelLabel} · ${e.task.toUpperCase()}`,d=this.runs.filter(e=>(e.seriesId||e.runId)===l).map(e=>e.version??1),f=e.seriesId?Math.max(1,...d)+1:1,p={runId:c,name:e.name||u,seriesId:l,seriesName:u,version:f,parentRunId:e.parentRunId??null,versionNote:e.versionNote||``,datasetStats:{mode:`remote_cache`,copied:26,skipped:460,totalFiles:486,reusedCache:!0},profileId:n.id,profileName:n.name,host:n.host,runtime:n.runtime,wslDistro:n.wslDistro,python:n.python,runDir:`${n.workspace}/runs/${c}`,family:e.family,task:e.task,model:e.weight.name,datasetHost:e.datasetHost,datasetPath:e.datasetPath,createdAt:s,startedAt:a?null:s,status:a?`queued`:`running`,queueOrder:s,queuePosition:null,pid:a?null:9012,epoch:+!a,totalEpochs:Number(e.params.epochs??100),bestMap50:a?null:.412,bestMap5095:a?null:.204,etaSec:a?null:600};return this.runs.unshift(p),this.recalcDemoQueue(),t({stage:`started`,message:a?`已加入 Demo 训练队列（第 ${p.queuePosition??1} 位）！前序任务完成后会自动接力训练。`:`Demo 训练已启动！`,run:structuredClone(p)}),structuredClone(p)}async getRun(e,t){this.recalcDemoQueue();let n=this.runs.find(t=>t.runId===e)??this.runs[0];n.status===`running`&&n.epoch<n.totalEpochs&&(n.epoch=Math.min(n.totalEpochs,n.epoch+1),n.etaSec=Math.max(0,(n.totalEpochs-n.epoch)*11),n.epoch>=n.totalEpochs&&(n.status=`done`,n.endedAt=Date.now()/1e3,this.promoteDemoQueue(this.deviceKey(n))));let r=n.status===`queued`,i=r?``:`demo:${n.runId}:${n.epoch}`,a=!!(t?.csvSig&&i&&t.csvSig===i),o=t?.csv!==!1,s=t?.artifacts!==!1,c=t?.yaml??s,u=!o||r||a?null:l(Math.max(n.epoch,8),n.runId.length);if(u)for(let e of u.series[`metrics/mAP50-95(B)`])e!=null&&(n.bestMap5095==null||e>n.bestMap5095)&&(n.bestMap5095=e);return{summary:structuredClone(n),job:t?.job===!1?{}:{runId:n.runId,model:n.model,family:n.family,task:n.task,datasetHost:n.datasetHost,datasetPath:n.datasetPath,params:{epochs:n.totalEpochs,imgsz:640,batch:-1,optimizer:`MuSGD`,lr0:.01,device:`0`}},state:{status:n.status,pid:n.pid,epoch:n.epoch,totalEpochs:n.totalEpochs,queueOrder:n.queueOrder},alive:n.status===`running`,curves:u,curvesUnchanged:a,csvSig:i,artifacts:s?r?{images:[],weights:[],hasDataYaml:!1}:{images:[{name:`val_batch0_pred.jpg`,rel:`output/val_batch0_pred.jpg`,size:284e3,mtime:1732e6},{name:`train_batch0.jpg`,rel:`output/train_batch0.jpg`,size:312e3,mtime:1732e6},{name:`confusion_matrix.png`,rel:`output/confusion_matrix.png`,size:142e3,mtime:1732e6},{name:`results.png`,rel:`output/results.png`,size:215e3,mtime:1732e6}],weights:[{name:`best.pt`,rel:`output/weights/best.pt`,size:2042e4,mtime:1732e6},{name:`last.pt`,rel:`output/weights/last.pt`,size:2042e4,mtime:1732e6}],hasDataYaml:!0}:null,dataYaml:!c||r?``:`path: ${n.runDir}\ntrain: ${n.runDir}/train.txt\nval: ${n.runDir}/val.txt\nnames:\n  0: "ic_chip"\n  1: "capacitor"\n  2: "resistor"\n`,logSize:r?0:18420}}async stopRun(e){let t=this.runs.find(t=>t.runId===e);if(t){let e=t.status===`queued`;t.status=`stopped`,t.endedAt=Date.now()/1e3,e&&(t.error=`已取消排队`),this.promoteDemoQueue(this.deviceKey(t))}}async prioritizeRun(e){let t=this.runs.find(t=>t.runId===e);if(!t||t.status!==`queued`)return{ok:!1,queuePosition:null};let n=this.deviceKey(t);return t.queueOrder=Math.min(Date.now()/1e3,...this.runs.filter(e=>this.deviceKey(e)===n&&e.status===`queued`).map(e=>e.queueOrder??e.createdAt))-10,this.recalcDemoQueue(),{ok:!0,queuePosition:t.queuePosition}}async resumeRun(e){let t=this.runs.find(t=>t.runId===e);if(t){let e=this.deviceKey(t);t.status=this.runs.some(n=>n.runId!==t.runId&&this.deviceKey(n)===e&&(n.status===`running`||n.status===`starting`||n.status===`exporting`))?`queued`:`running`,t.queueOrder=Date.now()/1e3,t.error=null,this.recalcDemoQueue()}return this.getRun(e)}async renameRun(e,t){let n=this.runs.find(t=>t.runId===e);if(!n)throw new i(`未找到该任务`,404);return n.name=t.trim(),{ok:!0,run:structuredClone(n),remoteSynced:!0}}async colabStatus(){return{installed:!0,authenticated:!0,version:`demo`,balance:200,usageRate:0,activeAssignments:0,sessions:[],eligibleGpus:[`T4`,`L4`,`A100`],ineligibleGpus:[`H100`],tiers:[{gpu:`T4`,label:`T4 · 省额度`,vram:`16 GB`,cuPerHr:`~1.2 CU/h`,desc:`轻量省额度，适合小样本快速验证`},{gpu:`L4`,label:`L4 · 性价比`,vram:`24 GB`,cuPerHr:`~2.4 CU/h`,desc:`24G 显存 Ada 架构，比 T4 快 2~3× 且很省额度`},{gpu:`A100`,label:`A100 · 主力超速`,vram:`40/80 GB`,cuPerHr:`~5.4 CU/h`,desc:`主力旗舰加速，训练速度大幅飞跃`},{gpu:`H100`,label:`H100 · 极限超速`,vram:`80 GB`,cuPerHr:`~10+ CU/h`,desc:`顶级算力怪兽，大尺寸大模型极速拉满（需对应算力权限）`}],error:null}}async colabStopAll(){return{ok:!0,stopped:[],status:await this.colabStatus()}}async retryColabFinalize(e){return this.getRun(e)}async driveStatus(){return{installed:!0,configured:!0,remote:`gdrive`,rootFolder:`yolo`,totalBytes:5*1024**4,usedBytes:680*1024**2,freeBytes:5*1024**4-680*1024**2,yoloBytes:680*1024**2,datasets:[],runs:[],weights:[],error:null}}async driveDeleteItem(e){return{ok:!0,deleted:`yolo/${e}`}}demoEvals=[];async listEvalHistory(e=``){return structuredClone(e?this.demoEvals.filter(t=>t.seriesId===e):this.demoEvals)}async deleteEval(e){this.demoEvals=this.demoEvals.filter(t=>t.evalId!==e)}async runEval(e,t){t({stage:`preparing_val`,message:`正在锁定统一验证集（Demo）…`}),await new Promise(e=>setTimeout(e,260));let n=Math.round((e.trainRatio??.8)*100),r=e.seed??42,i=this.cfg.profiles.find(t=>t.id===e.evalProfileId),a=e.valMode===`difficulty_all_tiers`?[{tier:`easy`,mode:`difficulty_easy`,label:`🟢 简单档 · 验证切片`,fp:`d3m0ea51`,count:35,drop:0},{tier:`medium`,mode:`difficulty_medium`,label:`🟡 中等档 · 验证切片`,fp:`d3m0ed22`,count:35,drop:.025},{tier:`hard`,mode:`difficulty_hard`,label:`🔴 困难档 · 验证切片`,fp:`d3m0ha7d`,count:34,drop:.068}]:e.valMode===`difficulty_easy`||e.valMode===`difficulty_medium`||e.valMode===`difficulty_hard`?[{tier:e.valMode.slice(11),mode:e.valMode,label:e.valMode===`difficulty_easy`?`🟢 简单档`:e.valMode===`difficulty_medium`?`🟡 中等档`:`🔴 困难档`,fp:`d3m0${e.valMode.slice(-4)}`,count:35,drop:e.valMode===`difficulty_hard`?.068:e.valMode===`difficulty_medium`?.025:0}]:[{tier:e.valMode===`difficulty_balanced`?`balanced`:null,mode:e.valMode,label:e.valMode===`difficulty_balanced`?`难易三档均衡 ${n}/${100-n} (seed=${r})`:`v2 验证集`,fp:e.valMode===`difficulty_balanced`?`demo-${n}-${r}`:`d3m0f19a`,count:104,drop:.015}];t({stage:`val_ready`,message:`基准验证集已锁定：${a.map(e=>`${e.label} ${e.count}张`).join(` / `)}`,valFingerprint:a[0].fp,valCount:a.reduce((e,t)=>e+t.count,0),valLabel:a[0].label});let o=e.valMode===`difficulty_all_tiers`?`demo-suite-${Date.now()}`:null,s=[],c=e.targetRunIds.length*a.length,l=0;for(let n=0;n<e.targetRunIds.length;n++){let r=e.targetRunIds[n],u=this.runs.find(e=>e.runId===r)??this.runs[0],d=u.family===`yolo26`;for(let n of a){t({stage:`evaluating`,message:`正在评测 v${u.version??1} (${u.model}) · ${n.label}…`,done:l,total:c}),await new Promise(e=>setTimeout(e,220));let r=n.drop,a=d&&e.testBothHeads!==!1?[{headMode:`one2one`,mAP50:Math.max(.5,.992-r),mAP5095:Math.max(.4,.935-r*1.35),precision:Math.max(.5,.972-r*.9),recall:Math.max(.5,.978-r*1.05),f1:Math.max(.5,.975-r),speed:{preprocessMs:.4,inferenceMs:8.2,postprocessMs:.21,totalMs:8.81,fps:113.5},perClass:[{id:0,name:`target`,ap50:.992-r,ap5095:.935-r*1.35,p:.972-r,r:.978-r}],elapsedSec:1.8},{headMode:`one2many`,mAP50:Math.max(.5,.991-r*1.1),mAP5095:Math.max(.4,.932-r*1.45),precision:Math.max(.5,.983-r),recall:Math.max(.5,.964-r*1.1),f1:Math.max(.5,.973-r*1.05),speed:{preprocessMs:.4,inferenceMs:8.1,postprocessMs:.65,totalMs:9.15,fps:109.3},perClass:[{id:0,name:`target`,ap50:.991-r,ap5095:.932-r*1.45,p:.983-r,r:.964-r}],elapsedSec:1.9}]:[{headMode:`default`,mAP50:Math.max(.5,.981-r*1.25),mAP5095:Math.max(.4,.905-r*1.5),precision:Math.max(.5,.962-r*1.1),recall:Math.max(.5,.954-r*1.2),f1:Math.max(.5,.958-r*1.15),speed:{preprocessMs:.4,inferenceMs:9.4,postprocessMs:.72,totalMs:10.52,fps:95.1},perClass:[{id:0,name:`target`,ap50:.981-r*1.25,ap5095:.905-r*1.5,p:.962-r,r:.954-r}],elapsedSec:2}];l++;let f={evalId:`demo-eval-${Date.now()}-${l}`,createdAt:Date.now()/1e3,seriesId:u.seriesId||u.runId,runId:u.runId,runName:u.name,version:u.version??1,family:u.family,task:u.task,model:u.model,weightName:e.weightName||`best.pt`,evalHost:i?.host??u.host,evalProfileId:i?.id??u.profileId,evalProfileName:i?.name??u.profileName,gpuName:`${i?.probe?.gpus?.[0]?.name||`GPU`} (Demo)`,ultralyticsVersion:`8.4.177`,valMode:n.mode,valLabel:n.label,valRefRunId:e.valRefRunId??null,difficultyTier:n.tier,tierScope:e.tierScope??`val`,tierSuiteId:o,valFingerprint:n.fp,valCount:n.count,datasetHost:u.datasetHost,datasetPath:u.datasetPath,imgsz:e.imgsz||640,trainedImgsz:640,conf:e.conf??.001,iou:e.iou??.7,half:!!e.half,params:94e5,weightSizeBytes:204e5,hasDualHead:d,defaultEnd2End:d,heads:a};this.demoEvals.unshift(f),s.push(f),t({stage:`result`,record:f,done:l,total:c})}}return t({stage:`done`,records:s,message:`Demo 基准评测完成`}),s}async deleteRun(e){let t=this.runs.find(t=>t.runId===e);this.runs=this.runs.filter(t=>t.runId!==e),t&&this.promoteDemoQueue(this.deviceKey(t))}followLog(e,t,n,r){let i=this.runs.find(t=>t.runId===e)??this.runs[0];if(i.status===`queued`){let e=`[sunday-yolo] 任务 ${i.runId} 正在队列中等待（第 #${i.queuePosition??1} 位），前序任务完成后将自动接力启动…\n`;return(!r?.offset||r.offset<=0)&&t(e,e.length,{offset:e.length,size:e.length,reset:!1}),{close:()=>{}}}let a=[`[sunday-yolo] Run ${i.runId} started (pid=${i.pid??4821})`,`[sunday-yolo] Model=${i.model} Task=${i.task} Python=${i.python}`,`Ultralytics 8.4.177 🚀 Python-3.11.17 torch-2.14.1+cu132 CUDA:0 (NVIDIA GeForce RTX 4060 Ti, 8188MiB)`,`optimizer: MuSGD(lr=0.01, momentum=0.937) with parameter groups 68 weight, 74 bias`,`      Epoch    GPU_mem   box_loss   cls_loss   dfl_loss  Instances       Size`,`     ${String(Math.max(1,i.epoch-2)).padStart(3)}/${i.totalEpochs}      3.42G     0.5124     0.4218     0.2891         42        640  mAP50=0.931 mAP50-95=0.728`,`     ${String(Math.max(1,i.epoch-1)).padStart(3)}/${i.totalEpochs}      3.44G     0.4980     0.4052     0.2784         39        640  mAP50=0.941 mAP50-95=0.736`,`     ${String(i.epoch).padStart(3)}/${i.totalEpochs}      3.43G     0.4831     0.3914     0.2712         44        640  mAP50=0.946 mAP50-95=0.743`,``].join(`
`),o=typeof r?.offset==`number`&&r.offset>=0?r.offset:0;if(o===0&&(o=a.length,t(a,o,{offset:o,size:o,reset:!1})),r?.once||i.status!==`running`)return{close:()=>{}};let s=i.epoch,c=Math.max(1500,Math.round((r?.interval??3.5)*1e3)),l=window.setInterval(()=>{if(i.status!==`running`)return;s=Math.min(i.totalEpochs,s+1);let e=`     ${String(s).padStart(3)}/${i.totalEpochs}      3.44G     ${(.47-s*5e-4).toFixed(4)}     ${(.38-s*4e-4).toFixed(4)}     0.2680         41        640  mAP50=${Math.min(.97,.946+(s-i.epoch)*.001).toFixed(3)} mAP50-95=0.749\n`;o+=e.length,t(e,o,{offset:o,size:o,reset:!1})},c);return{close:()=>clearInterval(l)}}stats(e,t,n=3){let r=()=>{t({type:`stats`,t:Date.now()/1e3,cpu:28+Math.round(Math.random()*14),cores:16,load:2.1,mem:{used:11.4*1024**3,total:32*1024**3},cpuTemp:56,temps:[],gpus:[{name:`RTX 4060 Ti`,util:92+Math.round(Math.random()*6),memUsed:4620+Math.round(Math.random()*120),memTotal:8188,temp:64+Math.round(Math.random()*3),power:142+Math.round(Math.random()*12)}]})};r();let i=window.setInterval(r,Math.max(2e3,Math.round(n*1e3)));return{close:()=>clearInterval(i)}}async artifactImageUrl(e,t){return u(t.length,t.split(`/`).pop()||`artifact`)}downloadArtifact(){alert(`Demo 模式仅供界面体验，连接本地 Sunday Server 后可直接下载远程权重文件。`)}events(){return{close:()=>{}}}},f=[`#3567cd`,`#087d76`,`#b6571a`,`#7751bb`,`#408336`,`#956510`,`#c2425d`,`#16739d`];function p(e){return f[Math.abs(e)%f.length]}function m(e,t,n,r,i){e.font=`600 12px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;let a=Math.ceil(e.measureText(r).width)+14,o=Math.max(4,Math.min(t,e.canvas.width-a-4)),s=Math.max(4,n-20-4<4?n+4:n-20-4);e.save(),e.fillStyle=i,e.beginPath(),e.roundRect(o,s,a,20,6),e.fill(),e.fillStyle=`#fff`,e.textBaseline=`middle`,e.fillText(r,o+7,s+10+.5),e.restore()}function h(e,t,n,r,i,a){let o=Math.min(1,920/t.naturalWidth,560/t.naturalHeight),s=Math.max(1,Math.round(t.naturalWidth*o)),c=Math.max(1,Math.round(t.naturalHeight*o));e.width=s,e.height=c;let l=e.getContext(`2d`);l.clearRect(0,0,s,c),l.drawImage(t,0,0,s,c);let u=n.split(/\r?\n/).map(e=>e.trim()).filter(Boolean),d=0;for(let e of u){let t=e.split(/\s+/);if(t.length<5)continue;let n=Math.round(Number(t[0])),o=t.slice(1).map(Number);if(Number.isNaN(n)||o.some(Number.isNaN))continue;let u=p(n),f=i[String(n)]??`cls_${n}`;d++;let h=r===`obb`&&o.length===8?`obb`:r===`seg`&&o.length>=6&&o.length%2==0?`seg`:r===`pose`&&o.length>4?`pose`:o.length===4?`hbb`:o.length===8?`obb`:o.length>=6&&o.length%2==0?`seg`:`pose`;if(l.save(),l.strokeStyle=u,l.lineWidth=2.2,l.lineJoin=`round`,h===`hbb`){let[e,t,n,r]=o,i=(e-n/2)*s,a=(t-r/2)*c,d=n*s,p=r*c;l.fillStyle=`${u}22`,l.beginPath(),l.roundRect(i,a,d,p,6),l.fill(),l.stroke(),m(l,i,a,f,u)}else if(h===`obb`&&o.length>=8){let e=[[o[0]*s,o[1]*c],[o[2]*s,o[3]*c],[o[4]*s,o[5]*c],[o[6]*s,o[7]*c]];l.fillStyle=`${u}26`,l.beginPath(),l.moveTo(e[0][0],e[0][1]);for(let t=1;t<4;t++)l.lineTo(e[t][0],e[t][1]);l.closePath(),l.fill(),l.stroke(),l.fillStyle=`#fff`,l.beginPath(),l.arc((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2,3.8,0,Math.PI*2),l.fill(),l.stroke();let t=e.reduce((e,t)=>t[1]<e[1]?t:e);m(l,t[0],t[1],f,u)}else if(h===`seg`&&o.length>=6){l.fillStyle=`${u}38`,l.beginPath();let e=1/0,t=0;for(let n=0;n+1<o.length;n+=2){let r=o[n]*s,i=o[n+1]*c;n===0?l.moveTo(r,i):l.lineTo(r,i),i<e&&(e=i,t=r)}l.closePath(),l.fill(),l.stroke(),m(l,t,e,f,u)}else if(h===`pose`&&o.length>4){let[e,t,n,r]=o,i=(e-n/2)*s,d=(t-r/2)*c;l.fillStyle=`${u}16`,l.setLineDash([5,4]),l.beginPath(),l.roundRect(i,d,n*s,r*c,6),l.fill(),l.stroke(),l.setLineDash([]);let h=o.slice(4),g=a?.[1]??(h.length%3==0?3:2);for(let e=0;e+g-1<h.length;e+=g){let t=h[e]*s,n=h[e+1]*c,r=g===3?h[e+2]:2;if(r<=0&&t===0&&n===0)continue;let i=p(Math.floor(e/g)+1);l.beginPath(),l.arc(t,n,4.2,0,Math.PI*2),l.fillStyle=r>=2?i:`#fff`,l.fill(),l.lineWidth=2,l.strokeStyle=r>=2?`#fff`:i,l.stroke()}m(l,i,d,f,u)}l.restore()}return d}function g(e){let t=Object.keys(e.series),n=[[/^train\/box_loss$/,`Box`,`var(--accent)`,!0,!1],[/^train\/cls_loss$/,`Cls`,`var(--ys-ok)`,!1,!1],[/^train\/dfl_loss$/,`DFL`,`var(--ys-warn)`,!1,!1],[/^val\/box_loss$/,`Val Box`,`var(--fg-subtle)`,!1,!0],[/^train\/seg_loss$/,`Seg`,`var(--ys-violet)`,!1,!1],[/^train\/pose_loss$/,`Pose`,`var(--ys-err)`,!1,!1],[/^train\/kobj_loss$/,`Kpt`,`var(--fg-subtle)`,!1,!1]],r=[];for(let[e,i,a,o,s]of n){let n=t.find(t=>e.test(t));n&&r.push({key:n,label:i,color:a,primary:o,dashed:s})}return r}function _(e){let t=Object.keys(e.series),n=[[/^metrics\/mAP50\(B\)$/,`mAP50`,`var(--accent)`,!0],[/^metrics\/mAP50-95\(B\)$/,`mAP50-95`,`var(--ys-ok)`,!1],[/^metrics\/mAP50\(M\)$/,`mAP50(M)`,`var(--ys-err)`,!1],[/^metrics\/mAP50\(P\)$/,`mAP50(P)`,`var(--fg-subtle)`,!1],[/^metrics\/precision\(B\)$/,`Precision`,`var(--ys-violet)`,!1],[/^metrics\/recall\(B\)$/,`Recall`,`var(--ys-warn)`,!1]],r=[];for(let[e,i,a,o]of n){let n=t.find(t=>e.test(t));n&&r.push({key:n,label:i,color:a,primary:o})}return r}function v(e){if(!e)return null;for(let t=e.length-1;t>=0;t--){let n=e[t];if(typeof n==`number`&&Number.isFinite(n))return n}return null}function y(e,t,n,r,i){if(e.innerHTML=``,!n||!n.epochs.length||!r.length){e.innerHTML=`<div class="chart-empty">等待首个 Epoch 数据写入 results.csv…</div>`;return}let a=n.epochs,o=a.length,s=[];for(let e of r)for(let t of n.series[e.key]??[])typeof t==`number`&&Number.isFinite(t)&&s.push(t);if(!s.length){e.innerHTML=`<div class="chart-empty">暂无有效数值</div>`;return}let c=[...s].sort((e,t)=>e-t),l=c[0],u=c[c.length-1],d=!1,f=u;if(i===`loss`&&o>=8){let e=c[Math.min(c.length-1,Math.floor(c.length*.92))];e>0&&u>e*2.2&&(f=e*1.35,d=!0)}let p=i===`percent`?Math.max(0,Math.floor(l*10)/10-.05):Math.max(0,l*.88),m=i===`percent`?Math.min(1.02,Math.max(u*1.04,p+.1)):Math.max(f*1.08,p+.05),h=e=>54+(o===1?230:e/(o-1)*460),g=e=>208-(Math.max(p,Math.min(m,e))-p)/Math.max(m-p,1e-6)*194,_=e=>i===`percent`?`${(e*100).toFixed(1)}%`:e.toFixed(3),y=document.createElement(`div`);y.className=`chart-head`,y.innerHTML=`
		<div class="chart-title-wrap">
			<span class="chart-title">${t}</span>
			${d?`<span class="chart-clip-tag" title="已自动忽略早期尖峰以清晰展示主收敛区间">已聚焦收敛区间</span>`:``}
		</div>
		<div class="chart-legend">
			${r.map(e=>{let t=v(n.series[e.key]);return`<span class="leg-item"><i style="background:${e.color}"></i>${e.label}${t==null?``:` <b>${_(t)}</b>`}</span>`}).join(``)}
		</div>
	`,e.appendChild(y);let b=document.createElement(`div`);b.className=`chart-svg-wrap`;let x=``;for(let e=0;e<=4;e++){let t=p+(m-p)*e/4,n=g(t),r=i===`percent`?`${Math.round(t*100)}%`:t.toFixed(t<1?2:1);x+=`<line x1="54" y1="${n.toFixed(1)}" x2="514" y2="${n.toFixed(1)}" class="c-grid" />`,x+=`<text x="46" y="${(n+3.5).toFixed(1)}" text-anchor="end" class="c-axis">${r}</text>`}let ee=o<=5?a.map((e,t)=>[t,e]):[0,Math.floor((o-1)/2),o-1].map(e=>[e,a[e]]);for(let[e,t]of ee)x+=`<text x="${h(e).toFixed(1)}" y="229" text-anchor="middle" class="c-axis">E${t}</text>`;let S=`cg-${Math.random().toString(36).slice(2,8)}`,C=``,te=``;for(let e of r){let t=n.series[e.key]??[],r=[];for(let e=0;e<Math.min(o,t.length);e++){let n=t[e];typeof n==`number`&&Number.isFinite(n)&&r.push([h(e),g(n)])}if(!r.length)continue;let i=r.map(([e,t],n)=>`${n===0?`M`:`L`}${e.toFixed(1)},${t.toFixed(1)}`).join(` `);e.primary&&r.length>1&&(te=`<defs><linearGradient id="${S}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${e.color}" stop-opacity="0.12"/><stop offset="100%" stop-color="${e.color}" stop-opacity="0.01"/></linearGradient></defs><path d="${i} L${r[r.length-1][0].toFixed(1)},${208 .toFixed(1)} L${r[0][0].toFixed(1)},${208 .toFixed(1)} Z" fill="url(#${S})" />`);let a=e.dashed?` stroke-dasharray="4 3"`:``;C+=`<path d="${i}" fill="none" stroke="${e.color}" stroke-width="${e.primary?2.5:1.75}"${a} stroke-linecap="round" stroke-linejoin="round" opacity="${e.primary?1:e.dashed?.72:.88}" />`;let s=r[r.length-1];C+=`<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="${e.primary?3.8:2.5}" fill="${e.color}" />`}b.innerHTML=`
		<svg viewBox="0 0 540 236" class="curve-svg" preserveAspectRatio="none">
			${x}
			<g class="curve-series">${te}${C}</g>
			<line class="c-cross" x1="0" y1="14" x2="0" y2="208" visibility="hidden" />
		</svg>
		<div class="chart-tip" hidden></div>
	`,e.appendChild(b);let w=b.querySelector(`svg`),ne=b.querySelector(`.c-cross`),T=b.querySelector(`.chart-tip`);w.addEventListener(`mousemove`,e=>{let t=w.getBoundingClientRect(),s=(e.clientX-t.left)/t.width*540,c=Math.max(0,Math.min(1,(s-54)/460)),l=Math.round(c*(o-1)),u=h(l);ne.setAttribute(`x1`,u.toFixed(1)),ne.setAttribute(`x2`,u.toFixed(1)),ne.setAttribute(`visibility`,`visible`);let d=r.map(e=>{let t=n.series[e.key]?.[l];if(typeof t!=`number`||!Number.isFinite(t))return``;let r=i===`percent`?`${(t*100).toFixed(2)}%`:t.toFixed(4);return`<div><i style="background:${e.color}"></i><span>${e.label}</span><b>${r}</b></div>`}).join(``);T.innerHTML=`<div class="tip-ep">Epoch ${a[l]}</div>${d}`,T.hidden=!1;let f=u/540*100;T.style.left=f>62?``:`${Math.min(f+2,62)}%`,T.style.right=f>62?`${Math.min(100-f+2,62)}%`:``}),w.addEventListener(`mouseleave`,()=>{ne.setAttribute(`visibility`,`hidden`),T.hidden=!0})}function b(e){return`<svg class="ys-ico" aria-hidden="true"><use href="#ys-${e}"></use></svg>`}function x(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function ee(e,t,n){return`<header class="paper-heading">
		<span class="idx">${e}</span><h3>${t}</h3><i aria-hidden="true"></i>${n}
	</header>`}function S(e,t,n,r,i=``){let a=`ys-choices-${e}`;return`<div class="ys-pick" data-choice="${e}">
		${i}
		<button type="button" class="pick-toggle" popovertarget="${a}" aria-label="${x(t)}${i?`常用值`:`，`+x(n)}">
			${i?``:`<span>${x(n)}</span>`}<i class="caret" aria-hidden="true"></i>
		</button>
		<div class="pick-list" id="${a}" popover="auto" role="group" aria-label="${x(t)}">${r}</div>
	</div>`}function C(e,t,n){let r=e===`pick-ds`,i=n.map(({id:t,name:n,detail:r,active:i})=>`<button type="button" class="source-option${i?` active`:``}" data-act="${e}"
			value="${x(t)}" aria-pressed="${i}" title="${x(n)} · ${x(r)}">
			<span><strong>${x(n)}</strong><small>${x(r)}</small></span>
			${i?b(`check`):``}
		</button>`).join(``),a=r?`<button type="button" data-act="open-radar">${b(`radar`)}智能探测</button>
			<button type="button" data-act="quick-pick-ds">${b(`folder`)}选文件夹</button>`:`<button type="button" data-act="go-res" data-tab="nodes">${b(`server`)}添加训练节点</button>`;return S(e,r?`数据集`:`训练节点`,t,i||a)}function te(e,t,n,r,i=``){return`<div class="param-row"><span class="pr-label">${t}</span>
		${S(e,t,n,r,i)}
	</div>`}var w={epochs:{label:`训练轮数`,min:1,max:5e3,step:1,choices:[30,50,100,150,200,300]},imgsz:{label:`输入尺寸`,min:64,max:4096,step:32,choices:[320,512,640,800,960,1024,1280]},batch:{label:`批次大小`,min:-1,max:512,step:1,choices:[-1,4,8,16,32,64]}};function ne(e,t){let{label:n,min:r,max:i,step:a,choices:o}=w[e],s=`<input type="number" class="ys-mini-num" min="${r}" max="${i}" step="${a}"
		aria-label="${n}" data-bind-num="${e}" value="${t===-1?``:t}"
		${e===`batch`?`placeholder="Auto" title="留空或填 -1 自动探测显存"`:`title="${n}（${r}–${i}，步长 ${a}）"`} />`;return te(e,n,``,o.map(n=>`<button type="button" class="${n===t?`active`:``}"
		data-set="${e}" data-val="${n}">${n===-1?`Auto`:n}</button>`).join(``),s)}function T(e,t,n,r,i=``){let a=r.find(([e])=>e===String(n)),o=e===`workers`||e===`trainRatio`?`data-set`:`data-set-str`,s=r.map(([t,n])=>{let r=e===`export`?`data-export="${x(t)}"`:`${o}="${e}" data-val="${x(t)}"`;return`<button type="button" class="${t===a?.[0]?`active`:``}" ${r}>${x(n)}</button>`}).join(``),c=e===`trainRatio`?`${Math.round(Number(n)*100)} / ${Math.round((1-Number(n))*100)}`:String(n);return te(e,t,a?.[1]??c,s+(i?`<p class="pr-hint">${x(i)}</p>`:``))}function E(e){let t=()=>e.querySelector(`.pick-list:popover-open`)?.hidePopover();e.addEventListener(`scroll`,t),window.addEventListener(`resize`,t),e.addEventListener(`beforetoggle`,e=>{let t=e.target;if(!(t instanceof HTMLElement)||!t.matches(`.pick-list`)||e.newState!==`open`)return;let n=t.parentElement,r=n.querySelector(`.pick-toggle`).getBoundingClientRect(),i=n.matches(`.ctx-slot > .ys-pick`),a=window.innerHeight-r.bottom,o=r.top,s=a<Math.min(410,54+t.childElementCount*(i?60:38))&&o>a;if(i){let e=Math.min(420,Math.max(310,n.clientWidth),window.innerWidth-24);t.style.width=`${e}px`,t.style.left=`${Math.max(12,Math.min(r.left,window.innerWidth-e-12))}px`}else t.style.right=`${Math.max(12,window.innerWidth-r.right)}px`;t.style.top=s?`auto`:`${r.bottom+4}px`,t.style.bottom=s?`${window.innerHeight-r.top+4}px`:`auto`,t.style.maxHeight=`${Math.min(410,(s?o:a)-16)}px`},!0),e.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`.pick-list button`)&&t()},!0),e.addEventListener(`keydown`,e=>{if(!(e.target instanceof HTMLElement)||![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=e.target.closest(`.ys-pick`);if(!t||e.target instanceof HTMLInputElement)return;e.preventDefault();let n=t.querySelector(`.pick-list`);n.matches(`:popover-open`)||t.querySelector(`.pick-toggle`)?.click();let r=Array.from(n.querySelectorAll(`button:enabled`));if(!r.length)return;let i=r.findIndex(t=>t===e.target),a=e.key===`ArrowDown`?i+1:i<=0?r.length-1:i-1;e.key===`Home`?a=0:e.key===`End`?a=r.length-1:i<0&&n.querySelector(`.source-option.active`)&&(a=r.findIndex(e=>e.classList.contains(`active`))),r[a%r.length]?.focus()})}function re(e){let t=new Map,n=new Set;for(let r of[...e].sort((e,t)=>t.createdAt-e.createdAt)){let e=r.tierSuiteId?[`suite`,r.tierSuiteId]:[`set`,r.valFingerprint||r.evalId,r.valCount],i=JSON.stringify([r.seriesId,r.datasetHost,r.datasetPath,r.task,e,r.imgsz,r.conf,r.iou,r.half,r.ultralyticsVersion,r.evalProfileId,r.evalHost,r.gpuName]),a=t.get(i);a||(a={key:i,records:[],latest:[]},t.set(i,a)),a.records.push(r);let o=JSON.stringify([i,r.runId,r.weightName,r.difficultyTier,r.valFingerprint,(r.heads||[]).map(e=>e.headMode).sort()]);n.has(o)||(n.add(o),a.latest.push(r))}return[...t.values()]}var D=`remotedesk:server`,O=`sunday:yolo-prefs`,ie={get(){try{let e=JSON.parse(localStorage.getItem(O)??`{}`);return{datasetHost:typeof e.datasetHost==`string`?e.datasetHost:``,lastPaths:e.lastPaths&&typeof e.lastPaths==`object`?e.lastPaths:{},bookmarks:Array.isArray(e.bookmarks)?e.bookmarks:[],lastDataset:e.lastDataset&&e.lastDataset.host&&e.lastDataset.path?e.lastDataset:null,lastProfileId:typeof e.lastProfileId==`string`?e.lastProfileId:``}}catch{return{datasetHost:``,lastPaths:{},bookmarks:[],lastDataset:null,lastProfileId:``}}},set(e){try{localStorage.setItem(O,JSON.stringify(e))}catch{}}};function k(e){return{layout:e.layout,totalImages:e.totalImages,labeledImages:e.labeledImages,backgroundImages:e.backgroundImages,totalBytes:e.totalBytes,detectedTask:e.detectedTask,poseKpts:e.poseKpts,classCounts:e.classCounts,classNames:e.classNames,classNamesSource:e.classNamesSource,warnings:e.warnings,scannedAt:Date.now()/1e3}}function ae(e,t,n){return{host:e,path:t,windows:/^\/[A-Za-z]:/.test(t),layout:n.layout,totalImages:n.totalImages,labeledImages:n.labeledImages,backgroundImages:n.backgroundImages,emptyLabelFiles:0,orphanLabels:0,totalBytes:n.totalBytes,detectedTask:n.detectedTask,colHist:{},poseKpts:n.poseKpts,classCounts:n.classCounts,classNames:n.classNames,classNamesSource:n.classNamesSource,warnings:n.warnings,samples:[]}}var A={get(){try{return JSON.parse(localStorage.getItem(D)??`null`)}catch{return null}},set(e){try{e?localStorage.setItem(D,JSON.stringify(e)):localStorage.removeItem(D)}catch{}}},j=[{id:`n`,name:`Nano`,desc:`超轻极速`},{id:`s`,name:`Small`,desc:`均衡主力`},{id:`m`,name:`Medium`,desc:`进阶高精`},{id:`l`,name:`Large`,desc:`重载精细`},{id:`x`,name:`XLarge`,desc:`极限旗舰`}],M=[{id:`hbb`,label:`HBB 水平框`,short:`HBB`,desc:`常规目标检测`},{id:`obb`,label:`OBB 旋转框`,short:`OBB`,desc:`任意角度航拍/工业元件`},{id:`seg`,label:`Seg 实例分割`,short:`Seg`,desc:`像素级轮廓掩码`},{id:`pose`,label:`Pose 姿态点`,short:`Pose`,desc:`边界框 + 关键点`}],oe=[{gpu:`T4`,name:`省额度`,vram:`16 GB`,cu:`~1.2 CU/h`,desc:`轻量省额度，适合小样本与快速验证`},{gpu:`L4`,name:`性价比`,vram:`24 GB`,cu:`~2.4 CU/h`,desc:`24G 显存 Ada 架构，比 T4 快 2~3× 且很省额度`},{gpu:`A100`,name:`高算力`,vram:`40/80 GB`,cu:`~5.4 CU/h`,desc:`主力旗舰显卡，训练速度大幅飞跃`},{gpu:`H100`,name:`高性能`,vram:`80 GB`,cu:`~10+ CU/h`,desc:`顶级算力怪兽，大尺寸模型极速拉满（需对应权限）`}],se={seed:null,lr0:null,patience:null,amp:``,cosLr:``,cache:``,end2end:``,mosaic:null,closeMosaic:null,mixup:null,degrees:null,fliplr:null,flipud:null,extraParams:``},ce={quick:{label:`快速试跑`,icon:`bolt`,hint:`30 轮验证数据与管线（进阶全走官方默认）`,patch:{...se,epochs:30,imgsz:640,batch:-1}},standard:{label:`官方默认`,icon:`target`,hint:`100 轮 640，所有进阶参数不覆写，纯走 Ultralytics 官方默认`,patch:{...se,epochs:100,imgsz:640,batch:-1}},smallObj:{label:`小目标高分`,icon:`zoom-in`,hint:`150 轮 960 高分辨率（进阶走官方默认）`,patch:{...se,epochs:150,imgsz:960,batch:-1}},industrial:{label:`工业固定视角`,icon:`building-factory`,hint:`120 轮 640 · 关闭上下/左右翻转 · 轻度 Mosaic`,patch:{...se,epochs:120,imgsz:640,batch:-1,mosaic:.6,degrees:5,fliplr:0,flipud:0}}};function N(e){return!Number.isFinite(e)||e<=0?`0 B`:e<1024?`${e} B`:e<1024**2?`${(e/1024).toFixed(1)} KB`:e<1024**3?`${(e/1024**2).toFixed(1)} MB`:`${(e/1024**3).toFixed(2)} GB`}function P(e){if(e==null||!Number.isFinite(e)||e<0)return`—`;let t=Math.round(e);if(t<60)return`${t}s`;let n=Math.floor(t/60),r=t%60;return n<60?`${n}m ${r}s`:`${Math.floor(n/60)}h ${n%60}m`}function le(e){if(!e)return`—`;let t=new Date(e*1e3),n=e=>String(e).padStart(2,`0`);return`${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}function F(e){if(!e)return`—`;let t=Math.max(0,Math.floor(Date.now()/1e3-e));if(t<120)return`刚刚`;if(t<3600)return`${Math.floor(t/60)} 分钟前`;if(t<86400)return`${Math.floor(t/3600)} 小时前`;if(t<604800)return`${Math.floor(t/86400)} 天前`;let n=new Date(e*1e3),r=e=>String(e).padStart(2,`0`);return`${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())}`}function ue(e,t){let n={};for(let e of Object.keys(t.classNames||{}))n[e]=0;return{host:e,path:t.path,windows:/^\/[A-Za-z]:/.test(t.path),layout:t.layout,totalImages:t.totalImages,labeledImages:t.labeledImages,backgroundImages:Math.max(0,t.totalImages-t.labeledImages),emptyLabelFiles:0,orphanLabels:0,totalBytes:t.totalBytes,detectedTask:t.detectedTask,colHist:{},poseKpts:t.poseKpts,classCounts:n,classNames:{...t.classNames||{}},classNamesSource:t.classNamesSource||``,warnings:[],samples:[]}}function de(e,t,n){return`${e}${t}${n===`hbb`?``:`-${n}`}.pt`}var fe=2e3,pe=6,me=16,he=8,I=24;function ge(e){return e.replace(/\x1b\[[0-9;?]*[A-Za-z]/g,``).replace(/\x1b\][^\x07]*\x07/g,``)}function _e(e){if(!e.includes(`\r`))return e;let t=e.split(`\r`),n=``;for(let e=t.length-1;e>=0;e--)if(t[e].length>0){n=t[e];break}return n}function ve(e,t,n){let r=!1;if(n?.reset&&(e.lines=[],e.tail=``,e.offset=0,r=!0),n&&(e.offset=n.offset,e.size=n.size),e.loadedOnce=!0,!t)return{reset:r,trimmed:!1,addedLines:[],tailChanged:!1};let i=ge(t).split(`
`),a=[],o=e.tail;if(i.length===1)e.tail=_e(e.tail+i[0]);else{let t=_e(e.tail+i[0]);e.lines.push(t),a.push(t);for(let t=1;t<i.length-1;t++){let n=_e(i[t]);e.lines.push(n),a.push(n)}e.tail=_e(i[i.length-1])}let s=!1;return e.lines.length>fe&&(e.lines=e.lines.slice(-2e3),s=!0),{reset:r,trimmed:s,addedLines:a,tailChanged:e.tail!==o}}function ye(e){return e?e.lines.length?e.tail?`${e.lines.join(`
`)}\n${e.tail}`:e.lines.join(`
`):e.tail:``}function L(e){switch(e){case`queued`:return{label:`排队中`,cls:`st-queued`,active:!0};case`running`:return{label:`训练中`,cls:`st-running`,active:!0};case`starting`:return{label:`启动中`,cls:`st-starting`,active:!0};case`exporting`:return{label:`导出中`,cls:`st-starting`,active:!0};case`done`:return{label:`已完成`,cls:`st-done`,active:!1};case`stopped`:return{label:`已停止`,cls:`st-stopped`,active:!1};case`failed`:return{label:`失败`,cls:`st-failed`,active:!1};case`lost`:return{label:`已中断`,cls:`st-failed`,active:!1};default:return{label:e||`未知`,cls:`st-stopped`,active:!1}}}function be(i){let s=new d,c=[],l={profiles:[],modelHub:{host:``,path:``},dataSources:[]},u=[],f=[],m=`compose`,v=`all`,w=null,D=null,O=`curves`,fe=`datasets`,ge=!1,_e=!1,be=!1,xe=!1,Se=``,Ce=new Map,we=new Map,Te=new Map,Ee=new Map,De=new Map,Oe=`sunday:yolo-run-cache`,ke=new Map,Ae=new Map,je=new Map,R=ie.get(),Me=0,Ne=!1,Pe=``;try{let e=JSON.parse(sessionStorage.getItem(Oe)??`{}`);for(let[t,n]of Object.entries(e))n?.detail?.summary?.runId&&ke.set(t,n)}catch{}function Fe(e,t,n){let r=ke.get(e);if(ke.set(e,{detail:t,fetchedAt:Date.now(),artifactsAt:n??r?.artifactsAt}),ke.size>me){let e=Array.from(ke.entries()).filter(([e])=>e!==w).sort((e,t)=>e[1].fetchedAt-t[1].fetchedAt);for(;ke.size>me&&e.length;){let t=e.shift();t&&ke.delete(t[0])}}Le(!1)}function Ie(){if(Me&&=(clearTimeout(Me),0),Ne){Ne=!1;try{let e=Array.from(ke.entries()).sort((e,t)=>t[1].fetchedAt-e[1].fetchedAt).slice(0,he),t=e.map(([e,t])=>`${e}:${t.detail.summary.status}:${t.detail.summary.epoch}:${t.detail.summary.name}:${t.detail.csvSig??``}:${t.detail.artifacts?.weights.length??-1}`).join(`|`);if(t===Pe)return;Pe=t,sessionStorage.setItem(Oe,JSON.stringify(Object.fromEntries(e)))}catch{}}}function Le(e=!1){Ne=!0,e?Ie():Me||=window.setTimeout(Ie,2e4)}function Re(e){let t=je.get(e);if(t)return je.delete(e),je.set(e,t),t;for(t={lines:[],tail:``,offset:-1,size:0,loadedOnce:!1},je.set(e,t);je.size>pe;){let e=je.keys().next().value;if(!e||e===w)break;je.delete(e)}return t}function ze(e,t){let n=Ae.get(e);if(n&&n!==t)try{n.revoke()}catch{}for(Ae.delete(e),Ae.set(e,t);Ae.size>I;){let e=Ae.keys().next().value;if(!e)break;let t=Ae.get(e);Ae.delete(e);try{t?.revoke()}catch{}}}function Be(){for(let e of Ae.values())try{e.revoke()}catch{}Ae.clear()}function Ve(){Zt(),nt&&=(clearInterval(nt),0),Ke?.close(),Ke=null,Ie(),Be()}window.addEventListener(`pagehide`,Ve),document.addEventListener(`astro:before-swap`,Ve,{once:!0});function He(e=!0){ie.set(R),l.browser={datasetHost:R.datasetHost,lastPaths:{...R.lastPaths},bookmarks:[...R.bookmarks]},e&&s.live&&s.saveConfig(l).catch(()=>{})}function Ue(){let e=new Set(c.map(e=>e.name));for(let t of[R.datasetHost,l.dataSources[0]?.host,l.modelHub.host,c[0]?.name])if(t&&(!e.size||e.has(t)))return t;return c[0]?.name??``}function We(e,t,n=!1){e&&t&&(R.lastPaths[e]=t,n&&(R.datasetHost=e),He(!0))}async function Ge(e,t,n,r){let i=t.replace(/\/+$/,``)||t,o=i.split(`/`).pop()||`dataset`,c=l.dataSources.find(t=>t.host===e&&(t.path.replace(/\/+$/,``)||t.path)===i);return c?(n&&(c.name=n),r&&(c.lastScan=k(r))):(c={id:`ds-${Date.now()}`,name:n||o,host:e,path:i,lastScan:r?k(r):null},l.dataSources.unshift(c)),R.datasetHost=e,R.lastDataset={host:e,path:c.path},R.lastPaths[e]=a(c.path)||c.path,l.browser={datasetHost:R.datasetHost,lastPaths:{...R.lastPaths},bookmarks:[...R.bookmarks]},ie.set(R),await s.saveConfig(l),sn(),c}let Ke=null,qe=null,Je=``,Ye=null,Xe=``,Ze=0,Qe=0,z=0,$e=null,et=0,tt=0,nt=0,rt=!1,it=0,at=``,ot=``,st=new Map,B=null,ct=!1,V=null,lt=!1,ut=new Map,dt=!1,ft=``,pt=new Set,mt=``,ht=!1,H={seriesId:``,valMode:`run_val`,tierScope:`val`,valRefRunId:``,valSplitId:``,customValRels:[],customValLabel:``,targetRunIds:new Set,evalProfileId:``,weightName:`best.pt`,imgsz:0,conf:.001,iou:.7,half:!1,testBothHeads:!0,trainRatio:.8,seed:42},gt=null,_t=null,vt=``,yt=``,bt=``,xt=0,St=null,U={name:``,host:``,path:``,scan:null,classNames:{}},Ct=null,W={name:``,host:``,runtime:`wsl`,wslDistro:``,colabGpu:`A100`,python:``,workspace:`~/.yolo-studio`,weightsDir:``,discoveredDistros:[],discoveredPythons:[],probe:null},G={name:``,iterateFrom:null,versionNote:``,finetuneParent:!1,datasetHost:``,datasetPath:``,datasetScan:null,classNames:{},profileId:``,family:`yolo26`,task:`hbb`,tier:`s`,customWeight:null,preset:`standard`,epochs:100,imgsz:640,batch:-1,workers:4,trainRatio:.8,optimizer:`auto`,device:``,seed:null,lr0:null,patience:null,amp:``,cosLr:``,cache:``,end2end:``,mosaic:null,closeMosaic:null,mixup:null,degrees:null,fliplr:null,flipud:null,poseKpts:[17,3],flipIdxStr:``,exportFormat:``,exportHalf:!1,extraParams:``,overrideSplit:!1,splitMode:`stratified`,customValRels:null,splitPresetId:null,splitPresetName:``,queueMode:`queue`,colabGpu:`A100`};function wt(e,t){let n=String(t||``).trim().replace(/\\/g,`/`).replace(/\/+$/,``);return/^[A-Za-z]:\//.test(n)&&(n=`/`+n),/^\/[A-Za-z]:/.test(n)&&(n=n.toLowerCase()),`${String(e||``).trim()}::${n}`}function Tt(e,t){let n=wt(e,t);return(l.datasetSplits||[]).filter(e=>wt(e.datasetHost,e.datasetPath)===n).sort((e,t)=>(t.updatedAt||t.createdAt||0)-(e.updatedAt||e.createdAt||0))}function Et(){let e={};for(let[t,n]of[[`lr0`,`lr0`],[`patience`,`patience`],[`seed`,`seed`],[`mosaic`,`mosaic`],[`closeMosaic`,`close_mosaic`],[`mixup`,`mixup`],[`degrees`,`degrees`],[`fliplr`,`fliplr`],[`flipud`,`flipud`]]){let r=G[t];typeof r==`number`&&Number.isFinite(r)&&(e[n]=r)}G.amp&&(e.amp=G.amp===`true`),G.cosLr&&(e.cos_lr=G.cosLr===`true`),G.cache&&(e.cache=G.cache),G.family===`yolo26`&&G.end2end&&(e.end2end=G.end2end===`true`);for(let t of G.extraParams.split(/\r?\n/)){let n=t.trim();if(!n||n.startsWith(`#`)||!n.includes(`=`))continue;let[r,...i]=n.split(`=`),a=r.trim(),o=i.join(`=`).trim();a&&(e[a]=o===`true`||o===`True`?!0:o===`false`||o===`False`?!1:o!==``&&!Number.isNaN(Number(o))?Number(o):o.replace(/^['"]|['"]$/g,``))}return e}let K=e=>i.querySelector(e),Dt=K(`.ys-mode-text`),Ot=K(`.ys-mode-detail`),kt=K(`.ys-connect-btn`),At=K(`.ys-disconnect-btn`),jt=K(`.ys-buddy`),Mt=K(`.ys-buddy-bubble`),Nt=K(`.ys-runs-list`),q=K(`.ys-stage`),Pt=K(`.ys-graph`);E(q);let Ft=new IntersectionObserver(e=>{for(let t of e)t.target.classList.toggle(`in-view`,t.isIntersecting)});i.classList.toggle(`is-background`,document.hidden);let It=K(`.ys-toast`),Lt=K(`.ys-ds-count`),Rt=K(`.ys-node-count`),zt=K(`.ys-hub-count`),Bt=K(`.ys-connect-dialog`),J=K(`.ys-folder-dialog`),Vt=K(`.ys-radar-dialog`),Ht=K(`.ys-preview-dialog`),Ut=K(`.ys-lightbox-dialog`),Y=K(`.ys-split-dialog`),Wt=0;function X(e,t=`info`){It.textContent=e,It.dataset.kind=t,It.hidden=!1,clearTimeout(Wt),Wt=window.setTimeout(()=>It.hidden=!0,3600)}let Gt=0;function Z(e,t){jt.dataset.mood=e,t&&(Mt.textContent=t,Mt.hidden=!1,clearTimeout(Gt),Gt=window.setTimeout(()=>Mt.hidden=!0,3800))}let Kt=[`训练启动后，关闭 Mac 也能继续在远端运行。`,`关联模型库后，可自动匹配并同步预训练权重。`,`YOLO26 支持免 NMS 的端到端检测。`,`数据集支持在同一目录存放图片与 txt 标注。`,`WSL 训练时保持运行，训练结束后自动休眠。`,`同一节点的多个任务可按队列依次训练。`];jt.addEventListener(`click`,()=>{Z(`happy`,Kt[Math.floor(Math.random()*Kt.length)]),window.setTimeout(()=>{Z(f.some(e=>L(e.status).active)?`busy`:`idle`)},1200)});function qt(){let e=location.hash.replace(/^#/,``);if(!e.includes(`server=`))return null;let t=new URLSearchParams(e),n=t.get(`server`)?.trim(),r=t.get(`token`)?.trim();return n&&r?(history.replaceState(null,``,location.pathname+location.search),{url:n,token:r}):null}function Jt(){qe&&=(qe.close(),null),Je=``}function Yt(){Ye&&=(Ye.close(),null),Xe=``}function Xt(){Ze&&=(clearInterval(Ze),0),Qe=0}function Zt(){z++,$e&&=($e.abort(),null),Jt(),Yt(),Xt(),tt=0}function Qt(e=z){if(e!==z||m!==`run`||!w||document.hidden){Jt(),Yt(),Xt();return}let t=w,n=D?.summary??f.find(e=>e.runId===t);if(!n){Jt(),Yt(),Xt();return}let r=n.status===`running`||n.status===`starting`||n.status===`exporting`,i=n.status===`queued`,a=n.runtime===`colab`&&!!n.colabCleanupPending,o=r||i||a;if(r&&n.runtime!==`colab`){let e=`${n.host}::6`;if(Ye&&Xe!==e&&Yt(),!Ye){Xe=e;let r=z;Ye=s.stats(n.host,e=>{r!==z||m!==`run`||w!==t||document.hidden||e.type===`stats`&&(gt=e,Hn())},6)}}else Yt(),n.runtime===`colab`&&Hn();if(O!==`log`)Jt();else{let e=Re(t);if(r||a){let n=2.5,r=`${t}::${n}`;if(qe&&Je!==r&&Jt(),!qe){Je=r;let i=z,a=e.loadedOnce&&e.offset>=0?e.offset:-1;qe=s.followLog(t,(e,n,r)=>{if(i!==z||w!==t)return;let a=Re(t),o=ve(a,e,r??{offset:n,size:n});m===`run`&&O===`log`&&Wn(a,o)},()=>{i===z&&w===t&&(qe=null,Je=``)},{offset:a,interval:n})}}else if(e.loadedOnce)Jt();else{let e=`${t}::once`;if(!qe||Je!==e){Jt(),Je=e;let n=z,r=null;r=s.followLog(t,(e,i,a)=>{if(n===z&&w===t){let n=Re(t),r=ve(n,e,a??{offset:i,size:i});m===`run`&&O===`log`&&Wn(n,r)}r?.close(),qe===r&&(qe=null,Je=``)},()=>{r?.close(),qe===r&&(qe=null,Je=``)},{offset:-1,once:!0}),qe=r}}}if(!o)Xt();else{let e=i?15e3:1e4;if(Ze&&Qe!==e&&Xt(),!Ze){Qe=e;let n=z;Ze=window.setInterval(()=>{if(n!==z||document.hidden||m!==`run`||w!==t)return;let e=D?.summary??f.find(e=>e.runId===t);e&&(L(e.status).active||e.runtime===`colab`&&e.colabCleanupPending?zn(!1):Qt(n))},e)}}}async function $t(e,t){Zt(),Be(),ke.clear(),je.clear(),ut.clear(),pt.clear(),mt=``,ht=!1,at=``,ot=``,st.clear(),_t=null,Ke?.close(),Ke=null,s=e,i.dataset.mode=e.live?`live`:`demo`,Dt.textContent=e.live?`Sunday Server`:`演示模式`,Ot.textContent=e.live?e.label:``,kt.hidden=e.live,At.hidden=!e.live,t&&A.set(t),e.live&&(Ke=e.events());try{let[t,n,r]=await Promise.all([e.hosts(),e.getConfig(),e.listRuns(!1)]);c=t,l=n,f=r,Ee.clear(),we.clear(),Te.clear(),De.clear();let i=ie.get(),a=n.browser,o=[];for(let e of[...a?.bookmarks??[],...i.bookmarks])e?.host&&e?.path&&!o.some(t=>t.host===e.host&&t.path===e.path)&&o.push(e);R={datasetHost:a?.datasetHost||i.datasetHost||n.dataSources[0]?.host||n.modelHub.host||t[0]?.name||``,lastPaths:{...i.lastPaths,...a?.lastPaths??{}},bookmarks:o,lastDataset:i.lastDataset??null,lastProfileId:i.lastProfileId||``},ie.set(R);for(let e of l.dataSources)e.lastScan&&!Ce.has(`${e.host}::${e.path}`)&&Ce.set(`${e.host}::${e.path}`,ae(e.host,e.path,e.lastScan));let s=l.profiles.find(e=>e.id===(G.profileId||R.lastProfileId))??l.profiles[0];if(s&&(G.profileId=s.id,tn(s)),!G.datasetPath){let e=R.lastDataset,t=e&&l.dataSources.find(t=>t.host===e.host&&t.path===e.path)||l.dataSources[0];if(t){G.datasetHost=t.host,G.datasetPath=t.path;let e=Ce.get(`${t.host}::${t.path}`);e&&(G.datasetScan=e,G.classNames={...e.classNames},(e.detectedTask===`hbb`||e.detectedTask===`obb`||e.detectedTask===`seg`||e.detectedTask===`pose`)&&(G.task=e.detectedTask),e.poseKpts&&(G.poseKpts=e.poseKpts))}else e?(G.datasetHost=e.host,G.datasetPath=e.path):G.datasetHost=Ue()}!W.host&&c.length&&(W.host=c[0].name),U.host=U.host||Ue(),l.modelHub.weights?.length?u=l.modelHub.weights:l.modelHub.host&&l.modelHub.path&&!l.modelHub.scannedAt?(u=[],e.scanWeights(l.modelHub.host,l.modelHub.path).then(e=>{u=e,l.modelHub.weights=e,l.modelHub.scannedAt=Date.now()/1e3,sn(),(m===`compose`||m===`nodes`)&&bn()}).catch(()=>{})):u=[],!e.live&&f.length&&(w=f[0].runId,m=`compose`),sn(),vn(),bn(),an(),rn(!0);let d=f.filter(e=>L(e.status).active).length;Z(d>0?`busy`:`happy`,e.live?`已连上 Sunday Server（${c.length} 台主机）`:void 0)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}async function en(e,t,n=!1){let r=new o(e.replace(/\/+$/,``),t);try{let e=await r.ping();if(!e.features?.includes(`yolo`)){let t=`检测到旧版服务 (v${e.version})，请在菜单栏点击 Restart Server 升级到 Sunday Server 0.8+`;return n||X(t,`err`),t}return await $t(r,{url:r.base,token:t}),null}catch(e){let t=e instanceof Error?e.message:`连接失败`;return n||X(t,`err`),t}}function tn(e){e.runtime===`colab`?(G.colabGpu=e.colabGpu||`A100`,G.workers=4,G.device=`0`):(G.workers=e.runtime===`windows`?2:4,e.probe?.gpus?.length?G.device=`0`:e.probe&&!e.probe.cudaAvailable&&(G.device=`cpu`))}async function nn(e=!1){if(lt)return V;lt=!0;try{let e=await s.driveStatus(!0);return V=e,m===`nodes`&&fe===`nodes`&&$(),e}catch(t){return e||X(t instanceof Error?t.message:String(t),`err`),null}finally{lt=!1}}async function rn(e=!1){if(ct)return B;ct=!0;try{let e=await s.colabStatus();return B=e,m===`nodes`&&fe===`nodes`?$():m===`compose`&&Sn()?.runtime===`colab`&&Q(),e}catch(t){return e||X(t instanceof Error?t.message:String(t),`err`),null}finally{ct=!1}}function an(){!f.some(e=>L(e.status).active)||document.hidden?nt&&=(clearInterval(nt),0):nt||=window.setInterval(async()=>{if(document.hidden||rt)return;let e=f.filter(e=>L(e.status).active);if(!e.length)clearInterval(nt),nt=0;else if(!(m===`run`&&w&&e.length===1&&e[0].runId===w)){rt=!0;try{let e=await s.listRuns(!1,``,!0);it=Date.now(),f=e,vn(),an()}catch{}finally{rt=!1}}},3e4)}document.addEventListener(`visibilitychange`,()=>{i.classList.toggle(`is-background`,document.hidden),document.hidden?(Ie(),nt&&=(clearInterval(nt),0),m===`run`&&Qt(z)):(m===`run`&&w&&(Qt(z),zn(!1)),f.some(e=>L(e.status).active)&&Date.now()-it>12e3&&!rt?(rt=!0,s.listRuns(!1,``,!0).then(e=>{it=Date.now(),f=e,vn(),an()}).catch(()=>{}).finally(()=>{rt=!1})):an())});async function on(e,t){let n=t.trim();if(!n)return X(`任务名不能为空`,`err`);try{let t=await s.renameRun(e,n),r=t.run;if(f=f.map(t=>t.runId===e?r:t),D&&D.summary.runId===e)D={...D,summary:r,job:{...D.job,name:r.name,nameUpdatedAt:r.nameUpdatedAt}},Fe(e,D),Le(!0);else{let t=ke.get(e);t&&(t.detail.summary=r,Fe(e,t.detail),Le(!0))}if(vn(),m===`run`&&w===e){let t=q.querySelector(`.rm-title-row h2`);t&&(t.textContent=r.name||r.seriesName||e)}X(t.remoteSynced===!1?`已改名为「${n}」（已本地保存，远程离线暂未同步）`:`已改名为「${n}」`,`ok`)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}function sn(){Lt.textContent=`${l.dataSources.length}`,Rt.textContent=`${l.profiles.length}`,zt.textContent=u.length?`${u.length}`:l.modelHub.path?`已配`:`0`,i.querySelectorAll(`.ys-nav-card`).forEach(e=>{e.classList.toggle(`active`,e.dataset.nav===`compose`&&m===`compose`||e.dataset.nav===`nodes`&&m===`nodes`)})}function cn(e){fe=e,yn(`nodes`)}function ln(e){return e.seriesId||e.runId}function un(e){let t=ln(e);return f.filter(e=>ln(e)===t).sort((e,t)=>(t.version??1)-(e.version??1)||(t.createdAt??0)-(e.createdAt??0))}function dn(e){if(!e)return``;let t=e.hostDrive,n=t??e.disk;if(!n||!n.totalBytes)return``;let r=t?t.drive:e.mountLabel||`/`,i=(n.freeBytes/1024**3).toFixed(0);return`<span class="mini-tag ${n.percent>=90?`err`:n.percent>=80?`warn`:``}" title="${x(e.workspacePath)}${t?.basePath?` · 宿主盘 ${t.basePath}`:``}">${x(r)} 剩 ${i}G</span>`}function fn(e,t){if(!e)return t?`<div class="sn-storage-empty mono">工作区：${x(t)} <span class="sn-st-hint">（点「体检」查看对应磁盘剩余空间）</span></div>`:``;let n=e.hostDrive,r=n??e.disk,i=Math.min(100,Math.max(0,r?.percent??0)),a=i>=90?`crit`:i>=80?`warn`:`ok`,o=n?`${n.drive} 盘（${n.note||`WSL 所在盘`}）`:`${e.mountLabel||`/`} 分区`,s=N(r?.freeBytes??0),c=N(r?.totalBytes??0),l=e.workspaceUsage,u=l&&l.totalBytes>0?`已占 ${N(l.totalBytes)}（数据 ${N(l.datasetsBytes)} · 权重 ${N(l.weightsBytes)} · 任务 ${N(l.runsBytes)}）`:`工作区暂无历史占用`;return`
		<div class="sn-storage ${a}" title="${x(n?.basePath?`WSL 虚拟盘路径：${n.basePath}`:e.workspacePath)}">
			<div class="sn-st-top">
				<span class="sn-st-path mono" title="${x(e.workspacePath)}">${x(e.workspacePath)}</span>
				<span class="sn-st-disk">${x(o)} · 剩 <b>${s}</b> / ${c} (${i.toFixed(0)}%)</span>
			</div>
			<div class="sn-st-bar"><i style="width:${i}%"></i></div>
			<div class="sn-st-sub">${u}</div>
		</div>`}function pn(e){return new Promise(t=>{let n=document.createElement(`dialog`);n.className=`ys-dlg ys-del-dlg`;let r=`v${e.version??1}`,a=e.name||e.seriesName||e.runId,o=e.runtime===`colab`,s=e.bestMap50==null?L(e.status).label:`mAP50 ${(e.bestMap50*100).toFixed(1)}%`,c=o?`Mac 本地归档目录（权重与图表）`:`远程主机 ${e.host} 上的该版本目录`;n.innerHTML=`
				<div class="del-dlg-box">
					<div class="del-dlg-head">
						<span class="del-dlg-ico">${b(`trash`)}</span>
						<div>
							<h3>删除迭代版本 ${x(r)}</h3>
							<p>${x(a)} · ${x(e.model)} · ${x(s)}</p>
						</div>
					</div>
					<div class="del-dlg-tip">
						选「仅从列表隐藏」会保留磁盘文件且刷新后不再重新出现；选「彻底删除」会同步清理 <b>${x(c)}</b> 释放磁盘空间。
					</div>
					<div class="del-dlg-acts">
						<button type="button" class="ys-btn ghost sm" data-del-choice="cancel">取消</button>
						<button type="button" class="ys-btn soft sm" data-del-choice="hide">仅从列表隐藏</button>
						<button type="button" class="ys-btn danger sm" data-del-choice="remote">彻底删除（含文件）</button>
					</div>
				</div>`,i.appendChild(n);let l=!1,u=e=>{if(!l){l=!0;try{n.close()}catch{}n.remove(),t(e)}};n.querySelectorAll(`[data-del-choice]`).forEach(e=>{e.addEventListener(`click`,()=>u(e.dataset.delChoice))}),n.addEventListener(`cancel`,()=>u(`cancel`)),n.addEventListener(`click`,e=>{e.target===n&&u(`cancel`)}),n.showModal()})}async function mn(e){let t=await pn(e);if(t===`cancel`)return;let n=t===`remote`;try{await s.deleteRun(e.runId,n);let t=ln(e);if(f=f.filter(t=>t.runId!==e.runId),ke.delete(e.runId),je.delete(e.runId),Le(!0),X(n?`已彻底删除 v${e.version??1}（含${e.runtime===`colab`?`本地归档`:`远程`}文件）`:`已从归档中移除 v${e.version??1}（刷新不再出现）`,`ok`),vn(),m===`run`&&w===e.runId){let e=f.filter(e=>ln(e)===t).sort((e,t)=>(t.version??1)-(e.version??1)||(t.createdAt??0)-(e.createdAt??0));e.length?Rn(e[0].runId):(w=null,D=null,yn(`compose`))}else m===`run`&&Kn()}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}function hn(e,t){let n=un(e),r=L(e.status),i=e.status===`queued`,a=e.totalEpochs>0?Math.min(Math.max(0,e.epoch),e.totalEpochs):Math.max(0,e.epoch),o=e.totalEpochs>0?Math.min(100,Math.round(a/e.totalEpochs*100)):0,s=m===`run`&&w===e.runId?`selected`:``,c=e.family===`yolo26`?`pill-y26`:`pill-y11`,l=i&&e.queuePosition?`${r.label} #${e.queuePosition}`:r.label,u=e.version??1,d=u>1&&n.length===1,f=e.name||e.seriesName||e.runId,p=e.model?e.model.replace(/\.pt$/i,``):``,h=` · ${p.replace(/-(obb|pose|seg)$/i,``)}`,g=p&&f.toLowerCase().endsWith(h.toLowerCase())&&f.slice(0,-h.length)||f,_=e.runtime===`colab`?`<span class="pill pill-colab">Colab·${x(e.colabGpu||`GPU`)}</span>`:`<span class="pill pill-node">${x(e.host)}${e.runtime===`wsl`?`·WSL`:e.runtime===`windows`?`·Win`:``}</span>`;return`
		<div class="ys-run-item ${s} ${t?`is-live`:``}" role="button" tabindex="0" data-run-id="${x(e.runId)}">
			<div class="ri-top">
				<span class="ri-name" title="${x(f)}">${d?`<em class="ver-tag">v${u}</em>`:``}${x(g)}</span>
				<button type="button" class="ri-rename-btn" data-rename-run="${x(e.runId)}" title="重命名任务" aria-label="重命名任务">${b(`pencil`)}</button>
				<span class="st-pill ${r.cls}" title="Epoch ${a} / ${e.totalEpochs}"><i class="st-dot"></i>${l}</span>
			</div>
			<div class="ri-tags">
				<span class="pill ${c}" title="${x(e.model||e.family)}">${x(p||e.family.toUpperCase())}</span>
				${p.toLowerCase().endsWith(`-`+e.task)?``:`<span class="pill pill-task-${e.task}">${e.task.toUpperCase()}</span>`}
				${_}
			</div>
			${i?`<div class="ri-wait">等待前序任务结束后自动接力 · ${e.totalEpochs} 轮</div>`:`<div class="ri-bar-row" ${e.status===`done`?`hidden`:``}>
						<div class="ri-bar"><i style="width:${o}%"></i></div>
						<span class="ri-ep">${a} / ${e.totalEpochs}</span>
					</div>`}
			<div class="ri-foot">
				<span>${e.bestMap50==null?`mAP50 —`:`mAP50 <b>${(e.bestMap50*100).toFixed(1)}%</b>`}</span>
				<span title="${le(e.createdAt)}">${e.status===`running`&&e.etaSec!=null?`剩余 <b>${P(e.etaSec)}</b>`:le(e.createdAt)}</span>
			</div>
			${n.length>1?`<div class="ri-vers" aria-label="同系列版本">
							${n.slice(0,6).map(t=>{let n=L(t.status),r=t.runId===e.runId?`cur`:``,i=t.runtime===`colab`?`Colab·${t.colabGpu||`GPU`}`:t.host,a=`v${t.version??1} · ${t.name||t.seriesName} · ${i} · ${t.model} · ${n.label}${t.bestMap5095==null?``:` · mAP50-95 ${(t.bestMap5095*100).toFixed(2)}%`}${t.versionNote?` · ${t.versionNote}`:``}`;return`<button type="button" class="ri-ver-pill ${r}" aria-label="${x(a)}" data-ver-run="${x(t.runId)}" title="${x(a)}"><i class="vdot ${n.cls}"></i>v${t.version??1}</button>`}).join(``)}
							${n.length>6?`<span class="ri-ver-more">+${n.length-6}</span>`:``}
						</div>`:``}
		</div>`}let gn=!1;function _n(){gn||(gn=!0,Nt.addEventListener(`click`,e=>{let t=e.target;if(!t)return;let n=t.closest(`[data-ver-run]`);if(n){e.stopPropagation(),n.dataset.verRun&&Rn(n.dataset.verRun);return}let r=t.closest(`[data-rename-run]`);if(r){e.stopPropagation();let t=r.dataset.renameRun,n=f.find(e=>e.runId===t);if(!n)return;let i=r.closest(`.ys-run-item`),a=i?.querySelector(`.ri-name`);if(!i||!a)return;let o=n.name||n.seriesName||n.runId,s=document.createElement(`input`);s.className=`ys-input sm`,s.value=o,s.style.flex=`1`,s.style.minWidth=`0`,s.style.padding=`0.16rem 0.4rem`,s.style.fontSize=`0.78rem`;let c=!1,l=()=>{c||(c=!0,at=``,vn())},u=async()=>{if(c)return;c=!0;let e=s.value.trim();!e||e===o?(at=``,vn()):(at=``,await on(t,e))};s.addEventListener(`click`,e=>e.stopPropagation()),s.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),u()):e.key===`Escape`&&(e.preventDefault(),l())}),s.addEventListener(`blur`,()=>u()),a.replaceWith(s),r.style.display=`none`,s.focus(),s.select();return}if(t.closest(`input,button`))return;let i=t.closest(`.ys-run-item`);i?.dataset.runId&&Rn(i.dataset.runId)}),Nt.addEventListener(`keydown`,e=>{let t=e.target;if(!t||t.closest(`input,button`))return;let n=t.closest(`.ys-run-item`);n?.dataset.runId&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),Rn(n.dataset.runId))}))}function vn(){if(_n(),Nt.querySelector(`input.ys-input`))return;let e=f.filter(e=>v===`active`?L(e.status).active:v!==`done`||!L(e.status).active);if(i.querySelectorAll(`.ys-filter-btn`).forEach(e=>{e.classList.toggle(`active`,e.dataset.filter===v)}),!e.length){let e=`<div class="ys-empty-mini">${f.length?`没有符合当前筛选条件的任务`:`暂无训练任务`}</div>`;at!==e&&(Nt.innerHTML=e,at=e,ot=``,st.clear());return}let t=e.filter(e=>L(e.status).active).sort((e,t)=>{let n=+(e.status===`queued`),r=+(t.status===`queued`);return n===r?(t.createdAt??0)-(e.createdAt??0):n-r}),n=e.filter(e=>!L(e.status).active),r=new Set(t.map(e=>ln(e))),a=[],o=new Map;for(let e of n){let t=ln(e),n=m===`run`&&e.runId===w;if(v===`all`&&r.has(t)&&!n)continue;let i=o.get(t);i||(i=[],o.set(t,i),a.push({sid:t,items:i})),i.push(e)}let s=[],c=[],l=``,u=``;if(t.length){let e=t.filter(e=>e.status!==`queued`).length,n=t.length-e;l=`<div class="sr-only"><span>进行中</span><span>${n?`${e} 训练 · ${n} 排队`:`${e} 项`}</span></div>`,c.push(l);for(let e of t){let t=hn(e,!0);s.push({id:e.runId,html:t}),c.push(t)}}if(a.length){t.length&&(u=`<div class="sr-only"><span>历史归档</span><span>${a.length} 组</span></div>`,c.push(u));for(let{items:e}of a){e.sort((e,t)=>(t.version??1)-(e.version??1)||(t.createdAt??0)-(e.createdAt??0));let t=(m===`run`?e.find(e=>e.runId===w):void 0)??e[0],n=hn(t,!1);s.push({id:t.runId,html:n}),c.push(n)}}let d=c.join(``);if(d===at)return;let p=`${l}|${u}|${s.map(e=>e.id).join(`,`)}`;if(p===ot&&Nt.children.length>0){for(let e of s){if(st.get(e.id)===e.html)continue;let t=Nt.querySelector(`.ys-run-item[data-run-id="${CSS.escape(e.id)}"]`);if(t){let n=document.createElement(`template`);n.innerHTML=e.html.trim();let r=n.content.firstElementChild;r&&(t.replaceWith(r),st.set(e.id,e.html))}}at=d}else{Nt.innerHTML=d,at=d,ot=p,st.clear();for(let e of s)st.set(e.id,e.html)}}function yn(e){e!==`run`&&Zt(),m=e,sn(),vn(),bn()}function bn(){m===`compose`?Q():m===`run`?Kn():$()}function xn(e,t,n){let r=de(e,t,n).toLowerCase();return u.find(e=>e.name.toLowerCase()===r)}function Sn(){return l.profiles.find(e=>e.id===G.profileId)??l.profiles[0]}function Cn(e){if(!e||e.runtime===`colab`)return{running:0,queued:0,busy:!1};let t=t=>t.host===e.host&&t.runtime===e.runtime&&(t.wslDistro||``)===(e.wslDistro||``),n=0,r=0;for(let e of f)t(e)&&(e.status===`queued`?r++:(e.status===`running`||e.status===`starting`||e.status===`exporting`)&&n++);return{running:n,queued:r,busy:n>0||r>0}}function wn(e){return e?e.runtime===`colab`?{badge:`Colab 云端超速 · 训完自动归档停机`,desc:`单包上传数据集到 Google Colab GPU，训完自动把权重/图表拉回 Mac 本地并立刻释放 VM`}:G.datasetHost?G.datasetHost===e.host?e.runtime===`wsl`?{badge:`Win→WSL 本地极速缓存`,desc:`同机从 Windows 盘增量复制到 WSL ext4，大幅加速训练 IO`}:{badge:`同机零拷贝`,desc:`无需网络传输，自动零拷贝映射 images/labels 目录`}:{badge:`跨机增量同步`,desc:`${G.datasetHost} → ${e.host}（仅传新增/变更文件，训练机自动缓存）`}:{badge:`待选择`,desc:`选好数据源和训练节点后自动规划传输策略`}:{badge:`待选择`,desc:`选好数据源和训练节点后自动规划传输策略`}}function Q(){let e=Sn(),t=G.datasetScan,n=wn(e),r=u.filter(e=>e.custom),i=de(G.family,G.tier,G.task),a=xn(G.family,G.tier,G.task),o=!e?.probe||e.probe.supportsYolo26,s=`${G.datasetPath?G.datasetPath.replace(/\/+$/,``).split(`/`).pop():`train`}-${G.customWeight?G.customWeight.name.replace(/\.pt$/i,``):i.replace(/\.pt$/i,``)}`,c=Object.entries(G.classNames).sort((e,t)=>Number(e[0])-Number(t[0])),d=G.datasetHost&&G.datasetPath?`${G.datasetHost}::${G.datasetPath}`:``,f=l.dataSources.find(e=>`${e.host}::${e.path}`===d),m=e?.probe?.gpus?.[0],h=Cn(e),g=h.busy&&G.queueMode!==`parallel`,_=G.iterateFrom,v=!!(_?.parentBestPt&&e&&e.host===_.parentHost&&e.runtime===_.parentRuntime&&(e.wslDistro||``)===(_.parentWslDistro||``));!v&&G.finetuneParent&&(G.finetuneParent=!1);let y=Et(),w=Object.keys(y).length,E=(e,t)=>`<div class="chip-inline" role="group" aria-label="${e}">
				<span class="ys-label-inline">${e}</span>
				${(t===`cache`?[[``,`默认 (关)`],[`ram`,`RAM`],[`disk`,`Disk`]]:[[``,`默认`],[`true`,`开`],[`false`,`关`]]).map(([e,n])=>`<button type="button" class="opt-chip ${G[t]===e?`active`:``}" data-set-str="${t}" data-val="${e}">${n}</button>`).join(``)}
			</div>`,re=w?Object.entries(y).map(([e,t])=>`${e}=${t}`).join(`, `):`无`,D=l.projectRoot?.recommendations?.length?`<div class="ctx-recommendations" aria-label="智能探测最新推荐">
					<span class="ctx-rec-lbl" title="来源：${x(l.projectRoot.host)} · ${x(l.projectRoot.path)}">${b(`history`)}推荐项目</span>
					${l.projectRoot.recommendations.slice(0,3).map((e,t)=>{let n=G.datasetHost===l.projectRoot.host&&G.datasetPath===e.path,r=Object.values(e.classNames||{}).slice(0,5).join(`, `),i=e.detectedTask===`mixed`||e.detectedTask===`unknown`?`hbb`:e.detectedTask,a=e.projectName===e.folderLabel?e.folderLabel:`${e.projectName}/${e.folderLabel}`;return`<button type="button" class="ctx-rec-chip ${n?`active`:``}" data-quick-rec="${t}" title="${x(e.relPath)} · ${e.labeledImages}/${e.totalImages} 图${r?` · 类别: ${r}`:``}${e.classNamesSource?` (${e.classNamesSource})`:``} · ${F(e.latestMtime)}">
								<span class="rc-task pill-task-${i}">${x(e.detectedTask)}</span>
								<span class="rc-name">${x(a)}</span>
								<small>${e.totalImages}图</small>
							</button>`}).join(``)}
					<button type="button" data-act="open-radar">全部 (${l.projectRoot.totalDatasets??l.projectRoot.recommendations.length}) ›</button>
				</div>`:``,O=`
			<button type="button" data-act="open-radar" title="自动探测最新项目、标签类型与类名">${b(`radar`)}智能探测</button>
			<button type="button" data-act="quick-pick-ds">${b(`folder`)}选文件夹</button>
			<button type="button" data-act="go-res" data-tab="datasets">${b(`database`)}管理数据集</button>
			${D}`,ie=Object.entries(ce).map(([e,t])=>`<button type="button" class="${G.preset===e?`active`:``}" data-preset="${e}" title="${t.hint}">${b(t.icon)}${t.label}</button>`).join(``),k=f?.name||G.datasetPath.split(/[\\/]/).filter(Boolean).pop()||`选择数据集`,ae=l.dataSources.map(e=>({id:e.id,name:e.name,detail:`${e.host} · ${e.path}`,active:e.id===f?.id}));!f&&d&&ae.unshift({id:``,name:`当前目录`,detail:`${G.datasetHost} · ${G.datasetPath}`,active:!0});let A=l.profiles.map(t=>{let n=t.id===e?.id,r=t.probe?.gpus?.[0],i=t.runtime===`wsl`?`WSL ${t.wslDistro||``}`.trim():t.runtime===`windows`?`Windows`:`Linux`,a=t.runtime===`colab`?`Google Colab · ${n?G.colabGpu:t.colabGpu||`A100`}`:[i,r?`${r.name} · ${Math.round(r.totalMemMB/1024)} GB`:t.host].join(` · `);return{id:t.id,name:t.name,detail:a,active:n}}),se=_&&G.finetuneParent&&v?`v${_.parentVersion} best.pt`:G.customWeight?.name||i,P=`
			<button type="button" data-act="browse-custom-weight" title="从远程目录选择 .pt 或 .yaml">${b(`folder`)}浏览文件</button>
			${G.customWeight?`<button type="button" data-act="clear-custom-weight">恢复官方权重</button>`:``}
			${r.map(e=>`<button type="button" class="${G.customWeight?.path===e.path?`active`:``}"
				data-custom-weight="${x(e.path)}" data-cw-name="${x(e.name)}">${x(e.name)} <small>${N(e.size)}</small></button>`).join(``)}`,le=e?.probe?.gpus?.length?e.probe.gpus.map(e=>[String(e.index),`GPU ${e.index} · ${e.name}`]):[[`0`,`GPU 0`]];le.push([`cpu`,`CPU`]);let ue=document.activeElement?.closest(`.ctx-slot > .ys-pick`)?.dataset.choice;q.innerHTML=`
		<div class="ys-compose">
			<!-- 版本迭代 -->
			${_?`<section class="ys-iter-banner">
							<div class="iter-head">
								<div class="iter-title">
									<span class="ver-tag lg">v${_.parentVersion} → v${_.nextVersion}</span>
									<b>正在迭代「${x(_.seriesName)}」新版本</b>
									<span class="mini-tag ok">复用同一数据集缓存 · 仅增量同步变动文件，不重复占盘</span>
								</div>
								<button type="button" class="ys-btn ghost xs" data-act="cancel-iter">✕ 改为全新任务</button>
							</div>
							<div class="iter-row">
								<label class="iter-note-wrap">
									<span>迭代备注</span>
									<input class="ys-input sm" data-bind="versionNote" value="${x(G.versionNote)}" placeholder="如：补标 30 张反光样本，epochs 调整为 150" />
								</label>
								${v?`<div class="iter-wt-seg" role="group" aria-label="权重起点">
												<button type="button" class="ld-q-opt ${G.finetuneParent?``:`active`}" data-finetune="0">原预训练 (${x(_.parentModel)})</button>
												<button type="button" class="ld-q-opt ${G.finetuneParent?`active`:``}" data-finetune="1">基于 v${_.parentVersion} best.pt 微调</button>
											</div>`:``}
							</div>
						</section>`:``}

			${ee(`01`,`数据与节点`,`<span class="preset-label">训练预设</span>
				${S(`preset`,`训练预设`,ce[G.preset]?.label??`自定义`,ie)}`)}
			<section class="ys-context-bar">
				<div class="ctx-slot">
					<div class="ctx-head">
						<span class="ctx-title">${b(`database`)}数据集</span>
						<div class="ys-chip-row">
							<button type="button" class="ys-btn ghost xs" data-act="scan-ds" title="检查样本统计和标注" ${G.datasetHost&&G.datasetPath?``:`disabled`}>${t?`重扫`:`体检`}</button>
							${t?`<button type="button" class="ys-btn ghost xs" data-act="open-preview">抽查标注</button>`:``}
							${t?`<button type="button" class="ys-btn ghost xs" data-act="toggle-classes">${_e?`收起类别 ▲`:`类别 (${c.length}) ▼`}</button>`:``}
							${S(`dataset`,`数据集操作`,`更多`,O)}
						</div>
					</div>
					${C(`pick-ds`,k,ae)}
					<div class="ctx-meta">
						${t?`<span class="mini-tag ok">${t.totalImages} 图（${t.labeledImages} 已标）</span>
								   <span class="mini-tag">${N(t.totalBytes)}</span>
								   <span class="pill pill-task-${t.detectedTask===`mixed`||t.detectedTask===`unknown`?`hbb`:t.detectedTask}">${t.detectedTask.toUpperCase()}</span>
								   ${t.classNamesSource?`<span class="mini-tag" title="自动匹配的类名文件">${x(t.classNamesSource)}</span>`:``}
								   ${t.warnings.length?`<span class="mini-tag warn" title="${x(t.warnings.join(`；`))}">${t.warnings.length} 项提示</span>`:``}`:G.datasetHost&&G.datasetPath?`<span class="ctx-path" title="${x(G.datasetPath)}">${x(G.datasetHost)} · ${x(G.datasetPath)}</span>`:`<span>在「更多」中探测项目或选择文件夹</span>`}
					</div>
				</div>

				<div class="ctx-slot">
					<div class="ctx-head">
						<span class="ctx-title">${b(`server`)}训练节点</span>
						<button type="button" class="ys-btn ghost xs" data-act="go-res" data-tab="nodes" aria-label="管理训练节点">管理</button>
					</div>
					${C(`pick-profile`,e?.name||`选择训练节点`,A)}
					<div class="ctx-meta">
						${e?.runtime===`colab`?`<div class="colab-inline-tiers" role="group" aria-label="选择 Colab 显卡档位">
										${oe.map(e=>{let t=!!B?.ineligibleGpus?.includes(e.gpu);return`<button type="button" class="colab-inline-chip ${G.colabGpu===e.gpu?`active`:``} ${t?`ineligible`:``}" data-compose-colab-gpu="${e.gpu}" title="${e.vram} · ${e.cu} · ${e.desc}${t?`（当前账号未开通该档位）`:``}">${e.gpu} ${e.name}${t?` · 未开通`:``}</button>`}).join(``)}
									</div>
									${B?.balance==null?``:`<span class="colab-cu-badge" title="当前 Google Colab 账号剩余 Compute Units">${B.balance.toFixed(1)} CU</span>`}
									${B?.driveConfigured?`<span class="mini-tag ok" title="数据集免额度上传到 Google Drive (MyDrive/yolo/)，Colab 开机后走 Google 内网几秒直拉并备份模型">Drive 中转 (${x(B.driveRootFolder||`yolo`)}/) · 0 额度上传</span>`:`<span class="mini-tag ok" title="${x(n.desc)}">训完自动归档并停机</span>`}`:e?`${m?`<span class="mini-tag gpu" title="Ultralytics ${x(e.probe?.ultralyticsVersion||`—`)}">${x(m.name)} · ${(m.totalMemMB/1024).toFixed(0)} GB</span>`:`<span class="mini-tag">未体检 GPU</span>`}
									   ${dn(e.probe?.storage)}
									   ${h.busy?`<span class="mini-tag busy">${h.running} 项训练中${h.queued?` · ${h.queued} 排`:``}</span>`:`<span class="mini-tag ok">空闲</span>`}
									   <span class="mini-tag" title="${x(n.desc)}">${n.badge}</span>`:`<span>支持 Linux / Windows / WSL 及 Google Colab 云端超速 GPU</span>`}
					</div>
				</div>

				${t&&_e?(()=>{let e=c.filter(([e])=>(t.classCounts[e]??0)===0).map(([e])=>e),n=c.some(([e])=>(t.classCounts[e]??0)>0),r=Object.keys(t.classNames||{}).sort(),i=Object.keys(G.classNames).sort(),a=r.length!==i.length||i.some(e=>G.classNames[e]!==(t.classNames||{})[e]),o=c.map(([e])=>Number(e)),s=o.some((e,t)=>e!==t);return`<div class="ctx-classes-panel">
									<div class="ds-classes-head">
										<span>编辑写入 <code>data.yaml</code> 的类别（共 <b>${c.length}</b> 类，可改名 / 增删）：</span>
										<div class="ys-chip-row">
											${e.length&&n?`<button type="button" class="ys-btn soft xs" data-act="prune-empty-cls" title="一键移除所有标注数为 0 的多余类别">清除 0 样本 (${e.length})</button>`:``}
											<button type="button" class="ys-btn soft xs" data-act="add-cls" title="新增一个类别写入 data.yaml">＋ 添加类别</button>
											${a?`<button type="button" class="ys-btn ghost xs" data-act="reset-cls" title="恢复为自动扫描识别到的全部类别">↺ 还原识别</button>`:``}
											${t.warnings.length?`<span class="mini-tag warn">${x(t.warnings[0])}</span>`:``}
										</div>
									</div>
									<div class="ds-classes">
										${c.map(([e,n])=>{let r=t.classCounts[e]??0,i=c.length>1;return`<span class="cls-pill ${r===0?`is-zero`:``}" style="--cc:${p(Number(e))}">
													<i class="cls-dot"></i>
													<span class="cls-id">${e}</span>
													<input class="cls-edit" data-cls-id="${e}" value="${x(n)}" />
													<span class="cls-cnt ${r===0?`zero`:``}">${r}</span>
													${i?`<button type="button" class="cls-del" data-del-cls="${e}" title="删除类别 ${e} (${x(n)})">×</button>`:``}
												</span>`}).join(``)}
									</div>
									${s?`<div class="cls-hint">类别 ID 存在空缺（${o.join(`, `)}），训练时将自动重排为连续 0..${c.length-1} 并过滤被删类别的框，不修改原始数据集。</div>`:``}
								</div>`})():``}
			</section>

			<div class="ys-steps-grid">
				<section class="ys-step-card">
					${ee(`02`,`模型与权重`,`<button type="button" class="ys-btn ghost xs" data-act="go-res" data-tab="hub"
						title="${x(l.modelHub.path?`${l.modelHub.host}:${l.modelHub.path}`:`管理权重目录`)}">模型库 · ${u.length} ${b(`arrow-up-right`)}</button>`)}
					<div class="ys-step-body">
						<div class="weight-paper paper-card">
							<div class="weight-scene paper-surface" aria-hidden="true"></div>
							<span class="paper-kicker">当前权重</span>
							<code>${x(se)}</code>
							<div class="paper-info">
								${_&&G.finetuneParent&&v?`<span>复用 v${_.parentVersion} 训练权重微调</span>`:G.customWeight?`<span title="${x(G.customWeight.host?`${G.customWeight.host}:${G.customWeight.path}`:G.customWeight.path)}">${x(G.customWeight.host||`远程`)} · 自定义权重</span>`:a?`<span>模型库 · <span class="ys-reading">${N(a.size)}</span></span>`:`<span>训练机自动拉取</span>`}
								${S(`weight`,`权重文件`,`更换权重`,P)}
							</div>
						</div>

						<div class="model-row">
							<span>模型系列</span>
							<div role="group" aria-label="模型系列">
								<button type="button" data-family="yolo26" aria-pressed="${G.family===`yolo26`}" title="端到端检测 · 免 NMS">YOLO26</button>
								<button type="button" data-family="yolo11" aria-pressed="${G.family===`yolo11`}" title="经典架构 · NMS">YOLO11</button>
							</div>
						</div>
						${!o&&G.family===`yolo26`?`<div class="inline-warn">⚠️ 当前所选节点的 ultralytics 版本似乎不支持 YOLO26，建议切换虚拟环境或改选 YOLO11。</div>`:``}

						<div class="model-row">
							<span>任务类型</span>
							<div role="group" aria-label="任务类型">
								${M.map(e=>{let n=t?.detectedTask===e.id,r=`${e.label} · ${e.desc}${n?`（数据集推荐）`:``}`;return`<button type="button" data-task="${e.id}" aria-pressed="${G.task===e.id}"
										class="${n?`recommended`:``}" title="${r}" aria-label="${r}">${e.short}</button>`}).join(``)}
							</div>
						</div>

						${G.task===`pose`?`<div class="pose-bar">
										<label>关键点数 K <input type="number" min="1" max="128" class="ys-input sm" data-bind="poseK" value="${G.poseKpts[0]}" /></label>
										<label>坐标维度
											<div class="chip-inline">
												<button type="button" class="opt-chip ${G.poseKpts[1]===3?`active`:``}" data-pose-dim="3">3 (x,y,vis)</button>
												<button type="button" class="opt-chip ${G.poseKpts[1]===2?`active`:``}" data-pose-dim="2">2 (x,y)</button>
											</div>
										</label>
										<label class="grow">flip_idx（可选，逗号分隔）<input class="ys-input sm mono" data-bind="flipIdxStr" value="${x(G.flipIdxStr)}" placeholder="如 0,2,1,4,3..." /></label>
									</div>`:``}

						<div class="model-row">
							<span>模型规模</span>
							<div role="group" aria-label="模型规模">
								${j.map(e=>{let t=xn(G.family,e.id,G.task),n=`${e.name} · ${e.desc} · ${t?`模型库已有`:`自动拉取`}`;return`<button type="button" data-tier="${e.id}" aria-pressed="${!G.customWeight&&G.tier===e.id}"
										title="${n}" aria-label="${n}">${e.id.toUpperCase()}</button>`}).join(``)}
							</div>
						</div>
					</div>
				</section>

				<section class="ys-step-card">
					${ee(`03`,`训练参数`,`<button type="button" class="ys-btn ghost xs" data-act="toggle-adv" aria-expanded="${ge}">
						${ge?`收起进阶 −`:w?`进阶调参 (${w}) ＋`:`进阶调参 ＋`}
					</button>`)}
					<div class="ys-step-body">
						<div class="param-rows">
							${ne(`epochs`,G.epochs)}
							${ne(`imgsz`,G.imgsz)}
							${ne(`batch`,G.batch)}
							${T(`optimizer`,`优化器`,G.optimizer,[[`auto`,`Auto`],[`MuSGD`,`MuSGD`],[`AdamW`,`AdamW`],[`SGD`,`SGD`]],G.family===`yolo26`&&G.optimizer===`auto`?`总步数 ≤ 10,000 时，Auto 使用 AdamW 并忽略 lr0。`:``)}

							${(()=>{let e=G.datasetHost&&G.datasetPath?Tt(G.datasetHost,G.datasetPath):[],t=!!(G.customValRels&&G.customValRels.length>0),n=G.datasetScan?.layout===`split_dirs`,r=G.datasetScan?.totalImages??0,i=G.customValRels?.length??0,a=r>i?r-i:0,o=!t&&(!n||G.overrideSplit),s=o&&G.splitMode===`difficulty`,c=Math.round(G.trainRatio*100),l=Math.round((1-G.trainRatio)*100);return`
							${te(`split`,`划分方式`,t?`自定义划分`:o?s?`难易三档分层`:`随机分层`:`沿用原 train/val`,`
									${n?`<button type="button" class="${!t&&!G.overrideSplit?`active`:``}" data-override-split="0">沿用原 train/val</button>`:``}
									<button type="button" class="${o&&!s?`active`:``}" data-split-mode="stratified" title="按类别分层随机划分">随机分层</button>
									<button type="button" class="${s?`active`:``}" data-split-mode="difficulty" title="简单、中等、困难三档按相同比例分层划分">难易三档分层</button>
									<button type="button" class="${t?`active`:``}" data-act="open-train-split" ${d?``:`disabled`} title="查看每张图的难度，手选验证集或加载已保存划分">自定义划分</button>`)}
							${o?T(`trainRatio`,`训练 / 验证`,G.trainRatio,[[`0.7`,`70 / 30`],[`0.8`,`80 / 20`],[`0.85`,`85 / 15`],[`0.9`,`90 / 10`]]):``}
							${s?`<div class="inline-tip">按目标数量、遮挡、小目标占比和边缘截断分为简单、中等、困难三档，各档按 <b>${c} / ${l}</b> 划分并兼顾类别均衡。可在「自定义划分」查看每张图的难度。</div>`:``}
							${t?`<div class="sp-split-inline-bar">
											${e.length?`<select class="ys-input sm" data-act="pick-train-split" style="max-width:220px;">
															<option value="">${x(G.splitPresetName?`当前：${G.splitPresetName}`:`临时自选 (${i} 张验证集)`)}</option>
															${e.map(e=>`<option value="${x(e.id)}" ${e.id===G.splitPresetId?`selected`:``}>${x(e.name)} (${e.valCount} 张验证)</option>`).join(``)}
													   </select>`:``}
											<button type="button" class="ys-btn soft xs" data-act="open-train-split">选图 / 调整划分</button>
											<button type="button" class="ys-btn ghost xs" data-act="clear-train-split">切回自动划分</button>
											<span class="pr-hint">已锁定验证集 <b>${i}</b> 张${r?` · 训练集约 <b>${a}</b> 张`:``}${G.splitPresetName?`（${x(G.splitPresetName)}）`:``}</span>
										</div>`:e.length?`<div class="sp-split-inline-bar">
												<select class="ys-input sm" data-act="pick-train-split" style="max-width:240px;">
													<option value="">快速套用已保存划分（${e.length} 份）…</option>
													${e.map(e=>`<option value="${x(e.id)}">${x(e.name)}（${e.valCount} 张验证${e.note?` · ${x(e.note)}`:``}）</option>`).join(``)}
												</select>
												<button type="button" class="ys-btn soft xs" data-act="open-train-split">查看难度分布 / 自选</button>
											</div>`:n&&!s?`<div class="inline-tip">${G.overrideSplit?`已启用「合并重划」：将合并原 <code>images/train</code> 与 <code>images/val</code> 并按 <b>${c}/${l}</b> 分层随机重分。`:`当前数据集已自带 <code>images/train</code> + <code>images/val</code>，训练将沿用原划分；点上方「随机分层」「难易三档分层」或「自定义划分」可覆盖。`}</div>`:``}`})()}

							${T(`device`,`计算设备`,G.device||`0`,le)}
							${T(`workers`,`加载进程`,G.workers,[[`0`,`0`],[`2`,`2`],[`4`,`4`],[`8`,`8`]],e?.runtime===`windows`?`Windows 建议将 Workers 设为 0 或 2`:`Linux / WSL 建议将 Workers 设为 4 或 8`)}
							${T(`export`,`训完导出`,G.exportFormat?G.exportHalf?`onnx-fp16`:`onnx`:``,[[``,`不导出`],[`onnx`,`ONNX FP32`],[`onnx-fp16`,`ONNX FP16`]])}
						</div>
					</div>
				</section>
			</div>

			${ge?`<div class="ys-card adv-drawer">
							<div class="ds-classes-head">
								<span><b>进阶调参</b>　留空的参数沿用 Ultralytics 默认值</span>
								<div class="ys-chip-row">
									${w?`<button type="button" class="ys-btn ghost xs" data-act="reset-adv">恢复默认</button>`:``}
									<button type="button" class="ys-btn ghost xs" data-act="toggle-adv" aria-expanded="true">收起进阶 −</button>
								</div>
							</div>
							<div class="adv-grid">
								<label>初始学习率 · lr0 <input type="number" step="0.001" class="ys-input sm" data-bind-opt-num="lr0" value="${G.lr0??``}" placeholder="默认 0.01" /></label>
								<label>早停 · Patience <input type="number" min="0" class="ys-input sm" data-bind-opt-num="patience" value="${G.patience??``}" placeholder="默认 100" /></label>
								<label>随机种子 · Seed <input type="number" class="ys-input sm" data-bind-opt-num="seed" value="${G.seed??``}" placeholder="默认 0" /></label>
								<label>Mosaic <input type="number" step="0.1" min="0" max="1" class="ys-input sm" data-bind-opt-num="mosaic" value="${G.mosaic??``}" placeholder="默认 1.0" /></label>
								<label>Close Mosaic <input type="number" min="0" class="ys-input sm" data-bind-opt-num="closeMosaic" value="${G.closeMosaic??``}" placeholder="默认 10" /></label>
								<label>Mixup <input type="number" step="0.05" min="0" max="1" class="ys-input sm" data-bind-opt-num="mixup" value="${G.mixup??``}" placeholder="默认 0.0" /></label>
								<label>旋转 · Degrees <input type="number" step="5" min="0" max="180" class="ys-input sm" data-bind-opt-num="degrees" value="${G.degrees??``}" placeholder="默认 0.0" /></label>
								<label>水平翻转 · FlipLR <input type="number" step="0.1" min="0" max="1" class="ys-input sm" data-bind-opt-num="fliplr" value="${G.fliplr??``}" placeholder="默认 0.5" /></label>
								<label>垂直翻转 · FlipUD <input type="number" step="0.1" min="0" max="1" class="ys-input sm" data-bind-opt-num="flipud" value="${G.flipud??``}" placeholder="默认 0.0" /></label>
							</div>
							<div class="adv-toggles">
								${E(`AMP`,`amp`)}
								${E(`cos_lr`,`cosLr`)}
								${G.family===`yolo26`?E(`end2end`,`end2end`):``}
								${E(`缓存`,`cache`)}
							</div>
							<label class="ys-field">
								<span>额外 Ultralytics 透传参数（每行一个 key=value）</span>
								<textarea class="ys-input mono" rows="2" data-bind="extraParams" placeholder="留空不传，例如 weight_decay=0.0005">${x(G.extraParams)}</textarea>
							</label>
							<div class="inline-tip">当前进阶覆写：<code>${x(re)}</code></div>
						</div>`:``}

			<!-- 仿 macOS Dock 自动隐藏启动坞：平时完全收起只留底部极细隐形感应线，鼠标移到工作区下方平滑钻出（远离屏幕最底边，不触发系统 Dock） -->
			<div class="ys-dock-zone ${xe?`pinned`:``} ${be?`launching`:``}">
				<div class="ys-dock-sensor" aria-hidden="true">
					<span class="ys-dock-bar"></span>
				</div>
				<div class="ys-launch-dock">
					<div class="ld-left">
						<label class="ld-name-wrap">
							<span>任务名称</span>
							<input class="ys-input" data-bind="name" value="${x(G.name)}" placeholder="${x(s)}" />
						</label>
						<div class="ld-progress" hidden>
							<div class="ld-prog-text">准备中…</div>
							<div class="ld-prog-bar"><i></i></div>
						</div>
					</div>
					<div class="ld-right">
						${h.busy?`<div class="ld-queue-bar" title="同台设备默认按序排队接力，避免爆显存；也可以强制并行">
										<span class="ld-q-info">${h.running} 训${h.queued?` · ${h.queued} 排`:``}</span>
										<div class="ld-q-seg" role="group" aria-label="执行方式">
											<button type="button" class="ld-q-opt ${G.queueMode===`parallel`?``:`active`}" data-queue-mode="queue">排队接力</button>
											<button type="button" class="ld-q-opt ${G.queueMode===`parallel`?`active`:``}" data-queue-mode="parallel">立即并行</button>
										</div>
									</div>`:``}
						<button type="button" class="ys-btn ghost xs dock-pin-btn ${xe?`active`:``}" data-act="toggle-dock-pin" title="${xe?`取消固定，鼠标离开后自动收起`:`固定展开启动栏`}">${xe?`已固定`:`固定`}</button>
						<button type="button" class="ys-btn launch-btn ${g?`is-queue`:``}" data-act="start-run" ${be?`disabled`:``}>
							${g?`加入训练队列 (#${h.queued+1})${_?` · v${_.nextVersion}`:``}`:h.busy?`立即并行启动${_?` v${_.nextVersion}`:``}`:_?`启动 v${_.nextVersion} 迭代训练`:`开始后台训练`}
						</button>
					</div>
				</div>
			</div>
		</div>`,En(s),ue&&q.querySelector(`[data-choice="${ue}"] .pick-toggle`)?.focus({preventScroll:!0})}function Tn(e,t,n=!0){let r=wt(G.datasetHost,G.datasetPath)!==wt(e,t);xt++,G.datasetHost=e,G.datasetPath=t,r&&(G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``),R.lastDataset={host:e,path:t},R.datasetHost=e,ie.set(R);let i=Ce.get(`${e}::${t}`);i?(G.datasetScan=i,G.classNames={...i.classNames},(i.detectedTask===`hbb`||i.detectedTask===`obb`||i.detectedTask===`seg`||i.detectedTask===`pose`)&&(G.task=i.detectedTask),i.poseKpts&&(G.poseKpts=i.poseKpts),Q()):(G.datasetScan=null,Q(),n&&e&&t&&Dn())}function En(t){let n=q.querySelector(`.weight-paper`),r=n.querySelector(`.weight-scene`);r.append(Pt.content.cloneNode(!0)),e(n),Ft.disconnect(),Ft.observe(r),q.querySelectorAll(`[data-preset]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.preset;G.preset=t,Object.assign(G,ce[t].patch),Q()})}),q.querySelectorAll(`[data-act="pick-ds"]`).forEach(e=>{e.addEventListener(`click`,()=>{if(e.classList.contains(`active`))return;let t=l.dataSources.find(t=>t.id===e.value);t&&Tn(t.host,t.path,!0)})}),q.querySelectorAll(`[data-act="pick-profile"]`).forEach(e=>{e.addEventListener(`click`,()=>{if(e.classList.contains(`active`))return;G.profileId=e.value,R.lastProfileId=e.value,ie.set(R);let t=Sn();t&&tn(t),t?.runtime===`colab`&&!B&&rn(!0),Q()})}),q.querySelectorAll(`[data-compose-colab-gpu]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.composeColabGpu;G.colabGpu=t,Q()})}),q.querySelectorAll(`[data-bind]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.bind;t===`poseK`?G.poseKpts=[Math.max(1,Number(e.value)||17),G.poseKpts[1]]:G[t]=e.value.trim()})}),q.querySelectorAll(`[data-bind-num]`).forEach(e=>{e.addEventListener(`focus`,()=>e.select()),e.addEventListener(`keydown`,t=>{t.key===`Enter`&&e.blur()}),e.addEventListener(`change`,()=>{let t=e.dataset.bindNum,n=t===`batch`&&!e.value&&!e.validity.badInput?-1:e.valueAsNumber;if(!Number.isFinite(n)||!e.validity.valid||n===0){e.value=G[t]===-1?``:String(G[t]),X(`${e.getAttribute(`aria-label`)}无效，已恢复原值`,`err`);return}G[t]=n,n===-1&&(e.value=``),G.preset=``;let r=q.querySelector(`[data-choice="preset"] .pick-toggle`);r.querySelector(`span`).textContent=`自定义`,r.setAttribute(`aria-label`,`训练预设，自定义`),q.querySelector(`[data-preset].active`)?.classList.remove(`active`),q.querySelectorAll(`[data-set="${t}"]`).forEach(e=>{e.classList.toggle(`active`,Number(e.dataset.val)===n)})})}),q.querySelectorAll(`[data-bind-opt-num]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.bindOptNum,n=e.value.trim();if(n===``)G[t]=null;else{let e=Number(n);Number.isFinite(e)&&(G[t]=e)}G.preset=``,Q()})}),q.querySelector(`[data-act="reset-adv"]`)?.addEventListener(`click`,()=>{Object.assign(G,se),Q()}),q.querySelectorAll(`.cls-edit`).forEach(e=>{e.addEventListener(`input`,()=>{let t=e.dataset.clsId;G.classNames[t]=e.value}),e.addEventListener(`change`,()=>{let t=e.dataset.clsId,n=e.value.trim()||`class_${t}`;G.classNames[t]=n,e.value=n})}),q.querySelectorAll(`[data-del-cls]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.delCls;if(Object.keys(G.classNames).length<=1)return X(`至少保留 1 个类别`,`err`);let n=G.datasetScan?.classCounts[t]??0,r=G.classNames[t]||`class_${t}`;n>0&&!confirm(`类别 ${t} (${r}) 在标注中有 ${n} 个框。\n删除后训练时会自动过滤这些框（不修改原始文件），确认删除？`)||(delete G.classNames[t],Q())})}),q.querySelector(`[data-act="prune-empty-cls"]`)?.addEventListener(`click`,()=>{let e=G.datasetScan?.classCounts??{},t=Object.entries(G.classNames).filter(([t])=>(e[t]??0)>0);if(!t.length)return X(`当前全部类别标注数均为 0，请至少保留 1 个类别`,`err`);let n=Object.keys(G.classNames).length-t.length;G.classNames=Object.fromEntries(t),X(`已移除 ${n} 个 0 样本类别，当前保留 ${t.length} 类 ✓`,`ok`),Q()}),q.querySelector(`[data-act="add-cls"]`)?.addEventListener(`click`,()=>{let e=new Set(Object.keys(G.classNames).map(e=>Number(e)).filter(Number.isFinite)),t=0;for(;e.has(t);)t++;let n=String(t);G.classNames[n]=`class_${t}`,Q();let r=q.querySelector(`.cls-edit[data-cls-id="${n}"]`);r&&(r.focus(),r.select())}),q.querySelector(`[data-act="reset-cls"]`)?.addEventListener(`click`,()=>{G.datasetScan&&(G.classNames={...G.datasetScan.classNames},X(`已还原为自动扫描识别到的全部类别`,`info`),Q())}),q.querySelectorAll(`[data-family]`).forEach(e=>{e.addEventListener(`click`,()=>{G.family=e.dataset.family,G.customWeight=null,Q()})}),q.querySelectorAll(`[data-task]`).forEach(e=>{e.addEventListener(`click`,()=>{G.task=e.dataset.task,G.customWeight=null,Q()})}),q.querySelectorAll(`[data-tier]`).forEach(e=>{e.addEventListener(`click`,()=>{G.tier=e.dataset.tier,G.customWeight=null,Q()})}),q.querySelectorAll(`[data-custom-weight]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.customWeight;G.customWeight?.path===t?G.customWeight=null:G.customWeight={source:`hub`,name:e.dataset.cwName,host:l.modelHub.host,path:t},Q()})}),q.querySelector(`[data-act="clear-custom-weight"]`)?.addEventListener(`click`,()=>{G.customWeight=null,Q()}),q.querySelector(`[data-act="browse-custom-weight"]`)?.addEventListener(`click`,()=>{let e=G.customWeight?.host||l.modelHub.host||Sn()?.host||Ue();rr({title:`选择远程预训练权重文件 (.pt / .yaml)`,host:e,initialPath:G.customWeight?.path?a(G.customWeight.path):l.modelHub.path||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!1,mode:`file`,fileFilter:/\.(pt|pth|yaml|yml|onnx)$/i,onSelect:(e,t)=>{let n=t.replace(/[\\/]+$/,``).split(/[\\/]/).pop()||`custom.pt`;G.customWeight={source:`hub`,name:n,host:e,path:t},G.finetuneParent=!1,X(`已选用权重文件「${n}」`,`ok`),Q()}})}),q.querySelectorAll(`[data-pose-dim]`).forEach(e=>{e.addEventListener(`click`,()=>{G.poseKpts=[G.poseKpts[0],Number(e.dataset.poseDim)],Q()})}),q.querySelectorAll(`[data-override-split]`).forEach(e=>{e.addEventListener(`click`,()=>{G.overrideSplit=e.dataset.overrideSplit===`1`,G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,Q()})}),q.querySelectorAll(`[data-split-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.splitMode===`difficulty`?`difficulty`:`stratified`;G.splitMode=t,G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,G.datasetScan?.layout===`split_dirs`&&(G.overrideSplit=!0),Q()})}),q.querySelectorAll(`[data-set]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.set;G[t]=Number(e.dataset.val),t===`trainRatio`&&(G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,G.datasetScan?.layout===`split_dirs`&&(G.overrideSplit=!0)),G.preset=``,Q()})}),q.querySelectorAll(`[data-act="open-train-split"]`).forEach(e=>{e.addEventListener(`click`,()=>{if(!G.datasetHost||!G.datasetPath)return X(`请先选择数据集`,`err`);ar({mode:`train_split`,host:G.datasetHost,path:G.datasetPath,task:G.task,classNames:G.classNames,poseKpts:G.poseKpts,trainRatio:G.trainRatio,initialValRels:G.customValRels??[],initialSplitId:G.splitPresetId,onApply:({valRels:e,splitId:t,splitName:n})=>{G.customValRels=e.length?e:null,G.splitPresetId=t,G.splitPresetName=n,Q(),X(e.length?`已应用自定义划分（验证集 ${e.length} 张${n?` · ${n}`:``}）`:`已返回自动划分`,`ok`)}})})}),q.querySelector(`[data-act="pick-train-split"]`)?.addEventListener(`change`,e=>{let t=e.target.value;if(!t)return;let n=(l.datasetSplits||[]).find(e=>e.id===t);n&&(G.customValRels=[...n.valRels],G.splitPresetId=n.id,G.splitPresetName=n.name,Q(),X(`已套用划分「${n.name}」（验证集 ${n.valRels.length} 张）`,`ok`))}),q.querySelector(`[data-act="clear-train-split"]`)?.addEventListener(`click`,()=>{G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,Q(),X(`已切回自动划分`,`info`)}),q.querySelectorAll(`[data-set-str]`).forEach(e=>{e.addEventListener(`click`,()=>{G[e.dataset.setStr]=e.dataset.val,Q()})}),q.querySelectorAll(`[data-export]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.export;G.exportFormat=t?`onnx`:``,G.exportHalf=t===`onnx-fp16`,Q()})}),q.querySelectorAll(`[data-act="toggle-adv"]`).forEach(e=>{e.addEventListener(`click`,()=>{ge=!ge,Q();let e=ge?`.adv-drawer`:`[data-act="toggle-adv"]`;q.querySelector(e)?.scrollIntoView({block:`nearest`})})}),q.querySelector(`[data-act="toggle-classes"]`)?.addEventListener(`click`,()=>{_e=!_e,Q()}),q.querySelectorAll(`[data-act="go-res"]`).forEach(e=>{e.addEventListener(`click`,()=>cn(e.dataset.tab||`datasets`))}),q.querySelectorAll(`[data-act="open-radar"]`).forEach(e=>{e.addEventListener(`click`,()=>nr())}),q.querySelectorAll(`[data-quick-rec]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=l.projectRoot,n=t?.recommendations?.[Number(e.dataset.quickRec)];t&&n&&tr(t.host,n)})});function i(){let e=G.datasetHost||Ue();rr({title:`快速选择数据集文件夹`,host:e,initialPath:(G.datasetPath?a(G.datasetPath):``)||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:async(e,t)=>{let n=await Ge(e,t);X(`已选中并记住数据集「${n.name}」`,`ok`),Tn(n.host,n.path,!0)}})}q.querySelectorAll(`[data-act="quick-pick-ds"]`).forEach(e=>e.addEventListener(`click`,i)),q.querySelector(`[data-act="scan-ds"]`)?.addEventListener(`click`,()=>Dn()),q.querySelector(`[data-act="open-preview"]`)?.addEventListener(`click`,async()=>{G.datasetScan&&!G.datasetScan.samples.length&&await Dn(),or()}),q.querySelector(`[data-act="cancel-iter"]`)?.addEventListener(`click`,()=>{G.iterateFrom=null,G.versionNote=``,G.finetuneParent=!1,Q()}),q.querySelectorAll(`[data-finetune]`).forEach(e=>{e.addEventListener(`click`,()=>{G.finetuneParent=e.dataset.finetune===`1`,Q()})}),q.querySelectorAll(`[data-queue-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{G.queueMode=e.dataset.queueMode===`parallel`?`parallel`:`queue`,Q()})}),q.querySelector(`[data-act="toggle-dock-pin"]`)?.addEventListener(`click`,()=>{xe=!xe,Q()});let o=q.querySelector(`.ys-dock-zone`);if(o){let e=0,t=()=>{clearTimeout(e),o.classList.add(`open`)};o.querySelector(`.ys-dock-sensor`)?.addEventListener(`mouseenter`,t),o.querySelector(`.ys-launch-dock`)?.addEventListener(`mouseenter`,t),o.addEventListener(`mouseleave`,()=>{clearTimeout(e),e=window.setTimeout(()=>{!o.matches(`:hover`)&&!o.matches(`:focus-within`)&&!xe&&!be&&o.classList.remove(`open`)},280)})}q.querySelector(`[data-act="start-run"]`)?.addEventListener(`click`,()=>On(t))}async function Dn(e){if(!G.datasetHost||!G.datasetPath)return X(`请先选择数据集（点「选文件夹」即可快速添加）`,`err`);let t=++xt,n=G.datasetHost,r=G.datasetPath;Z(`busy`,`正在检查数据集…`),X(`正在扫描图片与 .txt 标签…`,`info`);try{let i=await s.scanDataset(n,r);if(we.delete(wt(n,r)),we.delete(wt(n,i.path)),Ce.set(`${n}::${i.path}`,i),Ce.set(`${n}::${r}`,i),await Ge(n,i.path,void 0,i),t!==xt||G.datasetHost!==n||G.datasetPath!==r)return;G.datasetScan=i,G.datasetPath=i.path;let a=!!e?.preserveConfig;(!a||!Object.keys(G.classNames).length)&&(G.classNames={...i.classNames}),!a&&(i.detectedTask===`hbb`||i.detectedTask===`obb`||i.detectedTask===`seg`||i.detectedTask===`pose`)&&(G.task=i.detectedTask),i.poseKpts&&!e?.preservePoseKpts&&(G.poseKpts=i.poseKpts),Z(`happy`,`扫描完成！共 ${i.totalImages} 张图，识别为 ${i.detectedTask.toUpperCase()}`),X(`体检完成并已记住：${i.totalImages} 张图 · ${Object.keys(i.classNames).length} 个类别`,`ok`),Q()}catch(e){if(t!==xt)return;Z(`err`,`扫描失败`),X(e instanceof Error?e.message:String(e),`err`)}}async function On(e){let t=Sn();if(!t)return X(`请先在「计算节点」里添加至少一台训练机`,`err`);if(!G.datasetHost||!G.datasetPath)return X(`请先选择数据集主机与目录`,`err`);if(!G.datasetScan&&(await Dn(),!G.datasetScan)||be)return;be=!0;let n=q.querySelector(`.ld-progress`),r=q.querySelector(`.ld-prog-text`),i=q.querySelector(`.ld-prog-bar i`),a=q.querySelector(`[data-act="start-run"]`),o=q.querySelector(`.ys-dock-zone`);a&&(a.disabled=!0),n&&(n.hidden=!1),o&&o.classList.add(`launching`,`open`),Z(`busy`,`准备同步并脱离启动训练…`);let c={epochs:G.epochs,imgsz:G.imgsz,batch:G.batch,workers:G.workers,...Et()};G.optimizer&&G.optimizer!==`auto`&&(c.optimizer=G.optimizer),G.device&&(c.device=G.device);let u=de(G.family,G.tier,G.task),d=xn(G.family,G.tier,G.task),p=G.iterateFrom,m=!!(p?.parentBestPt&&t.host===p.parentHost&&t.runtime===p.parentRuntime&&(t.wslDistro||``)===(p.parentWslDistro||``)),h=p&&G.finetuneParent&&m&&p.parentBestPt?{source:`remote_run`,name:`v${p.parentVersion}_best.pt`,path:p.parentBestPt}:G.customWeight?{source:G.customWeight.source,name:G.customWeight.name,host:G.customWeight.host,path:G.customWeight.path}:d?{source:`hub`,name:d.name,host:l.modelHub.host,path:d.path}:{source:`official`,name:u},g=G.task===`pose`&&G.flipIdxStr.trim()?G.flipIdxStr.split(/[,，\s]+/).map(e=>e.trim()).filter(Boolean).map(e=>Number(e)).filter(e=>Number.isInteger(e)):null,_=(G.name||p?.seriesName||e).trim(),v={name:_,seriesId:p?.seriesId,seriesName:p?.seriesName||_,parentRunId:p?.parentRunId??null,versionNote:G.versionNote.trim()||void 0,profileId:t.id,datasetHost:G.datasetHost,datasetPath:G.datasetPath,datasetLayout:G.datasetScan?.layout??`flat`,overrideSplit:G.overrideSplit,splitMode:G.splitMode,trainRatio:G.trainRatio,seed:G.seed??42,customValRels:G.customValRels&&G.customValRels.length?G.customValRels:null,splitPresetId:G.splitPresetId,splitPresetName:G.splitPresetName||null,family:G.family,task:G.task,modelLabel:h.name,weight:h,classNames:Object.fromEntries(Object.entries(G.classNames).map(([e,t])=>[e,t.trim()||`class_${e}`])),kptShape:G.task===`pose`?G.poseKpts:null,flipIdx:g,params:c,exportFormat:G.exportFormat,exportHalf:G.exportHalf,queueMode:G.queueMode,colabGpu:t.runtime===`colab`?G.colabGpu:void 0};try{let e=``,t=await s.startRun(v,t=>{if(t.stage===`started`&&t.message&&(e=t.message),r&&t.message&&(r.textContent=t.message),i){let e=t.bytesTotal&&t.bytesTotal>0?Math.min(95,Math.round((t.bytesDone??0)/t.bytesTotal*80)+10):t.stage===`checking`?12:t.stage===`syncing_weights`?30:t.stage===`syncing_dataset`?60:t.stage===`writing_job`?85:t.stage===`launching`?94:100;i.style.width=`${e}%`}});f=[t,...f.filter(e=>e.runId!==t.runId)],an();let n=t.status===`queued`;X(e||(n?`已加入训练队列（第 #${t.queuePosition??1} 位），前序任务完成后将自动接力训练 ✨`:`训练已在远程后台启动！现在关闭网页或 Mac 也不会中断 ✨`),`ok`),Z(`happy`,n?`已入队排在第 #${t.queuePosition??1} 位，训完自动接力 📋`:`已经脱离 Mac 在后台开训啦 🚀`),G.queueMode=`queue`,G.iterateFrom=null,G.versionNote=``,G.finetuneParent=!1,be=!1,Rn(t.runId)}catch(e){be=!1,a&&(a.disabled=!1),o&&o.classList.remove(`launching`);let t=e instanceof Error?e.message:String(e);r&&(r.textContent=`❌ 启动失败：${t}`),i&&(i.style.width=`0%`),Z(`err`,`训练启动失败`),X(t,`err`)}}function kn(e){return e===`queued`?`queued`:L(e).active?`active`:`ended:${e}`}function An(e){if(!e||!e.epochs.length)return`empty`;let t=e.epochs.length;return`${t}:${e.epochs[t-1]}:${e.series[`metrics/mAP50(B)`]?.[t-1]??e.series[`metrics/mAP50(M)`]?.[t-1]??``}:${e.series[`train/box_loss`]?.[t-1]??``}`}function jn(e){return e?`${e.weights.map(e=>`${e.name}:${e.size}:${e.mtime}`).join(`|`)}##${e.images.map(e=>`${e.name}:${e.size}:${e.mtime}`).join(`|`)}`:`none`}function Mn(e){if(!e)return[null,null];let t=null,n=null;for(let r=e.length-1;r>=0;r--){let i=e[r];if(typeof i==`number`&&Number.isFinite(i)){if(t===null)t=i;else{n=i;break}}}return[t,n]}function Nn(e,t){let n=e?.curves?.series;if(n){for(let e of t)if(n[e]){let t=Mn(n[e]);if(t[0]!==null)return t}}let r=e?.state?.metrics??{};for(let e of t){let t=r[e];if(typeof t==`number`&&Number.isFinite(t))return[t,null]}return[null,null]}function Pn(e,t){for(let n of t)if(e[n]?.length)return e[n];return null}function Fn(e,t){let n=e?.curves,r=n?.series??{},i=Pn(r,[`metrics/mAP50(B)`,`metrics/mAP50(M)`,`metrics/mAP50(P)`]),a=Pn(r,[`metrics/mAP50-95(B)`,`metrics/mAP50-95(M)`,`metrics/mAP50-95(P)`]),o=Pn(r,[`metrics/precision(B)`,`metrics/precision(M)`,`metrics/precision(P)`]),s=Pn(r,[`metrics/recall(B)`,`metrics/recall(M)`,`metrics/recall(P)`]),c=n?.epochs??[],l=c.length,u=-1,d=-1,f=t.bestMap50,p=t.bestMap5095,m=null,h=null,g=(e,t)=>{let n=e?.[t];return typeof n==`number`&&Number.isFinite(n)?n:null};for(let e=0;e<l;e++){let t=g(i,e),n=g(a,e),r=g(o,e),c=g(s,e);if(t!=null&&(f==null||t>f)&&(f=t),n!=null&&(p==null||n>p)&&(p=n),r!=null&&(m==null||r>m)&&(m=r),c!=null&&(h==null||c>h)&&(h=c),t!=null||n!=null){let r=.1*(t??0)+.9*(n??0);r>=d&&(d=r,u=e)}}let _={peakM50:f,peakM5095:p,peakPrec:m,peakRec:h};if(u<0)return{..._,bestPt:null};let v=c[u],y=t.totalEpochs>0?Math.min(v,t.totalEpochs):v,b=g(o,u),x=g(s,u);return{..._,bestPt:{epoch:y,m50:g(i,u),m5095:g(a,u),prec:b,rec:x,f1:b!=null&&x!=null&&b+x>0?2*b*x/(b+x):null}}}function In(e,t){return e!=null&&Number.isFinite(e)?`${(e*100).toFixed(2)}%`:t}function Ln(e,t,n){let[r,i]=Nn(t,[`metrics/mAP50(B)`,`metrics/mAP50(M)`,`metrics/mAP50(P)`]),[a,o]=Nn(t,[`metrics/mAP50-95(B)`,`metrics/mAP50-95(M)`,`metrics/mAP50-95(P)`]),[s]=Nn(t,[`metrics/precision(B)`,`metrics/precision(M)`,`metrics/precision(P)`]),[c]=Nn(t,[`metrics/recall(B)`,`metrics/recall(M)`,`metrics/recall(P)`]),[l]=Nn(t,[`train/box_loss`]),[u]=Nn(t,[`train/cls_loss`]),[d]=Nn(t,[`train/dfl_loss`]),[f]=Nn(t,[`lr/pg0`]),{peakM50:p,peakM5095:m,peakPrec:h,peakRec:g,bestPt:_}=n,v=s!=null&&c!=null&&s+c>0?2*s*c/(s+c):null,y=e=>e==null?`—`:`${(e*100).toFixed(2)}%`,b=e=>e==null?`—`:`${(e*100).toFixed(1)}%`,x=(e,t)=>{if(e==null||t==null)return``;let n=(e-t)*100;return Math.abs(n)<.01?``:`<em class="hud-delta ${n>0?`up`:`dn`}">${n>0?`▲`:`▼`}<span class="ys-reading">${Math.abs(n).toFixed(2)}%</span></em>`},ee=(e,t,n,r,i)=>`
			<div class="hud-tile" title="${_?`估算 best.pt（第 ${_.epoch} 轮）${e} ${y(i??null)}`:``}">
				<div class="hud-head">历史最高 ${e}</div>
				<b class="hud-val">${y(t)}</b>
				<div class="hud-live"><span>实时</span><b>${y(n)}</b>${x(n,r)}</div>
			</div>`,S=`分别统计精确率和召回率的峰值，可能来自不同轮次。`+(_?`估算 best.pt（第 ${_.epoch} 轮）P ${b(_.prec)} · R ${b(_.rec)} · F1 ${b(_.f1)}`:``);return`
			${ee(`mAP50`,p,r,i,_?.m50)}
			${ee(`mAP50-95`,m,a,o,_?.m5095)}
			<div class="hud-tile" title="${S}">
				<div class="hud-head">历史最高 精确率 / 召回率</div>
				<div class="hud-pair">
					<span>P <b>${b(h)}</b></span>
					<span>R <b>${b(g)}</b></span>
				</div>
				<div class="hud-live">
					<span>实时</span><b>${b(s)} / ${b(c)}</b>
					${v==null?``:`<em class="hud-f1">F1 <span class="ys-reading">${b(v)}</span></em>`}
				</div>
			</div>
			<div class="hud-tile">
				<div class="hud-head"><span>训练损失</span>${f==null?``:`<em class="hud-lr">lr <span class="ys-reading">${f.toExponential(1)}</span></em>`}</div>
				<div class="hud-loss-row">
					<span>Box <b>${l==null?`—`:l.toFixed(3)}</b></span>
					<span>Cls <b>${u==null?`—`:u.toFixed(3)}</b></span>
					<span>DFL <b>${d==null?`—`:d.toFixed(3)}</b></span>
				</div>
				<span class="hud-sub">${_?`估算 best.pt <b>E${_.epoch}</b> · `:``}开始 ${le(e.startedAt??e.createdAt)}</span>
			</div>
		`}async function Rn(e){Zt();let t=z;$e=new AbortController,w=e;let n=ke.get(e),r=f.find(t=>t.runId===e),i=n?.detail?.summary,a=!!(r&&i&&r.status!==i.status);D=n?.detail??null,gt=null,m=`run`,_t=null,yt=``,bt=``,sn(),vn(),Kn();let o=r??i,s=!o||L(o.status).active,c=!!(o?.runtime===`colab`&&(o.colabCleanupPending||o.colabSession&&!o.colabStoppedAt)),l=n?Date.now()-n.fetchedAt:1/0;if(!n||a||c||s&&l>3500){let e=!n||a||!n.detail.artifacts;await zn(e,e?{needArtifacts:!0,needYaml:!0,needJob:!0}:void 0,t)}t===z&&w===e&&m===`run`&&Qt(t)}async function zn(e,t,n=z){if(!w||n!==z||!e&&tt!==0)return;let r=w,i=n,a=++et;tt=a;let o=ke.get(r),c=(D?.summary.runId===r?D:o?.detail)??null,l=c?.summary.status??f.find(e=>e.runId===r)?.status,u=!!(c?.job&&Object.keys(c.job).length>0),d=e||!!t?.needJob||!u,p=o?.artifactsAt?Date.now()-o.artifactsAt:1/0,h=e||!!t?.needArtifacts||!c?.artifacts||O===`artifacts`&&p>15e3,g={csv:!0,artifacts:h,yaml:e||!!t?.needYaml||O===`config`&&!c?.dataYaml,job:d,csvSig:(e?``:c?.csvSig||``)||void 0,signal:$e?.signal};try{let e=await s.getRun(r,g);if(!e?.summary?.runId||i!==z||w!==r)return;let t={...e,job:e.job&&Object.keys(e.job).length>0?e.job:c?.job??{},curves:e.curvesUnchanged||e.curves==null&&c?.curves?c?.curves??null:e.curves,csvSig:e.csvSig||c?.csvSig||``,artifacts:e.artifacts==null?c?.artifacts??null:e.artifacts,dataYaml:e.dataYaml!=null&&e.dataYaml!==``?e.dataYaml:c?.dataYaml??``},n=!!(l&&l!==t.summary.status),u=!L(t.summary.status).active;if(Fe(r,t,h?Date.now():o?.artifactsAt),n&&Le(!0),D=t,f=f.map(e=>e.runId===t.summary.runId?t.summary:e),n&&s.listRuns(!1,``,!0).then(e=>{f=e,vn(),an()}).catch(()=>{}),vn(),m===`run`){let e=kn(t.summary.status);_t===r&&vt===e&&q.querySelector(`.ys-monitor`)?Vn(t):Kn()}if(Z(L(t.summary.status).active?`busy`:t.summary.status===`done`?`happy`:`idle`),n&&u&&!h){tt===a&&(tt=0),await zn(!0,{needArtifacts:!0,needYaml:!0,needJob:!1},i);return}(n||u)&&Qt(i)}catch(t){if(t instanceof DOMException&&t.name===`AbortError`||i!==z)return;e&&X(t instanceof Error?t.message:String(t),`err`)}finally{tt===a&&(tt=0)}}function Bn(e,t,n){let r=L(e.status).active?` · 剩余 <b>${P(e.etaSec)}</b>`:``;return`轮次 <b>${t} / ${x(e.totalEpochs)} (${n}%)</b>${r}`}function Vn(e){let t=e.summary,n=t.totalEpochs>0?Math.min(Math.max(0,t.epoch),t.totalEpochs):Math.max(0,t.epoch),r=t.totalEpochs>0?Math.min(100,Math.round(n/t.totalEpochs*100)):0,i=q.querySelector(`.rm-prog-fill`),a=q.querySelector(`.rm-ep-txt`);i&&(i.style.width=`${r}%`),a&&(a.innerHTML=Bn(t,n,r));let o=Fn(e,t),s=q.querySelector(`.rm-metrics-hud`);s&&(s.innerHTML=Ln(t,e,o));let c=q.querySelector(`.rm-vb-pill.active .rm-vb-score`);c&&(c.textContent=In(o.peakM5095,L(t.status).label)),t.runtime===`colab`&&Hn();let l=q.querySelector(`.rm-art-count`);l&&e.artifacts&&(l.textContent=`(${e.artifacts.weights.length+e.artifacts.images.length})`);let u=q.querySelector(`.rm-body`);if(u){if(O===`curves`){let t=An(e.curves);t!==yt&&(yt=t,qn(u))}else if(O===`artifacts`){let n=jn(e.artifacts);n!==bt&&(bt=n,Yn(u,t.runId))}}}function Hn(){let e=q.querySelector(`.ys-telemetry`);if(!e)return;let t=D?.summary??f.find(e=>e.runId===w);if(t?.runtime===`colab`){let n=D?.colabGpu;if(!L(t.status).active){let n=t.colabArchived?`已拉回 Mac 本地归档`:t.colabCleanupPending?`⏳ 正在归档并释放云端 VM…`:t.colabArchiveError?`⚠️ 归档失败（${x(t.colabArchiveError)}）`:`⚠️ 尚未归档到本地`,r=t.colabStoppedAt?`<span class="tc-sub">云端 VM 已确认释放，停止计费</span>`:t.colabSession?`<span class="tc-sub" style="color:var(--ys-warn);font-weight:600">⚠️ 云端 VM 释放未确认（请立即检查或重试，避免继续扣费）</span><button type="button" class="ys-btn warn xs" data-act="colab-retry-finalize">重试归档与释放 VM</button>`:`<span class="tc-sub">已结束</span>`;e.innerHTML=`<div class="tel-chip gpu"><span>Google Colab · ${x(t.colabGpuName||t.colabGpu||`GPU`)}</span><b>${n}</b>${t.driveBackupPath?`<span class="tc-sub">Drive 已备份 (${x(t.driveBackupPath)})</span>`:``}${r}</div>`,e.querySelector(`[data-act="colab-retry-finalize"]`)?.addEventListener(`click`,async e=>{let n=e.currentTarget;n.disabled=!0,n.textContent=`正在重试…`;try{let e=await s.retryColabFinalize(t.runId);D=e,Fe(t.runId,e,Date.now()),Le(!0),f=f.map(n=>n.runId===t.runId?e.summary:n),vn(),Kn(),X(e.summary.colabStoppedAt?`已确认释放 Colab VM`+(e.summary.colabArchived?`并完成本地归档 ✓`:`（云端归档失败，可检查 Drive 备份）`):`仍未确认 Colab VM 释放，请稍后再试或在 Colab 面板手动释放`,e.summary.colabStoppedAt?`ok`:`err`)}catch(e){n.disabled=!1,n.textContent=`重试归档与释放 VM`,X(e instanceof Error?e.message:String(e),`err`)}});return}e.innerHTML=n?`<div class="tel-chip gpu">
						<span class="tc-k">Colab · ${x(n.name||t.colabGpu||`GPU`)}</span>
						${n.util==null?``:`<b>${Math.round(n.util)}%</b>`}
						<span class="tc-sub ys-reading">${n.memUsed!=null&&n.memTotal!=null?`${(n.memUsed/1024).toFixed(1)}/${(n.memTotal/1024).toFixed(1)} GB`:n.memTotal==null?``:`${(n.memTotal/1024).toFixed(0)} GB`}</span>
						${n.temp==null?``:`<span class="tc-temp ys-reading ${n.temp>80?`hot`:``}">${Math.round(n.temp)}°C</span>`}
						${n.power==null?``:`<span class="tc-sub ys-reading">${Math.round(n.power)}W</span>`}
					</div>
					<div class="tel-chip"><span>训完自动拉回 Mac 本地并立刻停机释放 VM</span></div>`:`<div class="tel-chip"><span>正在同步 Colab (${x(t.colabGpu||`GPU`)}) 显卡遥测…</span></div>`;return}if(!gt){t&&!L(t.status).active&&(e.innerHTML=`<div class="tel-chip"><span>已结束 · 未占用远端监控连接</span></div>`);return}let n=gt.gpus?.[0],r=gt.mem.total?Math.round(gt.mem.used/gt.mem.total*100):0;e.innerHTML=`
			${n?`<div class="tel-chip gpu">
							<span class="tc-k">${b(`cpu`)}${x(n.name)}</span>
							<b>${n.util??0}%</b>
							<span class="tc-sub ys-reading">${n.memUsed!=null&&n.memTotal!=null?`${(n.memUsed/1024).toFixed(1)}/${(n.memTotal/1024).toFixed(1)} GB`:``}</span>
							${n.temp==null?``:`<span class="tc-temp ys-reading ${n.temp>80?`hot`:``}">${n.temp}°C</span>`}
							${n.power==null?``:`<span class="tc-sub ys-reading">${Math.round(n.power)}W</span>`}
						</div>`:`<div class="tel-chip"><span>未检测到 NVIDIA GPU</span></div>`}
			<div class="tel-chip">
				<span class="tc-k">CPU</span>
				<b>${gt.cpu==null?`—`:`${Math.round(gt.cpu)}%`}</b>
				${gt.cpuTemp==null?``:`<span class="tc-sub ys-reading">${Math.round(gt.cpuTemp)}°C</span>`}
			</div>
			<div class="tel-chip">
				<span class="tc-k">内存</span>
				<b>${r}%</b>
				<span class="tc-sub ys-reading">${(gt.mem.used/1024**3).toFixed(1)}/${(gt.mem.total/1024**3).toFixed(0)} GB</span>
			</div>
		`}function Un(e){let t=q.querySelector(`.ys-log-pre`),n=t?.querySelector(`.log-body`),r=t?.querySelector(`.log-tail`);if(!t||!n||!r)return;let i=t.scrollHeight-t.scrollTop-t.clientHeight<60;n.textContent=e.lines.length?`${e.lines.join(`
`)}\n`:``,r.textContent=e.tail||(e.lines.length?``:e.loadedOnce?`暂无日志输出`:`等待日志输出…`),i&&(t.scrollTop=t.scrollHeight)}function Wn(e,t){let n=q.querySelector(`.ys-log-pre`),r=n?.querySelector(`.log-body`),i=n?.querySelector(`.log-tail`);if(!n||!r||!i)return;let a=n.scrollHeight-n.scrollTop-n.clientHeight<60;t.reset||t.trimmed?r.textContent=e.lines.length?`${e.lines.join(`
`)}\n`:``:t.addedLines.length&&(r.appendChild(document.createTextNode(`${t.addedLines.join(`
`)}\n`)),r.childNodes.length>220&&(r.textContent=e.lines.length?`${e.lines.join(`
`)}\n`:``)),(t.reset||t.trimmed||t.addedLines.length||t.tailChanged||!e.lines.length)&&(i.textContent=e.tail||(e.lines.length?``:e.loadedOnce?`暂无日志输出`:`等待日志输出…`)),a&&(n.scrollTop=n.scrollHeight)}function Gn(){let e=q.querySelector(`.rm-body`),t=D?.summary??f.find(e=>e.runId===w);e&&t&&(O===`curves`?(yt=An(D?.curves),qn(e)):O===`log`?Jn(e):O===`artifacts`?(bt=jn(D?.artifacts),Yn(e,t.runId)):O===`eval`?Zn(e,t):Qn(e))}function Kn(){Ft.disconnect();let e=D?.summary??f.find(e=>e.runId===w);if(!e){q.innerHTML=`<div class="ys-card"><p>请选择左侧的一个训练任务。</p></div>`;return}_t=e.runId,vt=kn(e.status);let t=L(e.status),n=e.status===`queued`,r=e.totalEpochs>0?Math.min(Math.max(0,e.epoch),e.totalEpochs):Math.max(0,e.epoch),i=e.totalEpochs>0?Math.min(100,Math.round(r/e.totalEpochs*100)):0,a=!!D?.artifacts?.weights?.some(e=>e.name===`last.pt`),o=n&&e.queuePosition?`${t.label} #${e.queuePosition}`:t.label,c=un(e),u=Fn(D,e),d=e.version??1,p=Math.max(d,...c.map(e=>e.version??1))+1,m=e.datasetStats,h=e.versionNote?`<div class="rm-ver-note">v${d} 备注 · ${x(e.versionNote)}</div>`:``;q.innerHTML=`
		<div class="ys-monitor">
			<section class="rm-hero">
				<div class="rm-top">
					<div class="rm-title-row">
						<span class="ver-tag lg">v${d}</span>
						<h2>${x(e.name||e.seriesName)}</h2>
						<button type="button" class="rm-rename-btn" data-run-act="rename" title="重命名此训练任务" aria-label="重命名此训练任务">${b(`pencil`)}</button>
						<span class="st-pill ${t.cls}"><i class="st-dot"></i>${o}${e.stopRequested?` · 正在收尾`:``}</span>
					</div>
					<div class="rm-actions">
						<button type="button" class="ys-btn primary sm" data-run-act="iterate" title="继承当前全部配置并增量更新数据集，创建 v${p} 新版本（历史版本完整归档）">迭代 v${p}</button>
						${n?`${(e.queuePosition??1)>1?`<button type="button" class="ys-btn soft sm" data-run-act="prioritize">置顶优先</button>`:``}
								   <button type="button" class="ys-btn warn sm" data-run-act="cancel-queue">取消排队</button>
								   <button type="button" class="ys-btn danger sm" data-run-act="delete">删除</button>`:t.active?`<button type="button" class="ys-btn soft sm" data-run-act="queue-another" title="保持当前训练不变，新建下一个任务排在它后面">排下一个</button>
									   <button type="button" class="ys-btn warn sm" data-run-act="stop" ${e.stopRequested?`disabled`:``}>正常停止</button>
									   <button type="button" class="ys-btn danger sm" data-run-act="kill">强制终止</button>`:`${a&&e.status!==`done`?`<button type="button" class="ys-btn soft sm" data-run-act="resume">续训</button>`:``}
									   <button type="button" class="ys-btn soft sm" data-run-act="clone">复用配置</button>
									   <button type="button" class="ys-btn danger sm" data-run-act="delete">删除</button>`}
						<button type="button" class="ys-btn soft sm" data-run-act="refresh" aria-label="刷新训练状态" title="强制从远程拉取最新状态与曲线">${b(`refresh`)}</button>
					</div>
				</div>
				<div class="rm-tags">
					<span class="pill pill-model" title="${x(e.family.toUpperCase())} · ${x(e.task.toUpperCase())}">${x(e.model)}</span>
					<span class="pill ${e.runtime===`colab`?`pill-colab`:`pill-node`}">${x(e.profileName||(e.runtime===`colab`?`Colab · ${e.colabGpu||`GPU`}`:e.host))}</span>
					<span class="pill rm-path" title="${x(e.datasetHost)}:${x(e.datasetPath)}">${x(e.datasetHost)}:${x(e.datasetPath)}</span>
					${(()=>{let t=e.splitStats;if(!t)return``;let n=`${Math.round(t.ratio*100)}/${Math.round((1-t.ratio)*100)}`;if(t.mode===`difficulty`){let e=t.tiers,r=e?` · 简单 ${e.easy?.[0]??0}/${e.easy?.[1]??0} · 中等 ${e.medium?.[0]??0}/${e.medium?.[1]??0} · 困难 ${e.hard?.[0]??0}/${e.hard?.[1]??0}`:``;return`<span class="pill" title="难易三档联合分层（seed=${t.seed??42}，比例 ${n}${r}）">难易三档 ${t.train}训/${t.val}验</span>`}return t.mode===`custom`?`<span class="pill" title="自定义锁定划分：${x(t.name||`自定义`)}（比例 ${n}）">${x(t.name||`自定义`)} ${t.train}训/${t.val}验</span>`:`<span class="pill" title="按类别分层随机划分（seed=${t.seed??42}，比例 ${n}）">分层 ${t.train}训/${t.val}验</span>`})()}
					${e.runtime===`colab`&&e.colabArchived?`<span class="pill pill-hub" title="${x(e.runDir)}">已归档 Mac 本地</span>`:m?`<span class="pill pill-hub" title="同一数据集共用远程缓存目录，仅同步变更文件，不会重复占盘">${m.mode===`direct`?`同机零拷贝`:m.mode===`colab_upload`?`Colab 直传 ${m.totalFiles} 文件`:m.reusedCache?`复用缓存 · 增量 ${m.copied} / 跳过 ${m.skipped}`:`已缓存 ${m.totalFiles} 文件`}</span>`:``}
				</div>

				${c.length>1?`<div class="rm-ver-bar">
								<span class="rm-vb-label" title="各版本训练期间的最高 mAP50-95。验证集可能不同，选模型请使用统一评测。">历史版本 · ${c.length} · mAP50-95</span>
								<div class="rm-vb-list">
									${c.map(t=>{let n=L(t.status),r=t.runId===e.runId?`active`:``,i=!n.active||t.status===`queued`,a=t.runtime===`colab`?`Colab·${t.colabGpu||`GPU`}`:t.host,o=`v${t.version??1} · ${t.name||t.seriesName} · ${a} · ${t.model}${t.versionNote?` · ${t.versionNote}`:``} · ${le(t.createdAt)}`;return`<span class="rm-vb-chip ${r}">
												<button type="button" class="rm-vb-pill ${r}" data-switch-ver="${x(t.runId)}" title="${x(o)}">
													<i class="vdot ${n.cls}"></i>
													<b>v${t.version??1}</b>
													<span class="rm-vb-score ys-reading">${In(r?u.peakM5095:t.bestMap5095,n.label)}</span>
												</button>${i?`<button type="button" class="rm-vb-del" data-del-ver="${x(t.runId)}" title="删除 v${t.version??1}">×</button>`:``}
											</span>`}).join(``)}
								</div>
								${h}
							</div>`:h}

				${n?`<div class="rm-queue-banner">
								<span><b>正在队列中等待（第 #${e.queuePosition??1} 位）</b> · 该节点当前任务结束后会在远程自动接力启动，关闭网页或 Mac 都不影响；整条队列跑完后自动退出，不留后台进程。</span>
							</div>`:`<div class="rm-progress-row">
								<div class="rm-prog-bar"><i class="rm-prog-fill" style="width:${i}%"></i></div>
								<span class="rm-ep-txt">${Bn(e,r,i)}</span>
							</div>`}

				<!-- 实时关键指标 HUD（mAP50 / mAP50-95 / Precision & Recall / Loss / LR） -->
				<div class="rm-metrics-hud">${Ln(e,D,u)}</div>

				<div class="rm-telemetry-row">
					<div class="ys-telemetry"><div class="tel-chip">${t.active?`正在读取 ${x(e.host)} 显卡状态…`:`已结束 · 未占用远端监控连接`}</div></div>
				</div>
				${e.error?`<div class="rm-err">⚠️ ${x(e.error)}</div>`:``}
			</section>

			<div class="rm-tabs-bar">
				<div class="rm-tabs">
					<button type="button" class="rm-tab ${O===`curves`?`active`:``}" data-rtab="curves">训练曲线</button>
					<button type="button" class="rm-tab ${O===`log`?`active`:``}" data-rtab="log">实时日志</button>
					<button type="button" class="rm-tab ${O===`artifacts`?`active`:``}" data-rtab="artifacts">产物与权重 <span class="rm-art-count">${D?.artifacts?`(${D.artifacts.weights.length+D.artifacts.images.length})`:``}</span></button>
					<button type="button" class="rm-tab ${O===`eval`?`active`:``}" data-rtab="eval">性能评测</button>
					<button type="button" class="rm-tab ${O===`config`?`active`:``}" data-rtab="config">配置详情</button>
				</div>
				<span class="rm-detach-note">已启用本机缓存</span>
			</div>

			<div class="rm-body"></div>
		</div>`,Hn(),q.querySelectorAll(`[data-rtab]`).forEach(t=>{t.addEventListener(`click`,()=>{if(O=t.dataset.rtab,q.querySelectorAll(`[data-rtab]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.rtab===O)}),Gn(),Qt(z),O===`artifacts`&&w){let t=ke.get(w),n=!t?.artifactsAt||L(e.status).active&&Date.now()-t.artifactsAt>15e3;(!D?.artifacts||n)&&zn(!1,{needArtifacts:!0})}else O===`config`&&w&&!D?.dataYaml&&zn(!1,{needYaml:!0,needJob:!0})})}),q.querySelectorAll(`[data-switch-ver]`).forEach(t=>{t.addEventListener(`click`,()=>{t.dataset.switchVer&&t.dataset.switchVer!==e.runId&&Rn(t.dataset.switchVer)})}),q.querySelectorAll(`[data-del-ver]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation();let n=f.find(t=>t.runId===e.dataset.delVer);n&&mn(n)})}),q.querySelector(`[data-run-act="rename"]`)?.addEventListener(`click`,()=>{let t=q.querySelector(`.rm-title-row`),n=t?.querySelector(`h2`),r=t?.querySelector(`[data-run-act="rename"]`);if(!t||!n)return;let i=e.name||e.seriesName||e.runId,a=document.createElement(`form`);a.className=`rm-rename-form`,a.innerHTML=`<input class="ys-input rm-rename-input" value="${x(i)}" maxlength="80" /><button type="submit" class="ys-btn primary xs">✓</button><button type="button" class="ys-btn ghost xs">✕</button>`;let o=a.querySelector(`input`),s=a.querySelector(`button[type="button"]`),c=()=>{a.replaceWith(n),r&&(r.hidden=!1)};a.addEventListener(`submit`,async t=>{t.preventDefault();let r=o.value.trim();if(!r||r===i)return c();n.textContent=r,c(),await on(e.runId,r)}),s.addEventListener(`click`,c),o.addEventListener(`keydown`,e=>{e.key===`Escape`&&c()}),n.replaceWith(a),r&&(r.hidden=!0),o.focus(),o.select()});let g=new Set([`epochs`,`imgsz`,`batch`,`workers`,`optimizer`,`device`,`lr0`,`patience`,`seed`,`mosaic`,`close_mosaic`,`mixup`,`degrees`,`fliplr`,`flipud`,`amp`,`cos_lr`,`end2end`,`cache`]),_=t=>{xt++;let n=t.params??{};G.preset=``,G.customWeight=null,G.classNames={},G.poseKpts=[17,3],G.flipIdxStr=``,G.epochs=100,G.imgsz=640,G.batch=-1,G.workers=4,G.optimizer=`auto`,G.device=``,G.trainRatio=.8,G.overrideSplit=!1,G.splitMode=`stratified`,G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,G.exportFormat=``,G.exportHalf=!1,G.extraParams=``,Object.assign(G,se),G.datasetHost=e.datasetHost,G.datasetPath=e.datasetPath,G.datasetScan=null,G.profileId=e.profileId||G.profileId,(e.colabGpu===`T4`||e.colabGpu===`L4`||e.colabGpu===`A100`)&&(G.colabGpu=e.colabGpu),G.family=e.family,G.task=e.task;let r=t.weight&&typeof t.weight==`object`?t.weight:null,i=String(r?.source||t.weightSource||``),a=e.model.match(/^yolo(?:11|26)([nsmlx])(?:-(?:obb|seg|pose))?\.pt$/i);if(a&&i!==`remote_run`&&i!==`local`)G.tier=a[1].toLowerCase(),G.customWeight=null;else if(r&&(r.path||r.name)){let n=r.source===`local`?`local`:`hub`;G.customWeight={source:n,name:String(r.name||e.model||`custom.pt`),host:r.host?String(r.host):n===`local`?e.host:l.modelHub.host||e.host,path:String(r.path||t.modelPath||``)}}else if(typeof t.modelPath==`string`&&t.modelPath&&t.modelPath!==e.model){let n=i===`local`||i===`remote_run`?`local`:`hub`;G.customWeight={source:n,name:e.model||t.modelPath.split(/[\\/]/).pop()||`custom.pt`,host:n===`local`?e.host:l.modelHub.host||e.host,path:t.modelPath}}t.classNames&&typeof t.classNames==`object`&&(G.classNames={...t.classNames});let o=!1;if(Array.isArray(t.kptShape)&&t.kptShape.length===2){let e=Number(t.kptShape[0]),n=Number(t.kptShape[1]);Number.isFinite(e)&&e>0&&(n===2||n===3)&&(G.poseKpts=[e,n],o=!0)}G.flipIdxStr=Array.isArray(t.flipIdx)&&t.flipIdx.length?t.flipIdx.map(e=>String(e)).join(`,`):``,typeof n.epochs==`number`&&(G.epochs=n.epochs),typeof n.imgsz==`number`&&(G.imgsz=n.imgsz),typeof n.batch==`number`&&(G.batch=n.batch),typeof n.workers==`number`&&(G.workers=n.workers),typeof n.optimizer==`string`&&(G.optimizer=n.optimizer),typeof n.device==`string`&&(G.device=n.device),typeof t.trainRatio==`number`&&(G.trainRatio=t.trainRatio),G.overrideSplit=!!t.overrideSplit,G.splitMode=t.splitMode===`difficulty`?`difficulty`:`stratified`,Array.isArray(t.customValRels)&&t.customValRels.length&&(G.customValRels=t.customValRels.map(e=>String(e)).filter(Boolean),G.splitPresetId=typeof t.splitPresetId==`string`?t.splitPresetId:null,G.splitPresetName=typeof t.splitPresetName==`string`?t.splitPresetName:``),G.exportFormat=t.exportFormat===`onnx`?`onnx`:``,G.exportHalf=!!t.exportHalf,typeof n.lr0==`number`&&(G.lr0=n.lr0),typeof n.patience==`number`&&(G.patience=n.patience),typeof n.seed==`number`?G.seed=n.seed:typeof t.seed==`number`&&t.seed!==42&&(G.seed=t.seed),typeof n.mosaic==`number`&&(G.mosaic=n.mosaic),typeof n.close_mosaic==`number`&&(G.closeMosaic=n.close_mosaic),typeof n.mixup==`number`&&(G.mixup=n.mixup),typeof n.degrees==`number`&&(G.degrees=n.degrees),typeof n.fliplr==`number`&&(G.fliplr=n.fliplr),typeof n.flipud==`number`&&(G.flipud=n.flipud),typeof n.amp==`boolean`&&(G.amp=n.amp?`true`:`false`),typeof n.cos_lr==`boolean`&&(G.cosLr=n.cos_lr?`true`:`false`),typeof n.end2end==`boolean`&&(G.end2end=n.end2end?`true`:`false`),(n.cache===`ram`||n.cache===`disk`)&&(G.cache=n.cache);let s=[];for(let[e,t]of Object.entries(n))g.has(e)||t==null||s.push(`${e}=${String(t)}`);return s.length&&(G.extraParams=s.join(`
`)),{hadKptShape:o}};q.querySelector(`[data-run-act="iterate"]`)?.addEventListener(`click`,()=>{let t=D?.job??{},n=e.runtime===`windows`?`\\`:`/`,r=D?.artifacts?.weights?.some(e=>e.name===`best.pt`)?`${e.runDir.replace(/[\\/]+$/,``)}${n}output${n}weights${n}best.pt`:null,{hadKptShape:i}=_(t),a=e.seriesName||e.name;G.name=a,G.versionNote=``,G.finetuneParent=!1,G.queueMode=`queue`,G.iterateFrom={seriesId:ln(e),seriesName:a,nextVersion:p,parentRunId:e.runId,parentVersion:d,parentHost:e.host,parentRuntime:e.runtime,parentWslDistro:e.wslDistro||``,parentBestPt:r,parentModel:e.model},yn(`compose`),X(`已进入「${a}」v${p} 迭代模式！正在重新扫描数据集以检测新增/修改文件…`,`ok`),Dn({preserveConfig:!0,preservePoseKpts:i})}),q.querySelector(`[data-run-act="refresh"]`)?.addEventListener(`click`,()=>{yt=``,bt=``,zn(!0)}),q.querySelector(`[data-run-act="queue-another"]`)?.addEventListener(`click`,()=>{e.profileId&&(G.profileId=e.profileId),G.queueMode=`queue`,G.name=``,yn(`compose`),X(`已切回新建页面，配置好点「加入训练队列」即可接力开跑 ✨`,`info`)}),q.querySelector(`[data-run-act="prioritize"]`)?.addEventListener(`click`,async()=>{try{await s.prioritizeRun(e.runId),f=await s.listRuns(!1),X(`已置顶为下一顺位优先训练 ⬆️`,`ok`),await zn(!0)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-run-act="cancel-queue"]`)?.addEventListener(`click`,async()=>{try{await s.stopRun(e.runId,!1),f=await s.listRuns(!1),X(`已取消排队，不会影响当前正在运行的训练`,`info`),await zn(!0)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-run-act="stop"]`)?.addEventListener(`click`,async()=>{await s.stopRun(e.runId,!1),X(`已发送优雅停止信号（STOP），当前轮结束并保存权重后退出`,`ok`),zn(!0)}),q.querySelector(`[data-run-act="kill"]`)?.addEventListener(`click`,async()=>{confirm(`确认强制终止该训练进程？当前 epoch 未保存进度将丢失。`)&&(await s.stopRun(e.runId,!0),X(`已强制终止训练进程`,`info`),zn(!0))}),q.querySelector(`[data-run-act="resume"]`)?.addEventListener(`click`,async()=>{try{X(`正在从 last.pt 恢复后台训练…`,`info`);let t=await s.resumeRun(e.runId);D=t,Fe(e.runId,t,Date.now()),Le(!0),f=f.map(n=>n.runId===e.runId?t.summary:n),X(`已重新拉起断点续训！`,`ok`),Rn(e.runId)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-run-act="clone"]`)?.addEventListener(`click`,()=>{let e=D?.job??{},{hadKptShape:t}=_(e);G.iterateFrom=null,G.name=``,yn(`compose`),X(`已载入该任务全部配置，可直接微调后重训`,`ok`),Dn({preserveConfig:!0,preservePoseKpts:t})}),q.querySelector(`[data-run-act="delete"]`)?.addEventListener(`click`,()=>{mn(e)}),Gn()}function qn(e){e.innerHTML=`<div class="charts-grid${e.querySelector(`.curve-svg`)?``:` is-entering`}"><div class="chart-box" id="ch-loss"></div><div class="chart-box" id="ch-metric"></div></div>`;let t=D?.curves??null;y(e.querySelector(`#ch-loss`),`训练损失`,t,t?g(t):[],`loss`),y(e.querySelector(`#ch-metric`),`验证指标`,t,t?_(t):[],`percent`)}function Jn(e){e.innerHTML=`
		<div class="ys-card log-card">
			<div class="log-head">
				<span>train.log · 按需增量流（仅本页订阅）</span>
				<button type="button" class="ys-btn ghost xs" data-act="copy-log">复制日志</button>
			</div>
			<pre class="ys-log-pre"><span class="log-body"></span><span class="log-tail"></span></pre>
		</div>`,w&&Un(Re(w)),e.querySelector(`[data-act="copy-log"]`)?.addEventListener(`click`,()=>{let e=w?ye(je.get(w)):``;navigator.clipboard?.writeText(e),X(`日志已复制`,`ok`)})}function Yn(e,t){let n=D?.artifacts,r=D?.summary,i=r?L(r.status).active:!1;if(!n||!n.weights.length&&!n.images.length)e.innerHTML=`<div class="ys-card"><div class="ds-placeholder">训练尚未生成权重或可视化图片，请稍候刷新～</div></div>`;else{e.innerHTML=`
		<div class="arts-wrap">
			${n.weights.length?`<section class="ys-card">
							<div class="sub-h-row">
								<h3 class="sub-h">模型权重与导出文件</h3>
								${i?`<span class="arts-weight-tip">训练中保存的 .pt 含优化器与 EMA 状态以便断点续训（体积约 4×），全部训完后会自动 strip 瘦身</span>`:``}
							</div>
							<div class="weights-dl-grid">
								${n.weights.map(e=>`<div class="wdl-item">
											<div>
												<b>${x(e.name)}</b>
												<span>${N(e.size)} · ${le(e.mtime)}</span>
											</div>
											<button type="button" class="ys-btn primary xs" data-dl="${x(e.rel)}">⬇️ 下载</button>
										</div>`).join(``)}
							</div>
						</section>`:``}
			${n.images.length?`<section class="ys-card">
							<h3 class="sub-h">验证预测与评估图表（点击放大 · 本机已缓存零闪屏）</h3>
							<div class="img-gallery">
								${n.images.map(e=>{let n=`${t}::${e.rel}::${e.size}::${e.mtime}`,r=Ae.get(n);return`<button type="button" class="gal-item" data-art-img="${x(e.rel)}" data-art-name="${x(e.name)}" data-art-key="${x(n)}">
											<div class="gal-thumb" data-thumb="${x(e.rel)}">${r?`<img src="${r.url}" alt="${x(e.name)}" />`:`<span>加载中…</span>`}</div>
											<div class="gal-cap">${x(e.name)}</div>
										</button>`}).join(``)}
							</div>
						</section>`:``}
		</div>`,e.querySelectorAll(`[data-dl]`).forEach(e=>{e.addEventListener(`click`,()=>s.downloadArtifact(t,e.dataset.dl))});for(let r of n.images){let n=`${t}::${r.rel}::${r.size}::${r.mtime}`,i=e.querySelector(`[data-thumb="${CSS.escape(r.rel)}"]`);if(!i)continue;let a=Ae.get(n);if(a){i.closest(`.gal-item`)?.addEventListener(`click`,()=>sr(a.url,r.name));continue}let o=`${r.size}_${r.mtime}`;s.artifactImageUrl(t,r.rel,o).then(e=>{ze(n,e),i.isConnected&&(i.innerHTML=`<img src="${e.url}" alt="${x(r.name)}" />`,i.closest(`.gal-item`)?.addEventListener(`click`,()=>sr(e.url,r.name)))}).catch(()=>{i.isConnected&&(i.innerHTML=`<span>加载失败（点 ↻ 重试）</span>`)})}}}function Xn(e){let t=ln(e),n=un(e),r=l.profiles.filter(e=>e.runtime!==`colab`),i=Tt(e.datasetHost,e.datasetPath);if(H.seriesId!==t){H.seriesId=t,mt=``,ht=!1,ft=``,H.valRefRunId=e.runId,H.valSplitId=i[0]?.id??``,H.customValRels=[],H.customValLabel=``,H.targetRunIds=new Set([e.runId]);let n=r.find(t=>t.id===e.profileId)??r.find(t=>t.host===e.host)??r[0];H.evalProfileId=n?.id??``}else{let t=new Set(n.map(e=>e.runId));for(let e of Array.from(H.targetRunIds))t.has(e)||H.targetRunIds.delete(e);H.targetRunIds.size||H.targetRunIds.add(e.runId),t.has(H.valRefRunId)||(H.valRefRunId=e.runId),H.valSplitId&&!i.some(e=>e.id===H.valSplitId)?H.valSplitId=i[0]?.id??``:!H.valSplitId&&i.length&&(H.valSplitId=i[0].id),r.some(e=>e.id===H.evalProfileId)||(H.evalProfileId=r[0]?.id??``)}}function Zn(e,t){let n=ln(t);Xn(t);let r=un(t),i=l.profiles.filter(e=>e.runtime!==`colab`),a=ut.get(n);a===void 0&&(ut.set(n,[]),s.listEvalHistory(n,t.runId).then(e=>{if(ut.set(n,e),m===`run`&&O===`eval`&&H.seriesId===n){let e=q.querySelector(`.rm-body`),t=D?.summary??f.find(e=>e.runId===w);e&&t&&Zn(e,t)}}).catch(()=>{}));let o=re(a??[]),c=o.find(e=>e.key===mt)??o[0];mt&&c?.key!==mt&&(mt=``,ht=!1);let u=c?c.records.length-c.latest.length:0,d=c?ht?c.records:c.latest:[],p=c?`<header class="ev-history">
			<h3>评测记录 <small>${o.length} 组 · ${a?.length} 条</small></h3>
			${u?`<button type="button" class="ys-btn ghost xs" data-ev-repeats aria-expanded="${ht}">
				${ht?`仅看各版本最近一次`:`展开 ${u} 条早期结果`}
			</button>`:``}
			${o.length>1?S(`eval-history`,`切换评测组`,`${c===o[0]?`最近`:`历史`} · ${le(c.records[0].createdAt)}`,o.map((e,t)=>{let n=e.records[0],r=n.tierSuiteId?`一键三档分测`:n.valLabel||`统一验证集`;return`<button type="button" title="${x([n.datasetHost,n.datasetPath,n.evalProfileName,n.gpuName,n.valLabel,`IoU ${n.iou}`,n.ultralyticsVersion].filter(Boolean).join(` · `))}" data-ev-group="${t}" aria-pressed="${e===c}" class="source-option ${e===c?`active`:``}">
						<span><strong>${x(r)} · ${le(n.createdAt)}</strong>
							<small>${n.tierSuiteId?`三档`:`#${x(n.valFingerprint)}`} · ${n.imgsz}px · ${n.half?`FP16`:`FP32`} · conf ${n.conf} · ${e.records.length} 条</small>
						</span>${e===c?b(`check`):``}
					</button>`}).join(``)):``}
		</header>`:``,h=[],g=new Map;for(let e of d){let t=`${e.valFingerprint}::${e.valCount}`,n=g.get(t);n||(n={fp:e.valFingerprint,label:e.valLabel||`统一验证集`,count:e.valCount,items:[]},g.set(t,n),h.push(n)),n.items.push(e)}let _=e=>typeof e==`number`&&Number.isFinite(e)?`${(e*100).toFixed(2)}%`:`—`,v=e=>typeof e==`number`&&Number.isFinite(e)?`${(e*100).toFixed(1)}%`:`—`,y=e=>e===`one2one`?`<span class="ev-head-pill o2o" title="YOLO26 端到端免 NMS 检测头">one2one 免NMS</span>`:e===`one2many`?`<span class="ev-head-pill o2m" title="YOLO26 传统 NMS 检测头">one2many NMS</span>`:`<span class="ev-head-pill def">标准检测头</span>`,ee=(()=>{let e=d.filter(e=>{if(!e.tierSuiteId)return!1;let t=e.difficultyTier||(e.valMode.startsWith(`difficulty_`)?e.valMode.slice(11):null);return t===`easy`||t===`medium`||t===`hard`});if(!e.length)return``;let t={},n=new Map;for(let r of e){let e=r.difficultyTier||r.valMode.slice(11);t[e]||(t[e]=r.valCount);for(let t of r.heads||[]){let i=`${r.runId}::${r.weightName}::${t.headMode}`,a=n.get(i);a||(a={version:r.version,runName:r.runName,model:r.model,weightName:r.weightName,headMode:t.headMode},n.set(i,a)),a[e]||(a[e]={h:t,count:r.valCount})}}if([`easy`,`medium`,`hard`].filter(e=>t[e]!=null).length<2)return``;let r=e[0],i=`${r.tierScope===`all`?`各档全量`:`各档验证切片`} · ${r.imgsz}px · conf=${r.conf}`,a=Array.from(n.values()).sort((e,t)=>(t.hard?.h.mAP5095??-1)-(e.hard?.h.mAP5095??-1)),o=Math.max(-1,...a.map(e=>e.hard?.h.mAP5095??-1)),s=(e,t=!1)=>e?`<td class="ev-num ev-tier-cell ${t&&e.h.mAP5095!=null&&o>0&&Math.abs(e.h.mAP5095-o)<1e-5?`best`:``}">
					<b>${_(e.h.mAP50)}</b>
					<small>50-95: ${_(e.h.mAP5095)} · F1 ${v(e.h.f1)}</small>
				</td>`:`<td class="ev-num">—</td>`,c=a.map(e=>{let t=e.easy?.h.mAP50!=null&&e.hard?.h.mAP50!=null?(e.hard.h.mAP50-e.easy.h.mAP50)*100:null,n=e.easy?.h.mAP5095!=null&&e.hard?.h.mAP5095!=null?(e.hard.h.mAP5095-e.easy.h.mAP5095)*100:null,r=t==null?null:Math.abs(t),i=r==null?``:r<3?`good`:r<8?`mid`:`steep`;return`<tr>
						<td><b>v${e.version}</b> ${x(e.runName)} <span class="pill pill-model-mini">${x(e.model)}</span> <small class="ev-spd-sub">${x(e.weightName)}</small></td>
						<td>${y(e.headMode)}</td>
						${s(e.easy)}
						${s(e.medium)}
						${s(e.hard,!0)}
						<td class="ev-num">
							${t==null?`—`:`<span class="ev-drop-pill ${i}">${t>=0?`+`:``}${t.toFixed(2)}%</span>
									   ${n==null?``:`<span class="ev-spd-sub">50-95: ${n>=0?`+`:``}${n.toFixed(2)}%</span>`}`}
						</td>
					</tr>`}).join(``);return`<section class="ys-card ev-group-card ev-tier-matrix-card">
				<div class="ev-fp-head">
					<div class="ev-fp-badges">
						<span class="ev-fp-pill">难易三档能力对比矩阵</span>
						<span class="mini-tag">${x(i)}</span>
						${t.easy==null?``:`<span class="sp-cls-pill tier-easy">简单 ${t.easy}张</span>`}
						${t.medium==null?``:`<span class="sp-cls-pill tier-medium">中等 ${t.medium}张</span>`}
						${t.hard==null?``:`<span class="sp-cls-pill tier-hard">困难 ${t.hard}张</span>`}
					</div>
				</div>
				<div class="ev-table-scroll">
					<table class="ev-table">
						<thead>
							<tr>
								<th>版本 / 模型</th>
								<th>检测头</th>
								<th>简单档 mAP50 / 50-95</th>
								<th>中等档 mAP50 / 50-95</th>
								<th>困难档 mAP50 / 50-95</th>
								<th>易→难衰减</th>
							</tr>
						</thead>
						<tbody>${c}</tbody>
					</table>
				</div>
			</section>`})(),C=h.length?h.map(e=>{let t=e.items.flatMap(e=>e.heads||[]),n=Math.max(-1,...t.map(e=>e.mAP50??-1)),r=Math.max(-1,...t.map(e=>e.mAP5095??-1)),i=Math.max(-1,...t.map(e=>e.speed?.fps??-1)),a=e.items.map(e=>{let t=e.heads||[],a=t.find(e=>e.headMode===`one2one`),o=t.find(e=>e.headMode===`one2many`),s=pt.has(e.evalId),c=t.map((t,a)=>{let o=t.mAP50!=null&&n>0&&Math.abs(t.mAP50-n)<1e-5,c=t.mAP5095!=null&&r>0&&Math.abs(t.mAP5095-r)<1e-5,l=t.speed?.fps!=null&&i>0&&Math.abs(t.speed.fps-i)<.05;return`<tr>
											<td>
												${a===0?`<b>v${e.version}</b> ${x(e.runName)} <span class="pill pill-model-mini">${x(e.model)}</span> <small class="ev-spd-sub">${x(e.weightName)} · ${le(e.createdAt)}</small>`:`<span class="ev-spd-sub">↳ 同模型对照头</span>`}
											</td>
											<td>${y(t.headMode)}</td>
											<td class="ev-num ${o?`best`:``}">${_(t.mAP50)}</td>
											<td class="ev-num ${c?`best`:``}">${_(t.mAP5095)}</td>
											<td class="ev-num">${v(t.precision)}</td>
											<td class="ev-num">${v(t.recall)}</td>
											<td class="ev-num">${v(t.f1)}</td>
											<td class="ev-num">
												${t.speed.totalMs.toFixed(1)} ms
												<span class="ev-spd-sub">推 ${t.speed.inferenceMs.toFixed(1)} + 后 ${t.speed.postprocessMs.toFixed(2)}</span>
											</td>
											<td class="ev-num ${l?`fast`:``}">${t.speed.fps==null?`—`:`${t.speed.fps.toFixed(1)}`}</td>
											<td>
												<span class="ev-num">${e.imgsz}px${e.half?` FP16`:``}</span>
												<span class="ev-spd-sub">${x(e.gpuName||e.evalHost)} · conf=${e.conf}</span>
											</td>
											<td>
												${a===0?`<div class="ys-chip-row">
																${t.perClass?.length?`<button type="button" class="ys-btn ghost xs" data-ev-expand="${x(e.evalId)}">${s?`收起`:`逐类`}</button>`:``}
																<button type="button" class="ys-btn ghost xs" data-ev-del="${x(e.evalId)}" title="删除这条评测记录">×</button>
															</div>`:``}
											</td>
										</tr>`}).join(``),l=``;if(a&&o){let t=a.mAP50!=null&&o.mAP50!=null?(a.mAP50-o.mAP50)*100:null,n=a.mAP5095!=null&&o.mAP5095!=null?(a.mAP5095-o.mAP5095)*100:null,r=a.speed.postprocessMs>0?o.speed.postprocessMs/a.speed.postprocessMs:null,i=e=>e==null?`—`:`${e>=0?`+`:``}${e.toFixed(2)}%`;l=`<tr class="ev-percls-row"><td colspan="11">
										<div class="ev-diff-strip">
											<span><b>v${e.version} YOLO26 双头对照 (one2one vs one2many)</b>：</span>
											<span>mAP50 <b>${i(t)}</b></span>
											<span>mAP50-95 <b>${i(n)}</b></span>
											<span>后处理 <b>${a.speed.postprocessMs.toFixed(2)}ms</b> vs <b>${o.speed.postprocessMs.toFixed(2)}ms</b>${r&&r>=1.1?`（免NMS 快 <b>${r.toFixed(1)}×</b>）`:``}</span>
											<span>总延迟 <b>${a.speed.totalMs.toFixed(1)}ms</b> vs <b>${o.speed.totalMs.toFixed(1)}ms</b></span>
										</div>
									</td></tr>`}let u=``;return s&&t.some(e=>e.perClass?.length)&&(u=`<tr class="ev-percls-row"><td colspan="11">
										${t.map(e=>`<div style="margin-bottom:0.35rem;">
													<div style="margin-bottom:0.25rem;font-size:0.71rem;color:var(--fg-muted);">${y(e.headMode)} 逐类别指标：</div>
													<div class="ev-percls-grid">
														${e.perClass.map(e=>`<span class="ev-cls-chip"><b>${x(e.name)}</b> mAP50 ${v(e.ap50)} · 50-95 ${v(e.ap5095)} · P ${v(e.p)} · R ${v(e.r)}</span>`).join(``)}
													</div>
												</div>`).join(``)}
									</td></tr>`),c+l+u}).join(``);return`<section class="ys-card ev-group-card">
							<div class="ev-fp-head">
								<div class="ev-fp-badges">
									<span class="ev-fp-pill">统一验证集 #${x(e.fp)} · ${e.count} 张图</span>
									<span class="mini-tag">${x(e.label)}</span>
									<span class="mini-tag ok">${e.items.length} 条记录 · ${e.items[0].imgsz}px · ${e.items[0].half?`FP16`:`FP32`}</span>
								</div>
							</div>
							<div class="ev-table-scroll">
								<table class="ev-table">
									<thead>
										<tr>
											<th>版本 / 模型</th>
											<th>检测头</th>
											<th>mAP50</th>
											<th>mAP50-95</th>
											<th>Precision</th>
											<th>Recall</th>
											<th>F1</th>
											<th>单图耗时</th>
											<th>FPS</th>
											<th>尺寸 & 显卡</th>
											<th>操作</th>
										</tr>
									</thead>
									<tbody>${a}</tbody>
								</table>
							</div>
						</section>`}).join(``):`<section class="ys-card"><div class="ds-placeholder">还没有在统一验证集上跑过基准评测。在上方锁定验证集、勾选要对比的版本，点「开始统一评测」即可（YOLO26 会自动分别测试 <code>one2one</code> 与 <code>one2many</code> 两个检测头）！</div></section>`;e.innerHTML=`
		<div class="ev-wrap">
			<section class="ys-card">
				<header class="ys-card-head">
					<span class="step-badge">${b(`test-pipe`)}</span>
					<div>
						<h3>统一验证集评测</h3>
						<p class="card-sub">选模型时，请使用所有候选版本训练时都未见过的同一份验证集，并统一输入尺寸和评测参数。</p>
					</div>
				</header>

				<div class="ev-ctrl-grid">
					<div class="ev-block">
						<div class="ev-block-title">
							<span>① 基准验证集</span>
						</div>
						<div class="ys-chip-row">
							<button type="button" class="opt-chip ${H.valMode===`dataset_val`?`active`:``}" data-ev-vmode="dataset_val">随机分层划分</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_balanced`?`active`:``}" data-ev-vmode="difficulty_balanced" title="从整个目录按难度和类别分层抽样，不自动排除已用于训练的图片">难易三档均衡</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_all_tiers`?`active`:``}" data-ev-vmode="difficulty_all_tiers" title="一次同步权重，自动依次在 简单 / 中等 / 困难 三档分别跑分并生成能力对比矩阵">一键三档分测</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_easy`?`active`:``}" data-ev-vmode="difficulty_easy">仅简单档</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_medium`?`active`:``}" data-ev-vmode="difficulty_medium">仅中等档</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_hard`?`active`:``}" data-ev-vmode="difficulty_hard">仅困难档</button>
							<button type="button" class="opt-chip ${H.valMode===`saved_split`?`active`:``}" data-ev-vmode="saved_split">已保存划分${(()=>{let e=Tt(t.datasetHost,t.datasetPath).length;return e?` (${e})`:``})()}</button>
							<button type="button" class="opt-chip ${H.valMode===`custom_pick`?`active`:``}" data-ev-vmode="custom_pick">现场选图${H.customValRels.length?` (${H.customValRels.length}张)`:``}</button>
							<button type="button" class="opt-chip ${H.valMode===`run_val`?`active`:``}" data-ev-vmode="run_val">版本 val.txt</button>
							<button type="button" class="opt-chip ${H.valMode===`dataset_all`?`active`:``}" data-ev-vmode="dataset_all">全部图片</button>
						</div>
						${(()=>{let e=Tt(t.datasetHost,t.datasetPath),n=`<label class="ev-param-item">比例
								<select class="ys-input sm" data-ev-ratio style="width:92px;">
									${[[.7,`70 / 30`],[.8,`80 / 20`],[.85,`85 / 15`],[.9,`90 / 10`]].map(([e,t])=>`<option value="${e}" ${Math.abs(H.trainRatio-Number(e))<.001?`selected`:``}>${t}</option>`).join(``)}
								</select>
							</label>
							<label class="ev-param-item">随机种子 <input type="number" class="ys-mini-num" data-ev-seed value="${H.seed}" /></label>`;if(H.valMode===`difficulty_balanced`)return`<div class="sp-split-inline-bar">
									${n}
									<span class="ev-spd-sub">按标注特征分档，各档按相同比例抽取。换种子会从整个目录重抽，可能包含训练图。</span>
								</div>`;if(H.valMode===`difficulty_all_tiers`||H.valMode===`difficulty_easy`||H.valMode===`difficulty_medium`||H.valMode===`difficulty_hard`){let e=H.valMode===`difficulty_all_tiers`;return`<div class="sp-split-inline-bar">
									<div class="sp-seg">
										<button type="button" class="opt-chip ${H.tierScope===`val`?`active`:``}" data-ev-tscope="val" title="按当前种子重新划分，未核对各版本的训练清单">按比例抽取</button>
										<button type="button" class="opt-chip ${H.tierScope===`all`?`active`:``}" data-ev-tscope="all" title="使用该难度档位的全部图片评测（适合独立测试集或全量压力测试）">该档全量图片</button>
									</div>
									${H.tierScope===`val`?n:``}
									<span class="ev-spd-sub">${e?`分别评测三档并生成对比矩阵。取图范围可能包含训练图。`:`仅评测所选难度。取图范围可能包含训练图。`}</span>
								</div>`}if(H.valMode===`saved_split`)return`<div class="sp-split-inline-bar">
									${e.length?`<select class="ys-input sm" data-ev-split style="flex:1 1 200px;">
													${e.map(e=>`<option value="${x(e.id)}" ${e.id===H.valSplitId?`selected`:``}>${x(e.name)}（${e.valCount} 张验证${e.note?` · ${x(e.note)}`:``}）</option>`).join(``)}
											   </select>`:`<span class="ev-spd-sub">当前数据集还没有已保存的自定义划分</span>`}
									<button type="button" class="ys-btn soft xs" data-act="ev-manage-split">新建 / 编辑划分</button>
								</div>`;if(H.valMode===`custom_pick`){let e=H.customValRels.slice(0,4).map(e=>e.split(`/`).pop()||e).join(`、`);return`<div class="sp-split-inline-bar">
									<button type="button" class="ys-btn primary xs" data-act="ev-pick-images">${H.customValRels.length?`重新选图（已选 ${H.customValRels.length} 张）`:`从全部图片中现场挑选`}</button>
									<input class="ys-input sm" data-ev-custom-lbl value="${x(H.customValLabel)}" placeholder="本次测试集标签（可选，如：斜拍反光专项）" style="width:220px;" />
									${H.customValRels.length?`<span class="ev-spd-sub">已选：${x(e)}${H.customValRels.length>4?` 等共 ${H.customValRels.length} 张`:``}</span>`:`<span class="ev-spd-sub">支持按难度/文件名/类别筛选、预览标注框、直接勾选若干张针对性测模型能力</span>`}
								</div>`}return H.valMode===`run_val`?`<select class="ys-input sm" data-ev-ref>
									${r.map(e=>`<option value="${x(e.runId)}" ${e.runId===H.valRefRunId?`selected`:``}>v${e.version??1} · ${x(e.name||e.seriesName)} (${x(e.host)} · ${x(e.model)})</option>`).join(``)}
								</select>`:H.valMode===`dataset_val`?`<div class="ys-chip-row">${n}
									<span class="ev-spd-sub">已有 train / val 目录时使用原 val。重新分层抽样可能包含训练图。</span>
								</div>`:`<div class="ev-spd-sub">使用 ${x(t.datasetHost)}:${x(t.datasetPath)} 下的全部图片做全量评测</div>`})()}
					</div>

					<div class="ev-block">
						<div class="ev-block-title">
							<span>② 待测模型版本（已选 ${H.targetRunIds.size} 个）</span>
							<div class="ys-chip-row">
								<button type="button" class="ys-btn ghost xs" data-ev-sel="all">全选本系列</button>
								<button type="button" class="ys-btn ghost xs" data-ev-sel="cur">仅当前</button>
							</div>
						</div>
						<div class="ev-ver-grid">
							${r.map(e=>{let t=H.targetRunIds.has(e.runId),n=e.family===`yolo26`;return`<label class="ev-ver-chk ${t?`checked`:``}">
										<input type="checkbox" data-ev-target="${x(e.runId)}" ${t?`checked`:``} />
										<b>v${e.version??1}</b>
										<span>${x(e.model.replace(/\.pt$/i,``))}</span>
										${n?`<small style="color:var(--accent);">26</small>`:``}
									</label>`}).join(``)}
						</div>
					</div>
				</div>

				<div class="ev-params-row">
					<label class="ev-param-item">
						<span>评测 GPU 节点</span>
						<select class="ys-input sm" data-ev-prof>
							${i.length?i.map(e=>{let t=e.probe?.gpus?.[0];return`<option value="${x(e.id)}" ${e.id===H.evalProfileId?`selected`:``}>${x(e.name)}${t?` · ${x(t.name)}`:``}</option>`}).join(``):`<option value="">请先添加一台 SSH GPU 节点</option>`}
						</select>
					</label>
					<label class="ev-param-item">
						<span>权重</span>
						<select class="ys-input sm" data-ev-wname>
							<option value="best.pt" ${H.weightName===`best.pt`?`selected`:``}>best.pt</option>
							<option value="last.pt" ${H.weightName===`last.pt`?`selected`:``}>last.pt</option>
						</select>
					</label>
					<label class="ev-param-item">
						<span>输入尺寸</span>
						<select class="ys-input sm" data-ev-imgsz>
							<option value="0" ${H.imgsz===0?`selected`:``}>跟随各模型训练尺寸</option>
							${[640,800,960,1024,1280].map(e=>`<option value="${e}" ${H.imgsz===e?`selected`:``}>统一 ${e}px</option>`).join(``)}
						</select>
					</label>
					<label class="ev-param-item">
						<span>Conf 阈值</span>
						<select class="ys-input sm" data-ev-conf>
							<option value="0.001" ${Math.abs(H.conf-.001)<1e-4?`selected`:``}>0.001（官方严谨 mAP）</option>
							<option value="0.25" ${Math.abs(H.conf-.25)<1e-4?`selected`:``}>0.25（部署实战 P/R）</option>
							<option value="0.5" ${Math.abs(H.conf-.5)<1e-4?`selected`:``}>0.50（高置信）</option>
						</select>
					</label>
					<label class="ev-param-item" style="cursor:pointer;">
						<input type="checkbox" data-ev-half ${H.half?`checked`:``} /> FP16 测速
					</label>
					<label class="ev-dual-toggle" title="仅对含双头的 YOLO26 模型生效，分别跑 one2one（免 NMS）与 one2many（NMS）">
						<input type="checkbox" data-ev-dual ${H.testBothHeads?`checked`:``} /> YOLO26 分别测 one2one & one2many 双头
					</label>
				</div>

				<div class="ev-action-bar">
					<div class="ev-prog">${dt?`${x(ft||`评测中…`)}`:ft?`${x(ft)}`:`按验证集和评测配置分组，默认显示各版本最近一次结果。`}</div>
					<button type="button" class="ys-btn primary sm" data-act="start-eval" ${dt||!i.length?`disabled`:``}>
						${dt?`评测运行中…`:`开始统一评测 (${H.targetRunIds.size} 个版本)`}
					</button>
				</div>
			</section>

			${p}
			${ee}
			${C}
		</div>`,e.querySelectorAll(`[data-ev-group]`).forEach(n=>{n.addEventListener(`click`,()=>{mt=o[Number(n.dataset.evGroup)].key,ht=!1,Zn(e,t),e.querySelector(`[data-choice="eval-history"] .pick-toggle`)?.focus({preventScroll:!0})})}),e.querySelector(`[data-ev-repeats]`)?.addEventListener(`click`,()=>{ht=!ht,Zn(e,t)}),e.querySelectorAll(`[data-ev-vmode]`).forEach(n=>{n.addEventListener(`click`,()=>{H.valMode=n.dataset.evVmode,Zn(e,t)})}),e.querySelectorAll(`[data-ev-tscope]`).forEach(n=>{n.addEventListener(`click`,()=>{H.tierScope=n.dataset.evTscope===`all`?`all`:`val`,Zn(e,t)})}),e.querySelector(`[data-ev-ref]`)?.addEventListener(`change`,e=>{H.valRefRunId=e.target.value}),e.querySelector(`[data-ev-split]`)?.addEventListener(`change`,e=>{H.valSplitId=e.target.value}),e.querySelector(`[data-ev-ratio]`)?.addEventListener(`change`,e=>{let t=Number(e.target.value);Number.isFinite(t)&&t>=.5&&t<=.98&&(H.trainRatio=t)}),e.querySelector(`[data-ev-seed]`)?.addEventListener(`change`,e=>{let t=Number(e.target.value);Number.isFinite(t)&&(H.seed=Math.round(t))}),e.querySelector(`[data-ev-custom-lbl]`)?.addEventListener(`change`,e=>{H.customValLabel=e.target.value.trim()});let te=n=>{let r=D?.job??{},i=(r.classNames&&typeof r.classNames==`object`?r.classNames:{})||{},a=Array.isArray(r.kptShape)&&r.kptShape.length===2?[Number(r.kptShape[0]),Number(r.kptShape[1])]:void 0,o=n?(l.datasetSplits||[]).find(e=>e.id===H.valSplitId):void 0;ar({mode:`eval_pick`,host:t.datasetHost,path:t.datasetPath,task:t.task,classNames:i,poseKpts:a,trainRatio:H.trainRatio,initialValRels:n?o?.valRels??[]:H.customValRels,initialSplitId:n?o?.id??null:null,onApply:({valRels:n,splitId:r,splitName:i})=>{r?(H.valMode=`saved_split`,H.valSplitId=r):(H.valMode=`custom_pick`,H.customValRels=n,i&&!H.customValLabel&&(H.customValLabel=i)),Zn(e,t)}})};e.querySelector(`[data-act="ev-manage-split"]`)?.addEventListener(`click`,()=>te(!0)),e.querySelector(`[data-act="ev-pick-images"]`)?.addEventListener(`click`,()=>te(!1)),e.querySelectorAll(`[data-ev-target]`).forEach(n=>{n.addEventListener(`change`,()=>{let r=n.dataset.evTarget;n.checked?H.targetRunIds.add(r):H.targetRunIds.delete(r),Zn(e,t)})}),e.querySelectorAll(`[data-ev-sel]`).forEach(n=>{n.addEventListener(`click`,()=>{n.dataset.evSel===`all`?H.targetRunIds=new Set(r.map(e=>e.runId)):H.targetRunIds=new Set([t.runId]),Zn(e,t)})}),e.querySelector(`[data-ev-prof]`)?.addEventListener(`change`,e=>{H.evalProfileId=e.target.value}),e.querySelector(`[data-ev-wname]`)?.addEventListener(`change`,e=>{H.weightName=e.target.value}),e.querySelector(`[data-ev-imgsz]`)?.addEventListener(`change`,e=>{H.imgsz=Number(e.target.value)||0}),e.querySelector(`[data-ev-conf]`)?.addEventListener(`change`,e=>{H.conf=Number(e.target.value)||.001}),e.querySelector(`[data-ev-half]`)?.addEventListener(`change`,e=>{H.half=e.target.checked}),e.querySelector(`[data-ev-dual]`)?.addEventListener(`change`,e=>{H.testBothHeads=e.target.checked}),e.querySelectorAll(`[data-ev-expand]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=n.dataset.evExpand;pt.has(r)?pt.delete(r):pt.add(r),Zn(e,t)})}),e.querySelectorAll(`[data-ev-del]`).forEach(r=>{r.addEventListener(`click`,async()=>{let i=r.dataset.evDel;await s.deleteEval(i),ut.set(n,(ut.get(n)??[]).filter(e=>e.evalId!==i)),Zn(e,t)})}),e.querySelector(`[data-act="start-eval"]`)?.addEventListener(`click`,async()=>{if(dt)return;let r=Array.from(H.targetRunIds);if(!r.length)return X(`请至少勾选一个模型版本`,`err`);if(!H.evalProfileId)return X(`请先选择一台评测 GPU 节点`,`err`);if(H.valMode===`saved_split`&&!H.valSplitId)return X(`请先选择一个已保存划分（或点「新建 / 编辑划分」创建）`,`err`);if(H.valMode===`custom_pick`&&!H.customValRels.length)return X(`请先点「从全部图片中现场挑选」至少勾选 1 张验证图片`,`err`);dt=!0,ft=`正在准备基准验证集…`,Zn(e,t),Z(`busy`,`正在统一验证集上跑性能评测…`);let i={seriesId:n,targetRunIds:r,weightName:H.weightName,evalProfileId:H.evalProfileId,valMode:H.valMode,tierScope:H.tierScope,valRefRunId:H.valRefRunId,valSplitId:H.valMode===`saved_split`?H.valSplitId:void 0,customValRels:H.valMode===`custom_pick`?H.customValRels:void 0,customValLabel:H.valMode===`custom_pick`&&H.customValLabel||void 0,datasetHost:t.datasetHost,datasetPath:t.datasetPath,trainRatio:H.trainRatio,seed:H.seed,imgsz:H.imgsz,conf:H.conf,iou:H.iou,half:H.half,batch:8,testBothHeads:H.testBothHeads};try{await s.runEval(i,e=>{if(e.message&&(ft=e.message),e.stage===`result`&&e.record){H.seriesId===n&&(mt=``,ht=!1);let t=ut.get(n)??[];ut.set(n,[e.record,...t.filter(t=>t.evalId!==e.record.evalId)])}if(m===`run`&&O===`eval`&&H.seriesId===n){let t=q.querySelector(`.rm-body`),n=D?.summary??f.find(e=>e.runId===w);if(e.stage===`result`&&t&&n)Zn(t,n);else if(e.message){let n=t?.querySelector(`.ev-prog`);n&&(n.textContent=e.message)}}}),dt=!1,Z(`happy`,`统一基准评测完成！`),X(`统一验证集性能评测已完成 ✨`,`ok`)}catch(e){dt=!1;let t=e instanceof Error?e.message:String(e);ft=`评测出错：${t}`,Z(`err`,`评测失败`),X(t,`err`)}if(m===`run`&&O===`eval`){let e=q.querySelector(`.rm-body`),t=D?.summary??f.find(e=>e.runId===w);e&&t&&Zn(e,t)}})}function Qn(e){e.innerHTML=`
		<div class="ys-grid-2">
			<section class="ys-card">
				<h3 class="sub-h">data.yaml</h3>
				<pre class="code-box">${x(D?.dataYaml||`（训练初始化后生成）`)}</pre>
			</section>
			<section class="ys-card">
				<h3 class="sub-h">job.json</h3>
				<pre class="code-box">${x(JSON.stringify(D?.job??{},null,2))}</pre>
			</section>
		</div>`}function $(){Ft.disconnect();let e=U.scan,t=Object.entries(U.classNames).sort((e,t)=>Number(e[0])-Number(t[0]));q.innerHTML=`
		<div class="ys-nodes-page">
			<div class="ys-hero-bar">
				<div>
					<h2 class="ys-page-title">资源与环境配置</h2>
				</div>
				<button type="button" class="ys-btn primary sm" data-act="back-compose">${b(`arrow-left`)}返回新建训练</button>
			</div>

			<div class="res-tabs" role="tablist">
				<button type="button" class="res-tab ${fe===`datasets`?`active`:``}" data-res-tab="datasets">${b(`database`)}数据集 <i>${l.dataSources.length}</i></button>
				<button type="button" class="res-tab ${fe===`nodes`?`active`:``}" data-res-tab="nodes">${b(`server`)}计算节点 <i>${l.profiles.length}</i></button>
				<button type="button" class="res-tab ${fe===`hub`?`active`:``}" data-res-tab="hub">${b(`package`)}模型权重库 <i>${u.length}</i></button>
			</div>

			${fe===`datasets`?`<div class="res-radar-bar">
							<div class="rrb-info">
								<span class="step-badge">${b(`radar`)}</span>
								<div class="rrb-txt">
									<b>项目根目录</b>
									<span>${l.projectRoot?.path?`${x(l.projectRoot.host)} · <code>${x(r(l.projectRoot.path,/^\/[A-Za-z]:/.test(l.projectRoot.path)))}</code> · 已探测 ${l.projectRoot.totalProjects??l.projectRoot.projects.length} 个项目 / ${l.projectRoot.totalDatasets??0} 个数据集${l.projectRoot.scannedAt?`（${F(l.projectRoot.scannedAt)}）`:``}`:`指定存放所有 YOLO 项目的母文件夹（如 D:\\SundayLearning），一键扫描并智能推荐最新项目、任务类型与类名`}</span>
								</div>
							</div>
							<div class="rrb-acts">
								${l.projectRoot?.path?`<button type="button" class="ys-btn soft xs" data-act="rescan-root">重新探测</button>`:``}
								<button type="button" class="ys-btn accent sm" data-act="open-radar">打开项目雷达</button>
							</div>
						</div>
						<div class="ys-grid-2">
							<section class="ys-card">
								<header class="ys-card-head">
									<span class="step-badge">${b(`folder`)}</span>
									<div>
										<h3>已保存的数据集（${l.dataSources.length}）</h3>
										<p class="card-sub">选择数据集后可直接用于新建训练</p>
									</div>
									<button type="button" class="ys-btn primary xs" data-act="quick-add-ds">选文件夹添加</button>
								</header>
								${l.dataSources.length?`<div class="saved-nodes-list">
												${l.dataSources.map(e=>{let t=Ce.get(`${e.host}::${e.path}`);return`<div class="sn-item ${St===e.id?`editing`:``}">
															<div class="sn-main">
																<div class="sn-top">
																	<b>${x(e.name)}</b>
																	<span class="pill">${x(e.host)}</span>
																	${t?`<span class="pill pill-task-${t.detectedTask===`mixed`||t.detectedTask===`unknown`?`hbb`:t.detectedTask}">${t.detectedTask.toUpperCase()}</span>`:``}
																</div>
																<div class="sn-py mono">${x(e.path)}</div>
																${t?`<div class="npc-tags"><span class="mini-tag ok">${t.totalImages} 图（${t.labeledImages} 已标）</span><span class="mini-tag">${N(t.totalBytes)}</span><span class="mini-tag">${Object.keys(t.classNames).length} 类</span></div>`:``}
															</div>
															<div class="sn-acts">
																<button type="button" class="ys-btn primary xs" data-ds-use="${x(e.id)}">去训练</button>
																<button type="button" class="ys-btn soft xs" data-ds-edit="${x(e.id)}">编辑</button>
																<button type="button" class="ys-btn ghost xs" data-ds-del="${x(e.id)}">删除</button>
															</div>
														</div>`}).join(``)}
											</div>`:`<div class="ds-placeholder">还没有添加数据集，在右侧选择 SSH 主机与 labels 目录保存即可，支持图片和 .txt 放在一起。</div>`}
							</section>

							<section class="ys-card">
								<header class="ys-card-head">
									<span class="step-badge">${b(`pencil`)}</span>
									<div>
										<h3>${St?`编辑数据集`:`添加数据集`}</h3>
										<p class="card-sub">浏览远程目录，检查数据和标注</p>
									</div>
									${St?`<button type="button" class="ys-btn ghost xs" data-act="cancel-ds-edit">取消编辑</button>`:``}
								</header>
								<div class="nf-stack">
									<div class="ys-form-row">
										<label class="ys-field grow">
											<span>数据所在 SSH 主机</span>
											<select class="ys-input" data-df="host">
												<option value="">选择主机…</option>
												${c.map(e=>`<option value="${x(e.name)}" ${e.name===U.host?`selected`:``}>${x(e.name)}${e.hostname?` (${x(e.hostname)})`:``}</option>`).join(``)}
											</select>
										</label>
										<label class="ys-field grow">
											<span>数据集别名</span>
											<input class="ys-input" data-df="name" value="${x(U.name)}" placeholder="如 PCB 缺陷检测" />
										</label>
									</div>

									<label class="ys-field">
										<span>labels 目录路径（图片和 .txt 可混放）</span>
										<div class="ys-input-group">
											<input class="ys-input mono" data-df="path" value="${x(U.path)}" placeholder="/data/labels/my_dataset" spellcheck="false" />
											<button type="button" class="ys-btn soft sm" data-act="browse-df">浏览</button>
											<button type="button" class="ys-btn soft sm" data-act="scan-df">体检</button>
										</div>
									</label>

									${e?`<div class="ds-report">
													<div class="ds-metrics">
														<div class="dm-pill"><b>${e.totalImages}</b><span>总图片</span></div>
														<div class="dm-pill ok"><b>${e.labeledImages}</b><span>已标注</span></div>
														<div class="dm-pill"><b>${e.backgroundImages}</b><span>背景图</span></div>
														<div class="dm-pill"><b>${N(e.totalBytes)}</b><span>总大小</span></div>
														<div class="dm-pill accent"><b>${e.detectedTask.toUpperCase()}</b><span>任务</span></div>
													</div>
													${e.warnings.length?`<div class="ds-warns">${e.warnings.map(e=>`<span>⚠️ ${x(e)}</span>`).join(``)}</div>`:``}
													<div class="ds-classes-head">
														<span>类别（${t.length} 类，可改名 / 增删，保存后生效）</span>
														<div class="ys-chip-row">
															${t.some(([t])=>(e.classCounts[t]??0)===0)&&t.some(([t])=>(e.classCounts[t]??0)>0)?`<button type="button" class="ys-btn soft xs" data-act="df-prune-cls">清除 0 样本</button>`:``}
															<button type="button" class="ys-btn soft xs" data-act="df-add-cls">＋ 添加类别</button>
															<button type="button" class="ys-btn soft xs" data-act="preview-df" ${e.samples.length?``:`disabled`}>抽查标注 (${e.samples.length})</button>
														</div>
													</div>
													<div class="ds-classes">
														${t.map(([n,r])=>{let i=e.classCounts[n]??0;return`<span class="cls-pill ${i===0?`is-zero`:``}" style="--cc:${p(Number(n))}">
																	<i class="cls-dot"></i>
																	<span class="cls-id">${n}</span>
																	<input class="cls-edit" data-df-cls-id="${n}" value="${x(r)}" />
																	<span class="cls-cnt ${i===0?`zero`:``}">${i}</span>
																	${t.length>1?`<button type="button" class="cls-del" data-df-del-cls="${n}" title="删除类别 ${n}">×</button>`:``}
																</span>`}).join(``)}
													</div>
												</div>`:``}

									<div class="nf-actions">
										<button type="button" class="ys-btn primary sm" data-act="save-df">${St?`保存修改`:`添加数据集`}</button>
									</div>
								</div>
							</section>
						</div>`:fe===`nodes`?`<div class="ys-grid-2">
								<section class="ys-card">
									<header class="ys-card-head">
										<span class="step-badge">${b(`server`)}</span>
										<div>
											<h3>已配置的计算节点（${l.profiles.length}）</h3>
											<p class="card-sub">同一台主机支持多个虚拟环境</p>
										</div>
										<div class="ys-chip-row">
											${l.profiles.some(e=>e.runtime===`colab`)?``:`<button type="button" class="ys-btn accent xs" data-act="quick-add-colab" title="一键添加 Google Colab 超速训练节点（支持 T4 / A100 / H100）">+Colab 超速</button>`}
											<button type="button" class="ys-btn soft xs" data-act="new-node">+ 新增</button>
										</div>
									</header>

									${l.profiles.length?`<div class="saved-nodes-list">
													${l.profiles.map(e=>{let t=e.probe?.gpus?.[0],n=e.runtime===`colab`;return`<div class="sn-item ${Ct===e.id?`editing`:``}">
																<div class="sn-main">
																	<div class="sn-top">
																		<b>${x(e.name)}</b>
																		<span class="pill pill-rt-${e.runtime}">${n?`COLAB · ${x(e.colabGpu||`A100`)}`:e.runtime===`wsl`?`WSL · ${x(e.wslDistro||`Ubuntu`)}`:e.runtime.toUpperCase()}</span>
																		${n?B?.balance==null?``:`<span class="colab-cu-badge">${B.balance.toFixed(1)} CU</span>`:`<span class="pill">${x(e.host)}</span>`}
																	</div>
																	<div class="sn-py mono">${n?`云端弹性算力（T4 / A100 / H100 三档切换 · 训完自动拉回 Mac 本地并停机）`:x(e.python)}</div>
																	${n?`<div class="npc-tags"><span class="mini-tag ok">本地归档 ~/.config/remotedesk/colab_runs</span><span class="mini-tag ok">自动释放 VM</span></div>`:`<div class="npc-tags">
																					${t?`<span class="mini-tag gpu">${x(t.name)} · ${(t.totalMemMB/1024).toFixed(0)}G</span>`:``}
																					${e.probe?.torchVersion?`<span class="mini-tag">PyTorch ${x(e.probe.torchVersion)}</span>`:``}
																					${e.probe?.ultralyticsVersion?`<span class="mini-tag">ultralytics ${x(e.probe.ultralyticsVersion)}</span>`:``}
																					${e.probe?.supportsYolo26?`<span class="mini-tag ok">YOLO26 ✓</span>`:``}
																				</div>
																				${fn(e.probe?.storage,e.workspace)}`}
																</div>
																<div class="sn-acts">
																	${n?``:`<button type="button" class="ys-btn soft xs" data-node-probe="${x(e.id)}">体检</button>`}
																	<button type="button" class="ys-btn soft xs" data-node-edit="${x(e.id)}">编辑</button>
																	<button type="button" class="ys-btn ghost xs" data-node-del="${x(e.id)}">删除</button>
																</div>
															</div>`}).join(``)}
												</div>`:`<div class="ds-placeholder">还没有训练节点，在右侧选一台 SSH 主机（如 <code>weng</code>）点「自动发现」，或直接点上方「+Colab 超速」接入云端 A100/H100！</div>`}
								</section>

								<section class="ys-card">
									<header class="ys-card-head">
										<span class="step-badge">${b(`pencil`)}</span>
										<div>
											<h3>${Ct?`编辑训练节点`:`添加训练节点`}</h3>
											<p class="card-sub">自动检测 Conda 和 venv，支持 Google Colab</p>
										</div>
										${Ct?`<button type="button" class="ys-btn ghost xs" data-act="cancel-edit">取消编辑</button>`:``}
									</header>

									<div class="nf-stack">
										<div class="ys-field">
											<span>运行环境类型</span>
											<div class="ys-chip-row">
												<button type="button" class="opt-chip ${W.runtime===`linux`?`active`:``}" data-nf-rt="linux">Linux</button>
												<button type="button" class="opt-chip ${W.runtime===`windows`?`active`:``}" data-nf-rt="windows">Windows</button>
												<button type="button" class="opt-chip ${W.runtime===`wsl`?`active`:``}" data-nf-rt="wsl">WSL</button>
												<button type="button" class="opt-chip ${W.runtime===`colab`?`active`:``}" data-nf-rt="colab">Colab 超速</button>
												${W.runtime===`colab`?``:`<button type="button" class="ys-btn primary xs" data-act="discover-env">检测环境</button>`}
											</div>
										</div>

										${W.runtime===`colab`?`<label class="ys-field">
														<span>节点别名</span>
														<input class="ys-input" data-nf="name" value="${x(W.name)}" placeholder="如 Google Colab 超速训练" />
													</label>
													<div class="colab-panel">
														<div class="colab-balance-bar">
															<div class="colab-balance-main">
																<b>Google Colab 云端超速</b>
																${B?B.authenticated?`<span class="colab-cu-badge">余额 ${B.balance?.toFixed(2)??`—`} CU</span>
																			   <span class="mini-tag ${B.activeAssignments>0?`busy`:`ok`}">活跃实例 ${B.activeAssignments}</span>`:`<span class="mini-tag warn">⚠️ ${x(B.error||`未登录 colab CLI`)}</span>`:`<span class="mini-tag">点击右侧检测额度</span>`}
															</div>
															<div class="ys-chip-row">
																<button type="button" class="ys-btn soft xs" data-act="refresh-colab">查额度</button>
																${B&&(B.activeAssignments>0||B.sessions.length>0)?`<button type="button" class="ys-btn danger xs" data-act="stop-all-colab" title="立即关闭账号下所有活跃 Colab VM 防止空烧额度">🛑 释放全部实例</button>`:``}
															</div>
														</div>
														<div class="ys-label-sm"><span>默认显卡档位（开训前也可在新建训练页随时一键切换）：</span></div>
														<div class="colab-tier-grid">
															${oe.map(e=>{let t=!!B?.ineligibleGpus?.includes(e.gpu);return`<button type="button" class="colab-tier-card ${W.colabGpu===e.gpu?`active`:``} ${t?`ineligible`:``}" data-nf-colab-gpu="${e.gpu}">
																	<div class="ct-top"><b>${e.gpu}</b><span class="ct-cu">${t?`账号未开通`:e.cu}</span></div>
																	<div class="ct-sub">${e.name} · ${e.vram}</div>
																	<div class="ct-desc">${e.desc}</div>
																</button>`}).join(``)}
														</div>
														<div class="colab-safe-note"><b>Google Drive 中转 & 额度安全保障</b>：数据集先 0 额度上传备份至 <code>MyDrive/yolo/datasets/</code>（不占 Mac 盘、同数据秒复用），再申请 GPU 走 Google 内网秒级流式解压开训；训完自动备份到 <code>MyDrive/yolo/runs/</code> + 拉回 Mac 本地归档并<b>立刻关机释放 VM</b>。</div>
														<div class="drive-panel">
															<div class="drive-head">
																<div class="drive-title">
																	<b>Google Drive 空间管理（MyDrive/yolo/）</b>
																	${V?V.configured?`<span class="mini-tag ok">已连接 (${x(V.remote||`gdrive`)})</span>
																				   <span class="mini-tag">yolo/ 占用 ${N(V.yoloBytes)}</span>
																				   ${V.freeBytes==null?``:`<span class="mini-tag">可用 ${N(V.freeBytes)}</span>`}`:`<span class="mini-tag warn">${x(V.error||`未连接 Google Drive`)}</span>`:`<span class="mini-tag">点右侧加载 Drive 空间与项目清单</span>`}
																</div>
																<button type="button" class="ys-btn soft xs" data-act="refresh-drive">${lt?`刷新中…`:`刷新空间`}</button>
															</div>
															${V?.configured?`<div class="drive-groups">
																			<div class="drive-grp-lbl">数据集缓存 (${V.datasets.length})</div>
																			${V.datasets.length?`<div class="drive-item-list">${V.datasets.map(e=>`<div class="drive-item-row">
																									<span class="di-name" title="${x(e.drivePath)}">${x(e.name)}</span>
																									<span class="di-meta">${N(e.sizeBytes)}</span>
																									<button type="button" class="ys-btn ghost xs" data-drive-del="${x(e.relPath)}" title="删除该云端数据集缓存释放空间">${b(`trash`)}</button>
																								</div>`).join(``)}</div>`:`<div class="di-empty">暂无已上传的数据集（首次用 Colab 开训后会自动归类到此处）</div>`}
																			<div class="drive-grp-lbl">训练模型备份 (${V.runs.length})</div>
																			${V.runs.length?`<div class="drive-item-list">${V.runs.map(e=>`<div class="drive-item-row">
																									<span class="di-name" title="${x(e.drivePath)}">${x(e.name)}</span>
																									<span class="di-meta">${N(e.sizeBytes)} · ${e.files??0} 文件</span>
																									<button type="button" class="ys-btn ghost xs" data-drive-del="${x(e.relPath)}" title="删除该云端模型备份释放空间">${b(`trash`)}</button>
																								</div>`).join(``)}</div>`:`<div class="di-empty">暂无云端模型备份（Colab 训完会自动备份 best.pt / 曲线 / 日志到此）</div>`}
																			${V.weights.length?`<div class="drive-grp-lbl">自定义权重缓存 (${V.weights.length})</div>
																					   <div class="drive-item-list">${V.weights.map(e=>`<div class="drive-item-row">
																									<span class="di-name" title="${x(e.drivePath)}">${x(e.name)}</span>
																									<span class="di-meta">${N(e.sizeBytes)}</span>
																									<button type="button" class="ys-btn ghost xs" data-drive-del="${x(e.relPath)}" title="删除该云端权重缓存">${b(`trash`)}</button>
																								</div>`).join(``)}</div>`:``}
																		</div>`:``}
														</div>
													</div>
													<div class="nf-actions">
														<button type="button" class="ys-btn primary sm" data-act="save-node">${Ct?`保存修改`:`添加 Colab 超速节点`}</button>
													</div>`:`<div class="ys-form-row">
														<label class="ys-field grow">
															<span>SSH 主机</span>
															<select class="ys-input" data-nf="host">
																<option value="">选择主机…</option>
																${c.map(e=>`<option value="${x(e.name)}" ${e.name===W.host?`selected`:``}>${x(e.name)}${e.hostname?` (${x(e.hostname)})`:``}</option>`).join(``)}
															</select>
														</label>
														<label class="ys-field grow">
															<span>节点别名</span>
															<input class="ys-input" data-nf="name" value="${x(W.name)}" placeholder="如 weng · WSL · yolo" />
														</label>
													</div>

													${W.runtime===`wsl`?`<label class="ys-field">
																	<span>WSL 发行版名称</span>
																	<div class="ys-chip-row">
																		<input class="ys-input sm mono" data-nf="wslDistro" value="${x(W.wslDistro)}" placeholder="Ubuntu" />
																		${W.discoveredDistros.map(e=>`<button type="button" class="opt-chip ${W.wslDistro===e?`active`:``}" data-pick-distro="${x(e)}">${x(e)}</button>`).join(``)}
																	</div>
																</label>`:``}

													<label class="ys-field">
														<span>Python 解释器路径（自定义虚拟环境）</span>
														<div class="ys-input-group">
															<input class="ys-input mono" data-nf="python" value="${x(W.python)}" placeholder="${W.runtime===`windows`?`D:\\anaconda3\\envs\\yolo\\python.exe`:`/home/user/miniconda3/envs/yolo/bin/python`}" spellcheck="false" />
															${W.runtime===`wsl`?``:`<button type="button" class="ys-btn soft sm fp-inline-btn" data-act="browse-nf-py" title="浏览远程文件选择 Python 解释器">${b(`folder-open`)}</button>`}
														</div>
													</label>
													${W.discoveredPythons.length?`<div class="ys-chip-row">
																	${W.discoveredPythons.map(e=>`<button type="button" class="opt-chip mono-chip ${W.python===e?`active`:``}" data-pick-py="${x(e)}">${x(e)}</button>`).join(``)}
																</div>`:``}

													<label class="ys-field">
														<span>远程工作区目录（存放 runs / 日志 / 缓存，不存在自动创建）</span>
														<div class="ys-input-group">
															<input class="ys-input mono" data-nf="workspace" value="${x(W.workspace)}" placeholder="${W.runtime===`windows`?`D:\\remote`:`~/.yolo-studio`}" spellcheck="false" />
															${W.runtime===`wsl`?``:`<button type="button" class="ys-btn soft sm fp-inline-btn" data-act="browse-nf-ws" title="浏览远程目录选择工作区文件夹">${b(`folder-open`)}</button>`}
														</div>
													</label>

													${W.probe?`<div class="probe-card">
																	<div class="npc-tags">
																		<span class="mini-tag ok">Python ${x(W.probe.pythonVersion)}</span>
																		${W.probe.torchVersion?`<span class="mini-tag">PyTorch ${x(W.probe.torchVersion)}</span>`:``}
																		${W.probe.cudaAvailable?`<span class="mini-tag ok">CUDA ${x(W.probe.cudaVersion??``)} ✓</span>`:`<span class="mini-tag warn">仅 CPU</span>`}
																		${W.probe.gpus.map(e=>`<span class="mini-tag gpu">${x(e.name)} (${(e.totalMemMB/1024).toFixed(1)} GB)</span>`).join(``)}
																		${W.probe.ultralyticsVersion?`<span class="mini-tag ok">ultralytics ${x(W.probe.ultralyticsVersion)}</span>`:`<span class="mini-tag warn">未安装 ultralytics</span>`}
																		${W.probe.supportsYolo26?`<span class="mini-tag ok">YOLO26 ✓</span>`:``}
																		${W.probe.supportsYolo11?`<span class="mini-tag ok">YOLO11 ✓</span>`:``}
																	</div>
																	${fn(W.probe.storage,W.workspace)}
																	${W.probe.errors.length?`<div class="ds-warns">${W.probe.errors.map(e=>`<span>⚠️ ${x(e)}</span>`).join(``)}</div>`:``}
																</div>`:``}

													<div class="nf-actions">
														<button type="button" class="ys-btn soft sm" data-act="probe-form">测试这个 Python 环境</button>
														<button type="button" class="ys-btn primary sm" data-act="save-node">${Ct?`保存修改`:`添加节点`}</button>
													</div>`}
									</div>
								</section>
							</div>`:`<section class="ys-card">
								<header class="ys-card-head">
									<span class="step-badge">${b(`package`)}</span>
									<div>
										<h3>预训练模型权重仓库 (Model Hub)</h3>
										<p class="card-sub">指向存放 <code>yolo11*.pt</code> / <code>yolo26*.pt</code> 的主机目录，训练时自动匹配并缓存同步到训练机。</p>
									</div>
								</header>

								<div class="ys-form-row">
									<label class="ys-field w-host">
										<span>权重库主机</span>
										<select class="ys-input" data-hub="host">
											<option value="">选择主机…</option>
											${c.map(e=>`<option value="${x(e.name)}" ${e.name===l.modelHub.host?`selected`:``}>${x(e.name)}</option>`).join(``)}
										</select>
									</label>
									<label class="ys-field grow">
										<span>权重存放目录</span>
										<div class="ys-input-group">
											<input class="ys-input mono" data-hub="path" value="${x(l.modelHub.path)}" placeholder="/data/weights" spellcheck="false" />
											<button type="button" class="ys-btn soft sm" data-act="browse-hub">浏览</button>
											<button type="button" class="ys-btn primary sm" data-act="save-scan-hub">${u.length?`重新扫描`:`保存并扫描`}</button>
										</div>
									</label>
								</div>

								${u.length?`<div class="hub-matrix">
												<div class="ys-label-sm">
													<span>官方权重自动匹配矩阵（共命中 ${u.filter(e=>!e.custom).length} 个官方权重）</span>
													<span class="sub-note">已本地记住${l.modelHub.scannedAt?` · 上次扫描 ${le(l.modelHub.scannedAt)}`:``}（增删权重后再点重新扫描即可）</span>
												</div>
												<div class="ys-grid-2">
													${[`yolo26`,`yolo11`].map(e=>`<div class="hm-family">
																<span class="pill ${e===`yolo26`?`pill-y26`:`pill-y11`}">${e.toUpperCase()}</span>
																<div class="hm-grid">
																	${M.map(t=>`<div class="hm-row">
																			<span class="hm-task">${t.short}</span>
																			${j.map(n=>{let r=xn(e,n.id,t.id);return`<span class="hm-cell ${r?`hit`:``}" title="${r?`${r.name} (${N(r.size)})`:`${de(e,n.id,t.id)} 未找到`}">${n.id.toUpperCase()}</span>`}).join(``)}
																		</div>`).join(``)}
																</div>
															</div>`).join(``)}
												</div>
												${u.some(e=>e.custom)?`<div class="ys-label-sm" style="margin-top:0.85rem">自定义权重（.pt / .yaml）</div>
															<div class="ys-chip-row">
																${u.filter(e=>e.custom).map(e=>`<span class="mini-tag">${x(e.name)} (${N(e.size)})</span>`).join(``)}
															</div>`:``}
											</div>`:`<div class="ds-placeholder">配置好目录后点 <b>保存并扫描</b>，所有 <code>yolo11*.pt</code>、<code>yolo26*.pt</code> 与自定义权重都会自动识别归类！</div>`}
							</section>`}
		</div>`,$n()}function $n(){q.querySelector(`[data-act="back-compose"]`)?.addEventListener(`click`,()=>yn(`compose`)),q.querySelectorAll(`[data-res-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{fe=e.dataset.resTab,$()})}),q.querySelector(`[data-act="open-radar"]`)?.addEventListener(`click`,()=>nr()),q.querySelector(`[data-act="rescan-root"]`)?.addEventListener(`click`,async()=>{let e=l.projectRoot;if(!e?.host||!e?.path)return nr();Z(`busy`,`正在重新探测母文件夹…`),X(`正在扫描 ${e.host}:${r(e.path,/^\/[A-Za-z]:/.test(e.path))}…`,`info`);try{let t=await er(e.host,e.path);Z(`happy`,`探测完成：${t.totalProjects} 个项目 · ${t.totalDatasets} 个数据集`),X(`探测完成（${(t.elapsedMs/1e3).toFixed(1)}s）：发现 ${t.totalProjects} 个项目 / ${t.totalDatasets} 个数据集`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="quick-add-ds"]`)?.addEventListener(`click`,()=>{let e=U.host||Ue();rr({title:`选择数据集文件夹（自动保存记住）`,host:e,initialPath:R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:async(e,t)=>{let n=await Ge(e,t);U={name:n.name,host:n.host,path:n.path,scan:Ce.get(`${n.host}::${n.path}`)??null,classNames:{}},X(`已添加并记住数据集「${n.name}」`,`ok`),$()}})}),q.querySelector(`[data-act="cancel-ds-edit"]`)?.addEventListener(`click`,()=>{St=null,$()}),q.querySelectorAll(`[data-df]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.df;U[t]=e.value.trim(),t===`host`&&(R.datasetHost=U.host,He(!0)),(t===`host`||t===`path`)&&(U.scan=null)})}),q.querySelector(`[data-act="browse-df"]`)?.addEventListener(`click`,()=>{let e=U.host||Ue();rr({title:`选择数据集目录`,host:e,initialPath:U.path?a(U.path):R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:(e,t)=>{U.host=e,U.path=t,U.name||(U.name=t.replace(/\/+$/,``).split(`/`).pop()||`dataset`),U.scan=null,$()}})}),q.querySelector(`[data-act="scan-df"]`)?.addEventListener(`click`,async()=>{if(!U.host||!U.path)return X(`请先选择主机和目录`,`err`);Z(`busy`,`正在体检数据集…`),X(`正在扫描图片与 .txt 标签…`,`info`);try{let e=await s.scanDataset(U.host,U.path);Ce.set(`${U.host}::${e.path}`,e),Ce.set(`${U.host}::${U.path}`,e),U.path=e.path,U.scan=e,U.classNames={...e.classNames},U.name||(U.name=e.path.replace(/\/+$/,``).split(`/`).pop()||`dataset`),St=(await Ge(U.host,e.path,U.name,e)).id,Z(`happy`,`扫描完成 · ${e.totalImages} 张图`),X(`体检完成并已自动保存记住：${e.totalImages} 张图 · ${e.detectedTask.toUpperCase()}`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelectorAll(`[data-df-cls-id]`).forEach(e=>{e.addEventListener(`input`,()=>{U.classNames[e.dataset.dfClsId]=e.value}),e.addEventListener(`change`,()=>{let t=e.dataset.dfClsId,n=e.value.trim()||`class_${t}`;U.classNames[t]=n,e.value=n})}),q.querySelectorAll(`[data-df-del-cls]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.dfDelCls;if(Object.keys(U.classNames).length<=1)return X(`至少保留 1 个类别`,`err`);delete U.classNames[t],$()})}),q.querySelector(`[data-act="df-prune-cls"]`)?.addEventListener(`click`,()=>{let e=U.scan?.classCounts??{},t=Object.entries(U.classNames).filter(([t])=>(e[t]??0)>0);if(!t.length)return X(`至少保留 1 个类别`,`err`);U.classNames=Object.fromEntries(t),$()}),q.querySelector(`[data-act="df-add-cls"]`)?.addEventListener(`click`,()=>{let e=new Set(Object.keys(U.classNames).map(e=>Number(e)).filter(Number.isFinite)),t=0;for(;e.has(t);)t++;let n=String(t);U.classNames[n]=`class_${t}`,$();let r=q.querySelector(`[data-df-cls-id="${n}"]`);r&&(r.focus(),r.select())}),q.querySelector(`[data-act="preview-df"]`)?.addEventListener(`click`,()=>{U.scan&&or(U.scan,U.classNames)}),q.querySelector(`[data-act="save-df"]`)?.addEventListener(`click`,async()=>{if(!U.host||!U.path)return X(`主机和目录路径为必填项`,`err`);let e=St??`ds-${Date.now()}`,t=Object.fromEntries(Object.entries(U.classNames).map(([e,t])=>[e,t.trim()||`class_${e}`])),n=U.scan?{...U.scan,classNames:t}:null;n&&(U.scan=n,Ce.set(`${U.host}::${U.path}`,n));let r={id:e,name:U.name||U.path.replace(/\/+$/,``).split(`/`).pop()||`dataset`,host:U.host,path:U.path,lastScan:n?k(n):l.dataSources.find(t=>t.id===e)?.lastScan??null};St?l.dataSources=l.dataSources.map(t=>t.id===e?r:t):l.dataSources.unshift(r),R.datasetHost=r.host,R.lastPaths[r.host]=a(r.path)||r.path,l.browser={datasetHost:R.datasetHost,lastPaths:{...R.lastPaths},bookmarks:[...R.bookmarks]},ie.set(R),(!G.datasetPath||G.datasetHost===r.host&&G.datasetPath===r.path)&&(G.datasetHost=r.host,G.datasetPath=r.path,n&&(G.datasetScan=n,G.classNames={...t})),await s.saveConfig(l),St=null,X(`已保存数据集「${r.name}」`,`ok`),sn(),$()}),q.querySelectorAll(`[data-ds-use]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=l.dataSources.find(t=>t.id===e.dataset.dsUse);t&&(m=`compose`,sn(),vn(),Tn(t.host,t.path,!0))})}),q.querySelectorAll(`[data-ds-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=l.dataSources.find(t=>t.id===e.dataset.dsEdit);if(!t)return;St=t.id;let n=Ce.get(`${t.host}::${t.path}`)??null;U={name:t.name,host:t.host,path:t.path,scan:n,classNames:n?{...n.classNames}:{}},$()})}),q.querySelectorAll(`[data-ds-del]`).forEach(e=>{e.addEventListener(`click`,async()=>{confirm(`确认删除这条数据集记录？（不会删远程任何图片和标签）`)&&(l.dataSources=l.dataSources.filter(t=>t.id!==e.dataset.dsDel),await s.saveConfig(l),sn(),$())})}),q.querySelector(`[data-act="new-node"]`)?.addEventListener(`click`,()=>{Ct=null,W={name:``,host:c[0]?.name??``,runtime:`wsl`,wslDistro:``,colabGpu:`A100`,python:``,workspace:`~/.yolo-studio`,weightsDir:``,discoveredDistros:[],discoveredPythons:[],probe:null},$()}),q.querySelector(`[data-act="quick-add-colab"]`)?.addEventListener(`click`,()=>{Ct=null,W={name:`Google Colab 超速训练`,host:`colab`,runtime:`colab`,wslDistro:``,colabGpu:`A100`,python:`colab-managed`,workspace:`~/.config/remotedesk/colab_runs`,weightsDir:``,discoveredDistros:[],discoveredPythons:[],probe:null},$(),rn(!0)}),q.querySelector(`[data-act="cancel-edit"]`)?.addEventListener(`click`,()=>{Ct=null,$()}),q.querySelectorAll(`[data-nf]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.nf;W[t]=e.value.trim(),t===`host`&&!Ct&&(W.discoveredDistros=[],W.discoveredPythons=[],W.probe=null)})}),q.querySelectorAll(`[data-nf-rt]`).forEach(e=>{e.addEventListener(`click`,()=>{W.runtime=e.dataset.nfRt,W.runtime===`colab`?(W.name||(W.name=`Google Colab 超速训练`),B||rn(!0),V||nn(!0)):W.runtime===`windows`&&(!W.workspace||W.workspace===`~/.yolo-studio`||W.workspace.startsWith(`/`))?W.workspace=`D:\\remote`:W.runtime!==`windows`&&(W.workspace.includes(`\\`)||/^[A-Za-z]:/.test(W.workspace))&&(W.workspace=`~/.yolo-studio`),$()})}),q.querySelectorAll(`[data-nf-colab-gpu]`).forEach(e=>{e.addEventListener(`click`,()=>{W.colabGpu=e.dataset.nfColabGpu,$()})}),q.querySelector(`[data-act="refresh-colab"]`)?.addEventListener(`click`,async()=>{X(`正在查询 Google Colab 账号余额与会话状态…`,`info`);let e=await rn(!1);e?.authenticated&&X(`Colab 就绪 · 当前余额 ${e.balance?.toFixed(2)} CU`,`ok`)}),q.querySelector(`[data-act="refresh-drive"]`)?.addEventListener(`click`,async()=>{X(`正在读取 Google Drive (MyDrive/yolo/) 空间与项目列表…`,`info`);let e=await nn(!1);e?.configured&&X(`Drive 已刷新 · yolo/ 占用 ${N(e.yoloBytes)}`,`ok`)}),q.querySelectorAll(`[data-drive-del]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.dataset.driveDel;if(confirm(`确认删除 Google Drive 中的 yolo/${t} 以释放空间？`))try{e.disabled=!0,await s.driveDeleteItem(t),X(`已从 Google Drive 删除 yolo/${t}`,`ok`),await nn(!0)}catch(t){e.disabled=!1,X(t instanceof Error?t.message:String(t),`err`)}})}),q.querySelector(`[data-act="stop-all-colab"]`)?.addEventListener(`click`,async()=>{if(confirm(`确认立即关闭 Google Colab 账号下所有活跃实例？`))try{let e=await s.colabStopAll();B=e.status,X(`已释放 ${e.stopped.length} 个 Colab 实例，当前余额 ${e.status.balance?.toFixed(2)??`—`} CU`,`ok`),f=await s.listRuns(!1),vn(),$()}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="browse-nf-py"]`)?.addEventListener(`click`,()=>{if(!W.host)return X(`请先选择 SSH 主机`,`err`);let e=W.runtime===`windows`,n=W.python?a(t(W.python,e)):e?`/D:/`:``;rr({title:`🐍 选择远程 Python 解释器文件`,host:W.host,initialPath:n,allowHostSwitch:!1,mode:`file`,fileFilter:/^python(\d+(\.\d+)*)?(\.exe)?$/i,nativePathResult:e,onSelect:(e,t)=>{if(W.python=t,!W.name&&W.host){let e=t.match(/envs[\\/]([^\\/]+)/)?.[1]??`py`;W.name=`${W.host} · ${W.runtime} · ${e}`}$()}})}),q.querySelector(`[data-act="browse-nf-ws"]`)?.addEventListener(`click`,()=>{if(!W.host)return X(`请先选择 SSH 主机`,`err`);let e=W.runtime===`windows`,n=W.workspace&&W.workspace!==`~/.yolo-studio`?t(W.workspace,e):e?`/D:/`:``;rr({title:`选择远程工作区目录（存放 runs / 缓存）`,host:W.host,initialPath:n,allowHostSwitch:!1,mode:`dir`,nativePathResult:e,onSelect:(e,t)=>{W.workspace=t,$()}})}),q.querySelectorAll(`[data-pick-distro]`).forEach(e=>{e.addEventListener(`click`,()=>{W.wslDistro=e.dataset.pickDistro,$()})}),q.querySelectorAll(`[data-pick-py]`).forEach(e=>{e.addEventListener(`click`,()=>{if(W.python=e.dataset.pickPy,!W.name&&W.host){let e=W.python.match(/envs[\\/]([^\\/]+)/)?.[1]??`py`;W.name=`${W.host} · ${W.runtime===`wsl`?`WSL ${W.wslDistro||``}`.trim():W.runtime} · ${e}`}$()})}),q.querySelector(`[data-act="discover-env"]`)?.addEventListener(`click`,async()=>{if(!W.host)return X(`请先选择 SSH 主机`,`err`);Z(`busy`,`正在扫描 ${W.host} 的环境…`),X(`正在扫描 ${W.host} 上的虚拟环境…`,`info`);try{let e=await s.discover(W.host,W.runtime,W.wslDistro);if(W.discoveredDistros=e.distros,W.discoveredPythons=e.pythons,W.runtime===`wsl`&&!W.wslDistro&&e.distros.length&&(W.wslDistro=e.distros[0]),e.defaultWorkspace){let t=W.workspace.trim();(!t||t===`~/.yolo-studio`||t===`C:\\Users\\Public\\.yolo-studio`||t===`D:\\remote`||/[\\/]\.yolo-studio$/.test(t))&&(W.workspace=e.defaultWorkspace)}if(!W.python&&e.pythons.length&&(W.python=e.pythons.find(e=>/yolo/i.test(e))??e.pythons[0]),!W.name&&W.python){let e=W.python.match(/envs[\\/]([^\\/]+)/)?.[1]??`python`;W.name=`${W.host} · ${W.runtime===`wsl`?`WSL ${W.wslDistro||``}`.trim():W.runtime} · ${e}`}Z(`happy`,`发现了 ${e.pythons.length} 个 Python 环境！`),X(`发现 ${e.pythons.length} 个 Python${e.distros.length?` · ${e.distros.length} 个 WSL 发行版`:``}`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="probe-form"]`)?.addEventListener(`click`,async()=>{if(!W.host||!W.python)return X(`请先填写主机和 Python 路径`,`err`);Z(`busy`,`正在检测 PyTorch / GPU / Ultralytics…`);try{let e=await s.probe(W.host,W.runtime,W.python,W.wslDistro,Ct??``,W.workspace);W.probe=e,Z(`happy`,e.ultralyticsVersion?`体检通过 · ultralytics ${e.ultralyticsVersion}`:`体检完成`),X(`环境体检完成`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="save-node"]`)?.addEventListener(`click`,async()=>{let e=W.runtime===`colab`;if(!e&&(!W.host||!W.python))return X(`主机和 Python 路径为必填项`,`err`);let t=Ct??`node-${Date.now()}`,n=e?{id:t,name:W.name||`Google Colab · ${W.colabGpu}`,host:`colab`,runtime:`colab`,wslDistro:``,colabGpu:W.colabGpu||`A100`,python:`colab-managed`,workspace:`~/.config/remotedesk/colab_runs`,probe:null}:{id:t,name:W.name||`${W.host} · ${W.runtime}`,host:W.host,runtime:W.runtime,wslDistro:W.runtime===`wsl`?W.wslDistro||`Ubuntu`:``,python:W.python,workspace:W.workspace||(W.runtime===`windows`?`D:\\remote`:`~/.yolo-studio`),probe:W.probe};Ct?l.profiles=l.profiles.map(e=>e.id===t?n:e):l.profiles.push(n),G.profileId||=t,await s.saveConfig(l),Ct=null,X(`已保存计算节点「${n.name}」`,`ok`),sn(),$()}),q.querySelectorAll(`[data-node-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=l.profiles.find(t=>t.id===e.dataset.nodeEdit);t&&(Ct=t.id,W={name:t.name,host:t.host,runtime:t.runtime,wslDistro:t.wslDistro??``,colabGpu:t.colabGpu??`A100`,python:t.python,workspace:t.workspace,weightsDir:t.weightsDir??``,discoveredDistros:t.wslDistro?[t.wslDistro]:[],discoveredPythons:t.runtime===`colab`?[]:[t.python],probe:t.probe??null},t.runtime===`colab`&&!B&&rn(!0),t.runtime===`colab`&&!V&&nn(!0),$())})}),q.querySelectorAll(`[data-node-probe]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=l.profiles.find(t=>t.id===e.dataset.nodeProbe);if(t){X(`正在体检 ${t.name}…`,`info`);try{t.probe=await s.probe(t.host,t.runtime,t.python,t.wslDistro,t.id,t.workspace),X(`${t.name} 体检完成！`,`ok`),$()}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}})}),q.querySelectorAll(`[data-node-del]`).forEach(e=>{e.addEventListener(`click`,async()=>{confirm(`确认删除这个计算节点配置？（不会删远程机器任何文件）`)&&(l.profiles=l.profiles.filter(t=>t.id!==e.dataset.nodeDel),await s.saveConfig(l),sn(),$())})}),q.querySelectorAll(`[data-hub]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.hub;l.modelHub[t]=e.value.trim(),l.modelHub.weights=[],l.modelHub.scannedAt=null,u=[],$()})}),q.querySelector(`[data-act="browse-hub"]`)?.addEventListener(`click`,()=>{let e=l.modelHub.host||Ue();rr({title:`选择预训练权重目录`,host:e,initialPath:l.modelHub.path||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!1,onSelect:(e,t)=>{l.modelHub.host=e,l.modelHub.path=t,l.modelHub.weights=[],l.modelHub.scannedAt=null,u=[],$()}})}),q.querySelector(`[data-act="save-scan-hub"]`)?.addEventListener(`click`,async()=>{if(!l.modelHub.host||!l.modelHub.path)return X(`请先选权重库主机和目录`,`err`);Z(`busy`,`正在扫描预训练权重库…`);try{await s.saveConfig(l),u=await s.scanWeights(l.modelHub.host,l.modelHub.path),l.modelHub.weights=u,l.modelHub.scannedAt=Date.now()/1e3,await s.saveConfig(l),sn(),Z(`happy`,`已记住 ${u.length} 个权重，下次打开无需重扫！`),X(`扫描完成并已本地记住（${u.length} 个权重）`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}})}async function er(e,t){let n=await s.discoverWorkspace(e,t,!0),r={host:n.host,path:n.rootPath,scannedAt:n.scannedAt,elapsedMs:n.elapsedMs,totalProjects:n.totalProjects,totalDatasets:n.totalDatasets,projects:n.projects,recommendations:n.recommendations};return l.projectRoot=r,n}async function tr(e,t){let n=wt(G.datasetHost,G.datasetPath)!==wt(e,t.path),r=++xt,i=t.projectName===t.folderLabel?t.folderLabel:`${t.projectName} / ${t.folderLabel}`,a=t.projectName===t.folderLabel?t.folderLabel:`${t.projectName}-${t.folderLabel}`;G.datasetHost=e,G.datasetPath=t.path,n&&(G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``),(t.detectedTask===`hbb`||t.detectedTask===`obb`||t.detectedTask===`seg`||t.detectedTask===`pose`)&&(G.task=t.detectedTask),t.poseKpts&&(G.poseKpts=[t.poseKpts[0],t.poseKpts[1]]),G.classNames={...t.classNames||{}},!G.iterateFrom&&(!G.name||G.name===Se)&&(Se=a,G.name=a);let o=`${e}::${t.path}`,c=Ce.get(o),l=c&&c.samples.length>0?c:ue(e,t);G.datasetScan=l,c||Ce.set(o,l),m=`compose`,sn(),vn(),Q();let u=Object.values(t.classNames||{}),d=u.length?`${u.length} 类 (${u.slice(0,3).join(`, `)}${u.length>3?`…`:``})`:`未匹配类名`,f=t.classNamesSource?` · ${t.classNamesSource}`:``;X(`✨ 已智能匹配：${i} · ${t.detectedTask.toUpperCase()} · ${d}${f}`,`ok`),Z(`happy`,`智能匹配 ${i} (${t.detectedTask.toUpperCase()}) ✨`),Ge(e,t.path,i,l).catch(()=>{}),(!c||!c.samples.length)&&s.scanDataset(e,t.path).then(n=>{Ce.set(`${e}::${n.path}`,n),Ce.set(o,n),Ge(e,n.path,i,n).catch(()=>{}),r===xt&&G.datasetHost===e&&(G.datasetPath===t.path||G.datasetPath===n.path)&&(G.datasetScan=n,G.datasetPath=n.path,Object.keys(n.classNames).length>=Object.keys(G.classNames).length&&(G.classNames={...n.classNames}),m===`compose`&&Q())}).catch(()=>{})}function nr(){let e=Vt.querySelector(`.rd-sub`),t=Vt.querySelector(`.rd-host-sel`),n=Vt.querySelector(`.rd-path-inp`),i=Vt.querySelector(`.rd-browse`),a=Vt.querySelector(`.rd-scan-btn`),o=Vt.querySelector(`.rd-search`),s=Array.from(Vt.querySelectorAll(`[data-rd-task]`)),u=Vt.querySelector(`.rd-body`),d=Vt.querySelector(`.rd-close`),f=Vt.querySelector(`.rd-cancel`),p=l.projectRoot,h=new Set(c.map(e=>e.name)),g=(p?.host&&h.has(p.host)?p.host:``)||Ue()||c[0]?.name||``;t.innerHTML=c.map(e=>`<option value="${x(e.name)}">${x(e.name)}${e.hostname?` (${x(e.hostname)})`:``}</option>`).join(``),t.value=g;let _=!!(p?.path&&/^\/[A-Za-z]:/.test(p.path));n.value=p?.path?r(p.path,_):``,o.value=``;let v=`all`,y=new Set,b=!1;function ee(e){b=e,Vt.dataset.loading=e?`1`:`0`,a.disabled=e,a.textContent=e?`探测中…`:`立即探测`}function S(e,t){if(v!==`all`&&e.detectedTask!==v)return!1;if(!t)return!0;let n=Object.values(e.classNames||{}).join(` `).toLowerCase();return e.projectKey.toLowerCase().includes(t)||e.folderLabel.toLowerCase().includes(t)||e.relPath.toLowerCase().includes(t)||n.includes(t)||e.detectedTask.toLowerCase().includes(t)}function C(e){let t=Object.values(e.classNames||{}),n=t.slice(0,5).map(e=>`<span class="rd-cls-tag">${x(e)}</span>`).join(``),r=t.length>5?`<span class="rd-cls-tag">+${t.length-5}</span>`:``,i=e.classNamesSource?`<span class="rd-cls-src" title="自动匹配的类名文件">${x(e.classNamesSource)}</span>`:``;return`<div class="rd-cls-list">${n||`<span class="rd-cls-tag">未命名</span>`}${r}${i}</div>`}function te(){let t=l.projectRoot;if(t?.path&&t.projects.length){let n=/^\/[A-Za-z]:/.test(t.path),i=t.elapsedMs?` · 耗时 ${(t.elapsedMs/1e3).toFixed(1)}s`:``,a=t.scannedAt?` · 上次探测 ${F(t.scannedAt)}`:``;e.textContent=`${t.host} · ${r(t.path,n)} · ${t.totalProjects??t.projects.length} 项目 / ${t.totalDatasets??0} 数据集${i}${a}`}else e.textContent=`指定存放所有 YOLO 项目的母文件夹，一键探测最新标注目录、任务类型与类名`;if(s.forEach(e=>e.classList.toggle(`active`,e.dataset.rdTask===v)),!t||!t.projects.length){u.innerHTML=`<div class="rd-empty">
					<h4>还没有探测过项目母文件夹</h4>
					<p>在上方选择数据所在主机（如 <code>Shenggu_PC</code>），点击 <b>选目录</b> 指定母文件夹（例如 <code>D:\\SundayLearning</code>），再点 <b>立即探测</b>。</p>
					<p>雷达会自动跳过空模板夹与非数据目录，按最新标注时间排序，并智能匹配 <code>class.txt</code> / <code>classes.txt</code> / 同名 <code>.txt</code> 类名文件与 HBB / OBB / Seg / Pose 任务类型。</p>
				</div>`;return}let n=o.value.trim().toLowerCase(),i=new Map,a=(t.recommendations||[]).filter(e=>S(e,n)),c=[];for(let e of t.projects){let t=e.datasets.filter(e=>S(e,n));if(t.length){c.push({...e,datasets:t});for(let e of t)i.set(e.path,e)}}for(let e of a)i.set(e.path,e);if(!c.length){u.innerHTML=`<div class="rd-empty">
					<h4>没有匹配 “${x(o.value.trim()||v.toUpperCase())}” 的数据集</h4>
					<p>试试清空关键词或切换回「全部」任务类型，也可以点击上方 <b>立即探测</b> 刷新最新文件夹。</p>
				</div>`;return}let d=a.length?`<section>
						<div class="rd-sec-head">
							<h4>最新活跃推荐</h4>
							<span>按最近标注时间智能排序 · 点击即填入</span>
						</div>
						<div class="rd-rec-grid">
							${a.slice(0,6).map(e=>{let n=G.datasetHost===t.host&&G.datasetPath===e.path,r=e.detectedTask===`mixed`||e.detectedTask===`unknown`?`hbb`:e.detectedTask;return`<button type="button" class="rd-rec-card ${n?`current`:``}" data-rd-pick="${x(e.path)}">
										<div class="rd-rc-top">
											<span class="rd-rc-proj" title="${x(e.relPath)}">${x(e.projectKey)}</span>
											<span class="rd-rc-fresh">${F(e.latestMtime)}</span>
										</div>
										<div class="rd-rc-main">
											<span class="rd-rc-folder">${x(e.folderLabel)}</span>
											<span class="pill pill-task-${r}">${x(e.detectedTask.toUpperCase())}</span>
										</div>
										<div class="rd-rc-stats">
											<span><b>${e.totalImages}</b> 图（<b>${e.labeledImages}</b> 已标）</span>
											<span>${N(e.totalBytes)}</span>
										</div>
										${C(e)}
									</button>`}).join(``)}
						</div>
					</section>`:``,f=`<section>
				<div class="rd-sec-head">
					<h4>全部探测到的项目（${c.length} 个项目 · ${c.reduce((e,t)=>e+t.datasets.length,0)} 个标注目录）</h4>
					<span>已自动跳过空模板目录，项目内按最新文件倒序</span>
				</div>
				<div class="rd-proj-list">
					${c.map(e=>{let r=n||y.has(e.projectKey)||e.datasets.length<=4?e.datasets:e.datasets.slice(0,4),i=e.datasets.length-r.length;return`<div class="rd-proj-group">
								<div class="rd-pg-head">
									<div class="rd-pg-title"><span>${x(e.projectKey)}</span></div>
									<div class="rd-pg-meta">
										<span>${e.datasets.length} 个目录 · ${e.totalImages} 图</span>
										<span>最新 ${F(e.latestMtime)}</span>
									</div>
								</div>
								<div class="rd-ds-rows">
									${r.map(e=>{let n=G.datasetHost===t.host&&G.datasetPath===e.path,r=e.detectedTask===`mixed`||e.detectedTask===`unknown`?`hbb`:e.detectedTask;return`<div class="rd-ds-row ${n?`current`:``}" role="button" tabindex="0" data-rd-pick="${x(e.path)}">
												<div class="rd-ds-left">
													<div class="rd-ds-line1">
														<b>${x(e.folderLabel)}</b>
														<span class="pill pill-task-${r}">${x(e.detectedTask.toUpperCase())}</span>
														<span class="rd-ds-rel" title="${x(e.relPath)}">${x(e.relPath)}</span>
													</div>
													<div class="rd-ds-line2">
														<span>${e.totalImages} 图（${e.labeledImages} 已标 · ${N(e.totalBytes)}）</span>
														${C(e)}
													</div>
												</div>
												<div class="rd-ds-right">
													<span class="rd-rc-fresh">${F(e.latestMtime)}</span>
													<button type="button" class="ys-btn ${n?`soft`:`primary`} xs" data-rd-pick="${x(e.path)}">${n?`✓ 当前`:`选用`}</button>
												</div>
											</div>`}).join(``)}
								</div>
								${i>0?`<button type="button" class="rd-pg-more" data-rd-expand="${x(e.projectKey)}">展开其余 ${i} 个标注目录 ▼</button>`:``}
							</div>`}).join(``)}
				</div>
			</section>`;u.innerHTML=d+f,u.querySelectorAll(`[data-rd-pick]`).forEach(e=>{e.addEventListener(`click`,n=>{n.stopPropagation();let r=i.get(e.dataset.rdPick);r&&(Vt.close(),tr(t.host,r))})}),u.querySelectorAll(`[data-rd-expand]`).forEach(e=>{e.addEventListener(`click`,()=>{y.add(e.dataset.rdExpand),te()})})}async function w(){let e=t.value.trim(),i=n.value.trim();if(!e)return X(`请先选择母文件夹所在的 SSH 主机`,`err`);if(!i)return X(`请先填写或选择母文件夹路径`,`err`);if(!b){ee(!0),Z(`busy`,`正在高速扫描 ${e} 母文件夹…`);try{let t=await er(e,i),a=/^\/[A-Za-z]:/.test(t.rootPath);n.value=r(t.rootPath,a),y.clear(),te(),m===`compose`?Q():m===`nodes`&&$(),Z(`happy`,`扫描完成！发现 ${t.totalProjects} 个项目 · ${t.totalDatasets} 个标注目录`),X(`🛰️ 探测完成（${(t.elapsedMs/1e3).toFixed(1)}s）：${t.totalProjects} 个项目 / ${t.totalDatasets} 个数据集`,`ok`)}catch(e){Z(`err`,`项目雷达扫描失败`),X(e instanceof Error?e.message:String(e),`err`)}finally{ee(!1)}}}i.onclick=()=>{let e=t.value||Ue();rr({title:`🛰️ 选择项目母文件夹（存放多个 YOLO 项目的根目录）`,host:e,initialPath:n.value.trim()||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:(e,i)=>{t.value=e;let a=/^\/[A-Za-z]:/.test(i);n.value=r(i,a),w()}})},a.onclick=()=>w(),n.onkeydown=e=>{e.key===`Enter`&&(e.preventDefault(),w())},o.oninput=()=>te(),s.forEach(e=>{e.onclick=()=>{v=e.dataset.rdTask||`all`,te()}}),d.onclick=()=>Vt.close(),f.onclick=()=>Vt.close(),ee(!1),te(),Vt.showModal()}async function rr(e){let i=e.mode===`file`,o=J.querySelector(`.fp-title`),l=J.querySelector(`.fp-host-sel`),u=J.querySelector(`.fp-back`),d=J.querySelector(`.fp-fwd`),f=J.querySelector(`.fp-up`),p=J.querySelector(`.fp-refresh`),m=J.querySelector(`.fp-star`),h=J.querySelector(`.fp-close`),g=J.querySelector(`.fp-cancel`),_=J.querySelector(`.fp-ok`),v=J.querySelector(`.fp-bookmarks`),y=J.querySelector(`.fp-places`),ee=J.querySelector(`.fp-recent`),S=J.querySelector(`.fp-crumbs`),C=J.querySelector(`.fp-path-form`),te=J.querySelector(`.fp-path`),w=J.querySelector(`.fp-path-cancel`),ne=J.querySelector(`.fp-edit-path`),T=J.querySelector(`.fp-filter`),E=J.querySelector(`.fp-list`),re=J.querySelector(`.fp-dir-meta`),D=J.querySelector(`.fp-sel-path`);o.textContent=e.title,T.placeholder=i?`筛选目录或文件…`:`筛选文件夹…`,l.innerHTML=c.map(e=>`<option value="${x(e.name)}">${x(e.name)}${e.hostname?` (${x(e.hostname)})`:``}</option>`).join(``);let O=e.host||Ue()||c[0]?.name||``;l.value=O,l.disabled=e.allowHostSwitch===!1;let k=!1,ae=`/`,A=``,j=[],M=null,oe=!1,se=!e.fileFilter,ce=[],P=-1,le=0,F=/\.(jpg|jpeg|png|bmp|webp|tif|tiff)$/i;function ue(e){J.dataset.loading=e?`1`:`0`}function de(){return i?oe&&M?M:``:M||A}function fe(){let e=de();D.textContent=e?`${O} · ${r(e,k)}`:i?`请先点选一个目标文件`:`—`,_.textContent=i?`✓ 选用此文件`:M?`✓ 选用选中文件夹`:`✓ 选用当前目录`,_.disabled=!e,u.disabled=P<=0,d.disabled=P<0||P>=ce.length-1;let t=!!(A&&R.bookmarks.some(e=>e.host===O&&e.path===A));m.classList.toggle(`starred`,t),m.textContent=t?`★ 已收藏`:`☆ 收藏`}function pe(){R.bookmarks.length?(v.innerHTML=R.bookmarks.map((e,t)=>`<div class="fp-side-row ${e.host===O&&e.path===A?`active`:``}">
							<button type="button" class="fp-side-btn" data-bm="${t}" title="${x(e.host)} · ${x(e.path)}">
								<i>${b(`star`)}</i><span>${x(e.label)}</span><small>${x(e.host)}</small>
							</button>
							<button type="button" class="fp-side-del" data-bm-del="${t}" title="取消收藏">×</button>
						</div>`).join(``),v.querySelectorAll(`[data-bm]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=R.bookmarks[Number(e.dataset.bm)];t&&(t.host===O?I(t.path,!0):ge(t.host,t.path))})}),v.querySelectorAll(`[data-bm-del]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),R.bookmarks.splice(Number(e.dataset.bmDel),1),He(!0),pe(),fe()})})):v.innerHTML=`<div class="fp-side-empty">点右上「☆ 收藏」钉住常用目录</div>`;let e=[{icon:`home`,label:`家目录`,path:ae}];if(k)for(let t of[`C`,`D`,`E`,`F`])e.push({icon:`device-floppy`,label:`${t}: 盘`,path:`/${t}:/`});else e.push({icon:`folder`,label:`根目录 /`,path:`/`});y.innerHTML=e.map(e=>`<div class="fp-side-row ${A.replace(/\/+$/,``)===e.path.replace(/\/+$/,``)?`active`:``}">
						<button type="button" class="fp-side-btn" data-place="${x(e.path)}"><i>${b(e.icon)}</i><span>${x(e.label)}</span></button>
					</div>`).join(``),y.querySelectorAll(`[data-place]`).forEach(e=>{e.addEventListener(`click`,()=>I(e.dataset.place,!0))});let t=Object.entries(R.lastPaths).filter(([,e])=>!!e).slice(0,6);t.length?(ee.innerHTML=t.map(([e,t])=>{let n=t.replace(/\/+$/,``).split(`/`).pop()||t;return`<div class="fp-side-row ${e===O&&t===A?`active`:``}">
							<button type="button" class="fp-side-btn" data-rec-h="${x(e)}" data-rec-p="${x(t)}" title="${x(e)} · ${x(t)}">
								<i>${b(`history`)}</i><span>${x(n)}</span><small>${x(e)}</small>
							</button>
						</div>`}).join(``),ee.querySelectorAll(`[data-rec-h]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.recH,n=e.dataset.recP;t===O?I(n,!0):ge(t,n)})})):ee.innerHTML=`<div class="fp-side-empty">浏览后自动记住</div>`}function me(){let e=A.replace(/\/+$/,``),t=[];if(k&&/^\/[A-Za-z]:/.test(A)){let n=e.split(`/`).filter(Boolean),r=``;for(let e=0;e<n.length;e++)r+=`/`+n[e],t.push({label:e===0?`${n[e]}\\`:n[e],path:e===0?`${r}/`:r})}else{t.push({label:`/`,path:`/`});let n=e.split(`/`).filter(Boolean),r=``;for(let e of n)r+=`/`+e,t.push({label:e,path:r})}S.innerHTML=t.map((e,n)=>`${n>0?`<span class="fp-crumb-sep">›</span>`:``}<button type="button" class="fp-crumb ${n===t.length-1?`last`:``}" data-cp="${x(e.path)}">${x(e.label)}</button>`).join(``),S.scrollLeft=S.scrollWidth,S.querySelectorAll(`.fp-crumb`).forEach(e=>{e.addEventListener(`click`,()=>I(e.dataset.cp,!0))})}function he(){let t=T.value.trim().toLowerCase(),r=j.filter(e=>(e.type===`dir`||e.type===`dir-link`)&&(!t||e.name.toLowerCase().includes(t))),a=j.filter(e=>e.type===`dir`||e.type===`dir-link`),o=j.filter(e=>e.type!==`dir`&&e.type!==`dir-link`),s=i?o.filter(n=>t&&!n.name.toLowerCase().includes(t)?!1:!se&&e.fileFilter&&!t?e.fileFilter.test(n.name):!0):[],c=i&&!se&&e.fileFilter&&!t?Math.max(0,o.length-s.length):0,l=o.filter(e=>F.test(e.name)).length,u=o.filter(e=>/\.txt$/i.test(e.name)).length;if(!r.length&&!s.length)E.innerHTML=`<div class="fp-empty">${t?`没有名称包含 “${x(t)}” 的项目`:i?c?`当前目录没有匹配筛选的文件（另有 <b>${c}</b> 个其它文件，可点下方「显示全部」）`:`此目录下没有子文件夹或可选文件`:l||u?`这里已是底层数据目录（含 <b>${l}</b> 张图片、<b>${u}</b> 个 .txt）<br/>直接点右下角 <b>✓ 选用当前目录</b> 即可！`:`此目录下没有子文件夹`}</div>`;else{let e=r.map(e=>{let t=n(A,e.name),r=!oe&&M===t?`selected`:``;return`<div class="fp-item ${r}" role="option" aria-selected="${r?`true`:`false`}" data-full="${x(t)}" data-kind="dir">
							<div class="fp-item-name"><i>${b(`folder`)}</i><span>${x(e.name)}</span></div>
							<div class="fp-item-acts">
								<button type="button" class="ys-btn soft xs" data-fp-open="${x(t)}">进入</button>
								${i?``:`<button type="button" class="ys-btn primary xs" data-fp-pick="${x(t)}">✓ 选用</button>`}
							</div>
						</div>`}).join(``),t=s.map(e=>{let t=n(A,e.name),r=oe&&M===t?`selected`:``,i=/python/i.test(e.name)?`brand-python`:/\.(pt|onnx|engine)$/i.test(e.name)?`package`:`file-text`;return`<div class="fp-item is-file ${r}" role="option" aria-selected="${r?`true`:`false`}" data-full="${x(t)}" data-kind="file">
							<div class="fp-item-name"><i>${b(i)}</i><span class="mono">${x(e.name)}</span>${e.size?`<small class="fp-fsize">${N(e.size)}</small>`:``}</div>
							<div class="fp-item-acts">
								<button type="button" class="ys-btn primary xs" data-fp-pick="${x(t)}">✓ 选用</button>
							</div>
						</div>`}).join(``);E.innerHTML=e+t,E.querySelectorAll(`.fp-item`).forEach(e=>{let t=e.dataset.full,n=e.dataset.kind===`file`;e.addEventListener(`click`,e=>{e.target.closest(`button`)||(M===t&&oe===n?(M=null,oe=!1):(M=t,oe=n),E.querySelectorAll(`.fp-item`).forEach(e=>{let t=e.dataset.full===M&&e.dataset.kind===`file`===oe;e.classList.toggle(`selected`,t),e.setAttribute(`aria-selected`,t?`true`:`false`)}),fe())}),e.addEventListener(`dblclick`,()=>{n?_e(t):I(t,!0)})}),E.querySelectorAll(`[data-fp-open]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),I(e.dataset.fpOpen,!0)})}),E.querySelectorAll(`[data-fp-pick]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),_e(e.dataset.fpPick)})})}let d=i&&e.fileFilter?`<button type="button" class="fp-meta-toggle">${se?`仅看匹配文件`:`显示全部文件 (${o.length})`}</button>`:``;re.innerHTML=`<span>本层：<b>${a.length}</b> 个文件夹${l?` · <b>${l}</b> 张图片`:``}${u?` · <b>${u}</b> 个 .txt`:``}${o.length&&!l&&!u?` · <b>${o.length}</b> 个文件`:``} ${d}</span><span>${i?`双击文件夹进入 · 双击文件选用`:`单击高亮 · 双击进入`}</span>`,re.querySelector(`.fp-meta-toggle`)?.addEventListener(`click`,()=>{se=!se,he()})}async function I(t,n,r=!1,i=!1){let a=++le,o=`${O}::${t}`;ue(!0);try{let i=!r&&Ee.has(o)?Ee.get(o):await s.listDir(O,t);if(a!==le)return!1;if(Ee.set(o,i),Ee.size>40){let e=Ee.keys().next().value;e&&Ee.delete(e)}return A=t,j=i,M=null,oe=!1,T.value=``,C.hidden=!0,S.hidden=!1,n&&(ce=ce.slice(0,P+1),ce[ce.length-1]!==t&&(ce.push(t),P=ce.length-1)),R.lastPaths[O]=t,e.asDatasetHost&&(R.datasetHost=O),ie.set(R),me(),he(),pe(),fe(),E.scrollTop=0,!0}catch(e){return a===le&&(i||(X(e instanceof Error?e.message:String(e),`err`),A||(E.innerHTML=`<div class="fp-err">${x(e instanceof Error?e.message:String(e))}</div>`))),!1}finally{a===le&&ue(!1)}}async function ge(e,n){O=e,l.value=e,ce=[],P=-1,M=null,oe=!1,ue(!0);try{let r=De.get(e);r||(r=await s.connect(e),De.set(e,r)),k=r.windows,ae=r.home;let i=n?t(n,k):R.lastPaths[e]?t(R.lastPaths[e],k):ae,o=await I(i,!0,!1,i!==ae);if(!o&&i!==ae){let e=a(i);e&&e!==i&&(o=await I(e,!0,!1,e!==ae))}!o&&i!==ae&&await I(ae,!0)}catch(t){ue(!1),E.innerHTML=`<div class="fp-err">无法连接 ${x(e)}：${x(t instanceof Error?t.message:String(t))}</div>`}}function _e(t){if(!t)return;We(O,a(t)||t,!!e.asDatasetHost),J.close();let n=e.nativePathResult?r(t,k):t;e.onSelect(O,n)}l.onchange=()=>ge(l.value),u.onclick=()=>{P>0&&(P--,I(ce[P],!1))},d.onclick=()=>{P<ce.length-1&&(P++,I(ce[P],!1))},f.onclick=()=>A&&I(a(A),!0),p.onclick=()=>A&&I(A,!1,!0),m.onclick=()=>{if(!A)return;let e=R.bookmarks.findIndex(e=>e.host===O&&e.path===A);if(e>=0)R.bookmarks.splice(e,1),X(`已取消收藏该目录`,`info`);else{let e=A.replace(/\/+$/,``).split(`/`).pop()||A;R.bookmarks.unshift({host:O,path:A,label:e}),X(`已收藏目录「${e}」到左侧快捷栏`,`ok`)}He(!0),pe(),fe()},ne.onclick=()=>{te.value=r(A,k),S.hidden=!0,C.hidden=!1,te.focus(),te.select()},w.onclick=()=>{C.hidden=!0,S.hidden=!1},C.onsubmit=e=>{e.preventDefault();let n=te.value.trim();n&&I(t(n,k),!0)},T.oninput=()=>he(),_.onclick=()=>_e(de()),h.onclick=()=>J.close(),g.onclick=()=>J.close();let ve=e=>{J.open&&document.activeElement!==te&&document.activeElement!==T&&(e.key===`Enter`&&M?(e.preventDefault(),oe?_e(M):I(M,!0)):e.key===`Backspace`&&A&&(e.preventDefault(),I(a(A),!0)))};window.addEventListener(`keydown`,ve),J.onclose=()=>{window.removeEventListener(`keydown`,ve),He(!0)},E.innerHTML=`<div class="fp-empty">正在读取 ${x(O||`远程主机`)} 目录…</div>`,re.innerHTML=``,D.textContent=`—`,J.showModal(),pe(),O?ge(O,e.initialPath):E.innerHTML=`<div class="fp-err">请先在上方选择一台 SSH 主机</div>`}async function ir(e,t){let n=`${e}::${t}`,r=Te.get(n);if(r)return r;let{url:i,revoke:a}=await s.rawImageUrl(e,t);try{let e=await new Promise((e,t)=>{let n=new Image;n.onload=()=>{let t=Math.min(1,260/Math.max(n.naturalWidth||1,n.naturalHeight||1)),r=Math.max(1,Math.round((n.naturalWidth||1)*t)),a=Math.max(1,Math.round((n.naturalHeight||1)*t)),o=document.createElement(`canvas`);o.width=r,o.height=a;let s=o.getContext(`2d`);s?(s.drawImage(n,0,0,r,a),e(o.toDataURL(`image/jpeg`,.72))):e(i)},n.onerror=()=>t(Error(`decode failed`)),n.src=i});if(Te.size>240){let e=Te.keys().next().value;e&&Te.delete(e)}return Te.set(n,e),e}finally{a()}}async function ar(e){let t=e.mode===`train_split`,n=Y.querySelector(`.sp-title`),r=Y.querySelector(`.sp-ds-meta`),i=Y.querySelector(`.sp-saved-sel`),a=Y.querySelector(`.sp-del-saved`),o=Y.querySelector(`.sp-close`),c=Y.querySelector(`.sp-search`),u=Y.querySelector(`.sp-cls-filter`),d=Y.querySelector(`.sp-diff-filter`),f=Y.querySelector(`.sp-sort-sel`),p=Array.from(Y.querySelectorAll(`[data-sp-bucket]`)),m=Array.from(Y.querySelectorAll(`[data-sp-view]`)),h=Y.querySelector(`.sp-prefill-diff`),g=Y.querySelector(`.sp-prefill-random`),_=Y.querySelector(`.sp-sel-filtered`),v=Y.querySelector(`.sp-unsel-filtered`),y=Y.querySelector(`.sp-clear-val`),ee=Y.querySelector(`.sp-summary-txt`),S=Y.querySelector(`.sp-cls-breakdown`),C=Y.querySelector(`.sp-grid`),te=Y.querySelector(`.sp-prev-page`),w=Y.querySelector(`.sp-next-page`),ne=Y.querySelector(`.sp-page-info`),T=Y.querySelector(`.sp-name-inp`),E=Y.querySelector(`.sp-note-inp`),re=Y.querySelector(`.sp-save-btn`),D=Y.querySelector(`.sp-cancel`),O=Y.querySelector(`.sp-apply-btn`),ie=`${Math.round((e.trainRatio??.8)*100)}/${Math.round((1-(e.trainRatio??.8))*100)}`;n.textContent=t?`自定义训练 / 验证集划分`:`选择统一评测验证集图片`,r.textContent=`${e.host}:${e.path}`,h.textContent=t?`${ie} 三档均衡预填`:`三档均衡抽 30 张`,g.textContent=t?`${ie} 随机预填`:`随机抽 30 张`,_.textContent=t?`当前筛选→验证`:`全选当前筛选`,v.textContent=t?`当前筛选→训练`:`取消当前筛选`,p.forEach(e=>{e.dataset.spBucket===`val`&&(e.textContent=t?`验证集`:`已选评测`),e.dataset.spBucket===`train`&&(e.textContent=t?`训练集`:`未选图片`)});let k=[],ae={...e.classNames||{}},A=new Set(e.initialValRels||[]),j=e.initialSplitId??null,M=``,oe=`all`,se=`grid`,ce=`all`,N=`all`,P=`name`,le=``,F=1,ue=-1,de=0;c.value=``,d.value=`all`,f.value=`name`,T.value=``,E.value=``;let fe=e=>e===`hard`?{label:`困难`,cls:`hard`}:e===`medium`?{label:`中等`,cls:`medium`}:{label:`简单`,cls:`easy`},pe=()=>{let t=Tt(e.host,e.path);i.innerHTML=`<option value="">已保存划分（${t.length} 份）…</option>`+t.map(e=>`<option value="${x(e.id)}" ${e.id===j?`selected`:``}>${x(e.name)}（${e.valCount} 张）</option>`).join(``);let n=t.find(e=>e.id===j);a.hidden=!n,n&&(M=n.name,T.value.trim()||(T.value=n.name),!E.value.trim()&&n.note&&(E.value=n.note))},me=()=>{let e=le.trim().toLowerCase(),t=k.filter(t=>{let n=A.has(t.rel);if(oe===`val`&&!n||oe===`train`&&n||N!==`all`&&(t.difficulty||`easy`)!==N)return!1;if(ce===`bg`){if(t.classes.length>0)return!1}else if(ce!==`all`){let e=Number(ce);if(!t.classes.includes(e))return!1}return!(e&&!t.rel.toLowerCase().includes(e)&&!t.name.toLowerCase().includes(e))});return P===`hard_first`?t.sort((e,t)=>(t.difficultyScore??0)-(e.difficultyScore??0)||t.objects-e.objects):P===`easy_first`?t.sort((e,t)=>(e.difficultyScore??0)-(t.difficultyScore??0)||e.objects-t.objects):P===`objects_desc`?t.sort((e,t)=>t.objects-e.objects||(t.difficultyScore??0)-(e.difficultyScore??0)):P===`overlap_desc`&&t.sort((e,t)=>(t.overlapRatio??0)-(e.overlapRatio??0)||(t.maxIou??0)-(e.maxIou??0)),t},he=()=>{let e=k.length,n=k.reduce((e,t)=>e+ +!!A.has(t.rel),0),r=e-n,i=e?(r/e*100).toFixed(1):`0.0`,a=e?(n/e*100).toFixed(1):`0.0`;t?(ee.innerHTML=`<span>共 <b>${e}</b> 张</span><span>训练集 <b>${r}</b> (${i}%)</span><span style="color:var(--accent);">验证集 <b>${n}</b> (${a}%)</span>`,O.textContent=n>0?`应用自定义划分 (${n} 验 / ${r} 训)`:`返回自动划分`):(ee.innerHTML=`<span>共 <b>${e}</b> 张</span><span style="color:var(--accent);">已选评测验证图 <b>${n}</b> 张 (${a}%)</span>`,O.textContent=`使用已选 ${n} 张图评测`);let o={easy:[0,0],medium:[0,0],hard:[0,0]},s=new Map,c=0,l=0;for(let e of k){let t=A.has(e.rel),n=e.difficulty||`easy`;if(t?o[n][1]++:o[n][0]++,!e.classes.length)t?l++:c++;else for(let n of e.classes){let e=s.get(n)??[0,0];t?e[1]++:e[0]++,s.set(n,e)}}let u=[];if(k.some(e=>typeof e.difficultyScore==`number`))for(let e of[`easy`,`medium`,`hard`]){let[n,r]=o[e];if(n+r===0)continue;let i=fe(e);u.push(`<span class="sp-cls-pill tier-${i.cls}" title="${i.label}档样本分布">${i.label}: ${t?`${n}训/${r}验`:`${r}/${n+r}`}</span>`)}for(let e of Array.from(s.keys()).sort((e,t)=>e-t)){let[r,i]=s.get(e),a=ae[String(e)]||`class_${e}`,o=t?n>0&&(r===0||i===0):!1;u.push(`<span class="sp-cls-pill ${o?`warn`:``}" title="${o?`该类别在训练集或验证集中为 0 张`:``}">${x(a)}: ${t?`${r}训/${i}验`:`${i}/${r+i}`}</span>`)}c+l>0&&u.push(`<span class="sp-cls-pill">背景图: ${t?`${c}训/${l}验`:`${l}/${c+l}`}</span>`),S.innerHTML=u.slice(0,12).join(``),p.forEach(i=>{i.classList.toggle(`active`,i.dataset.spBucket===oe),i.dataset.spBucket===`all`&&(i.textContent=`全部 (${e})`),i.dataset.spBucket===`val`&&(i.textContent=`${t?`验证集`:`已选`} (${n})`),i.dataset.spBucket===`train`&&(i.textContent=`${t?`训练集`:`未选`} (${r})`)})},I=()=>{de++;let n=de,r=me(),i=Math.max(1,Math.ceil(r.length/36));F>i&&(F=i),F<1&&(F=1);let a=(F-1)*36,o=r.slice(a,a+36);if(ne.textContent=`${F} / ${i}（${r.length} 张）`,te.disabled=F<=1,w.disabled=F>=i,C.classList.toggle(`list-mode`,se===`list`),!o.length)C.innerHTML=`<div class="ds-placeholder" style="grid-column:1/-1;">当前筛选条件下没有匹配的图片</div>`;else if(C.innerHTML=o.map((n,r)=>{let i=A.has(n.rel),o=a+r,s=n.classes.length?n.classes.slice(0,2).map(e=>ae[String(e)]||`#${e}`).join(`, `)+(n.classes.length>2?`…`:``):`背景图`,c=t?i?`验证`:`训练`:i?`已选`:`未选`,l=Te.get(`${e.host}::${n.imagePath}`),u=fe(n.difficulty),d=typeof n.difficultyScore==`number`?` ${Math.round(n.difficultyScore)}`:``,f=n.difficultyReason?`${u.label} (${n.difficultyScore??0}分)：${n.difficultyReason}`:u.label,p=n.difficultyReason||`${n.objects} 框${n.origSplit?` · 原${n.origSplit}`:``}`;return`<div class="sp-card ${i?`is-val`:``}" data-sp-rel="${x(n.rel)}" data-sp-idx="${o}" title="${x(f)}">
						${se===`grid`?`<div class="sp-thumb-wrap" data-sp-thumb="${x(n.imagePath)}">
										${l?`<img src="${l}" alt="${x(n.name)}" />`:`<span class="sp-thumb-ph">加载中…</span>`}
										<span class="sp-role-badge">${c}</span>
										<span class="sp-diff-badge ${u.cls}">${u.label}${d}</span>
										<button type="button" class="sp-zoom-btn" data-sp-zoom="${x(n.rel)}" title="大图 + 标注框预览">${b(`zoom-in`)}</button>
									</div>`:`<span class="sp-list-badge">${c}</span><span class="sp-diff-badge inline ${u.cls}">${u.label}${d}</span>`}
						<div class="sp-card-meta">
							<div class="sp-card-name" title="${x(n.rel)}">${x(n.rel)}</div>
							<div class="sp-card-sub">
								<span>${x(s)}</span>
								<span title="${x(p)}">${x(p)}</span>
							</div>
						</div>
						${se===`list`?`<button type="button" class="sp-list-zoom" data-sp-zoom="${x(n.rel)}" title="大图 + 标注框预览">${b(`zoom-in`)}</button>`:``}
					</div>`}).join(``),C.querySelectorAll(`.sp-card`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target.closest(`[data-sp-zoom]`))return;let n=e.dataset.spRel,i=Number(e.dataset.spIdx),a=!A.has(n);if(t.shiftKey&&ue>=0&&ue<r.length){let e=Math.min(ue,i),t=Math.max(ue,i);for(let n=e;n<=t;n++)a?A.add(r[n].rel):A.delete(r[n].rel)}else a?A.add(n):A.delete(n);ue=i,j=null,pe(),he(),I()})}),C.querySelectorAll(`[data-sp-zoom]`).forEach(t=>{t.addEventListener(`click`,n=>{n.stopPropagation();let r=t.dataset.spZoom,i=k.find(e=>e.rel===r);i&&or({host:e.host,path:e.path,windows:!1,layout:`flat`,totalImages:1,labeledImages:+!!i.labelPath,backgroundImages:+!i.labelPath,emptyLabelFiles:0,orphanLabels:0,totalBytes:i.size,detectedTask:e.task,colHist:{},poseKpts:e.poseKpts??null,classCounts:{},classNames:ae,classNamesSource:``,warnings:[],samples:[{name:i.rel,imagePath:i.imagePath,labelPath:i.labelPath,size:i.size,objects:i.objects,classes:i.classes}]},ae)})}),se===`grid`){let t=o.filter(t=>!Te.has(`${e.host}::${t.imagePath}`)),r=0,i=async()=>{for(;r<t.length;){if(n!==de||!Y.open)return;let i=t[r++];try{let t=await ir(e.host,i.imagePath);if(n!==de||!Y.open)return;let r=C.querySelector(`.sp-thumb-wrap[data-sp-thumb="${CSS.escape(i.imagePath)}"]`);if(r){let e=r.querySelector(`.sp-thumb-ph`);if(e){let n=document.createElement(`img`);n.src=t,n.alt=i.name,e.replaceWith(n)}}}catch{if(n!==de)return;let e=C.querySelector(`.sp-thumb-wrap[data-sp-thumb="${CSS.escape(i.imagePath)}"]`)?.querySelector(`.sp-thumb-ph`);e&&(e.textContent=`预览失败`)}}};for(let e=0;e<Math.min(4,t.length);e++)i()}};i.onchange=()=>{let t=i.value;if(!t){j=null,M=``,a.hidden=!0;return}let n=Tt(e.host,e.path).find(e=>e.id===t);n&&(j=n.id,M=n.name,A=new Set(n.valRels),T.value=n.name,E.value=n.note||``,a.hidden=!1,he(),I(),X(`已载入划分「${n.name}」（${n.valRels.length} 张验证集）`,`ok`))},a.onclick=async()=>{if(!j)return;let t=Tt(e.host,e.path).find(e=>e.id===j);if(t&&confirm(`确定删除已保存的划分「${t.name}」？`))try{await s.deleteDatasetSplit(t.id),l.datasetSplits=(l.datasetSplits||[]).filter(e=>e.id!==t.id),j=null,M=``,pe(),X(`已删除划分「${t.name}」`,`info`)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}},c.oninput=()=>{le=c.value,F=1,ue=-1,I()},u.onchange=()=>{ce=u.value,F=1,ue=-1,I()},d.onchange=()=>{N=d.value,F=1,ue=-1,I()},f.onchange=()=>{P=f.value,F=1,ue=-1,I()},p.forEach(e=>{e.onclick=()=>{oe=e.dataset.spBucket,F=1,ue=-1,he(),I()}}),m.forEach(e=>{e.onclick=()=>{se=e.dataset.spView,m.forEach(e=>e.classList.toggle(`active`,e.dataset.spView===se)),I()}}),h.onclick=()=>{if(!k.length)return;let n=t?Math.max(.02,Math.min(.5,1-(e.trainRatio??.8))):Math.min(1,30/Math.max(1,k.length)),r=new Set,i=new Map;for(let e of k){let t=e.objects<=0?`bg`:e.difficulty||`easy`,n=i.get(t)??[];n.push(e),i.set(t,n)}for(let e of[`hard`,`medium`,`easy`,`bg`]){let a=i.get(e);if(!a||!a.length)continue;let o=a.length===1?+!t:Math.max(1,Math.min(a.length-+!!t,Math.round(a.length*n))),s=new Map;for(let e of a){let t=e.classes.length?Math.min(...e.classes):-1,n=s.get(t)??[];n.push(e),s.set(t,n)}let c=[];for(let e of s.values()){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}c.push(t)}c.sort((e,t)=>e.length-t.length);let l=0,u=0;for(;l<o&&u<a.length;){let e=!1;for(let t of c){if(l>=o)break;let n=t.pop();n&&(r.add(n.rel),l++,e=!0)}if(!e)break;u++}}t&&r.size>=k.length&&k.length>1&&r.delete(k[0].rel),A=r,j=null,pe(),he(),I(),X(`已按简单/中等/困难三档严格均衡预填 ${A.size} 张验证图 ✨`,`ok`)},g.onclick=()=>{if(!k.length)return;let n=new Map;for(let e of k){let t=e.classes.length?Math.min(...e.classes):-1,r=n.get(t)??[];r.push(e),n.set(t,r)}let r=new Set,i=t?Math.max(.02,Math.min(.5,1-(e.trainRatio??.8))):Math.min(1,30/Math.max(1,k.length));for(let e of n.values()){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}let n=Math.max(+(e.length>=2),Math.round(e.length*i));for(let e=0;e<Math.min(n,t.length);e++)r.add(t[e].rel)}t&&r.size>=k.length&&k.length>1&&r.delete(k[0].rel),A=r,j=null,pe(),he(),I(),X(`已分层随机预填 ${A.size} 张验证图，现在可自由增删微调 ✨`,`ok`)},_.onclick=()=>{for(let e of me())A.add(e.rel);j=null,pe(),he(),I()},v.onclick=()=>{for(let e of me())A.delete(e.rel);j=null,pe(),he(),I()},y.onclick=()=>{A.clear(),j=null,pe(),he(),I()},te.onclick=()=>{F>1&&(F--,I())},w.onclick=()=>{F++,I()},re.onclick=async()=>{let t=k.filter(e=>A.has(e.rel)).map(e=>e.rel);if(!t.length)return X(`请至少选择 1 张图片作为验证集再保存`,`err`);let n=T.value.trim();if(!n)return T.focus(),X(`请先填写划分名称（如「核心难例验证集」）`,`err`);let r=Tt(e.host,e.path).find(e=>e.id===j&&e.name===n);re.disabled=!0;try{let i=await s.saveDatasetSplit({id:r?.id,name:n,note:E.value.trim(),datasetHost:e.host,datasetPath:e.path,valRels:t,totalImages:k.length}),a=(l.datasetSplits||[]).filter(e=>e.id!==i.id);l.datasetSplits=[i,...a],j=i.id,M=i.name,pe(),X(`已保存划分「${i.name}」（${i.valCount} 张验证集），训练与统一评测均可直接选用 ✓`,`ok`)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}finally{re.disabled=!1}};let ge=()=>{de++,Y.close()};o.onclick=ge,D.onclick=ge,O.onclick=()=>{let n=k.filter(e=>A.has(e.rel)).map(e=>e.rel);if(t&&n.length>0&&n.length>=k.length)return X(`不能把全部图片都分给验证集，请至少保留 1 张训练集图片`,`err`);if(!t&&!n.length)return X(`请至少勾选 1 张评测验证图片`,`err`);let r=M||T.value.trim();ge(),e.onApply({valRels:n,splitId:j,splitName:r})},C.innerHTML=`<div class="ds-placeholder" style="grid-column:1/-1;">正在读取 ${x(e.host)}:${x(e.path)} 下的全部图片列表…</div>`,ee.textContent=`正在加载数据集图片列表…`,S.innerHTML=``,pe(),Y.showModal();try{let t=`${wt(e.host,e.path)}::${e.task||``}`,n=we.get(t),[r,i]=await Promise.all([n?Promise.resolve(n):s.listDatasetImages(e.host,e.path,e.task),s.listDatasetSplits().catch(()=>l.datasetSplits||[])]);if(n=r,we.set(t,n),we.size>6){let e=we.keys().next().value;e&&we.delete(e)}l.datasetSplits=i,k=n.items||[],ae={...n.classNames||{},...e.classNames||{}};let a=n.difficultySummary,o=a?.easy??k.filter(e=>(e.difficulty||`easy`)===`easy`).length,c=a?.medium??k.filter(e=>e.difficulty===`medium`).length,f=a?.hard??k.filter(e=>e.difficulty===`hard`).length;d.innerHTML=`<option value="all">全部难度 (${k.length})</option><option value="hard">困难 (${f})</option><option value="medium">中等 (${c})</option><option value="easy">简单 (${o})</option>`;let p=new Set;for(let e of k)for(let t of e.classes)p.add(t);let m=Array.from(p).sort((e,t)=>e-t);u.innerHTML=`<option value="all">全部类别 (${k.length})</option><option value="bg">仅无标注背景图</option>`+m.map(e=>`<option value="${e}">${e}: ${x(ae[String(e)]||`class_${e}`)}</option>`).join(``),pe(),he(),I()}catch(e){C.innerHTML=`<div class="ds-placeholder" style="grid-column:1/-1;color:var(--ys-err);">读取数据集图片失败：${x(e instanceof Error?e.message:String(e))}</div>`}}function or(e,t){let n=e??G.datasetScan,r=t??G.classNames;if(!n||!n.samples.length)return;let i=0,a=null,o=n.detectedTask===`hbb`||n.detectedTask===`obb`||n.detectedTask===`seg`||n.detectedTask===`pose`?n.detectedTask:G.task,c=Ht.querySelector(`.pv-canvas`),l=Ht.querySelector(`.pv-info`),u=Ht.querySelector(`.pv-prev`),d=Ht.querySelector(`.pv-next`),f=Ht.querySelector(`.pv-filter`);f.innerHTML=`<option value="all">全部样本 (${n.samples.length})</option>`+Object.entries(r).sort((e,t)=>Number(e[0])-Number(t[0])).map(([e,t])=>`<option value="${e}">仅含类别 ${e}: ${x(t)}</option>`).join(``);let p=()=>{let e=f.value;if(e===`all`)return n.samples;let t=Number(e);return n.samples.filter(e=>e.classes.includes(t))};async function m(){let e=p();if(!e.length){l.textContent=`该筛选下没有样本`;return}i=(i%e.length+e.length)%e.length;let t=e[i];l.textContent=`[${i+1}/${e.length}] ${t.name} · 加载中…`,a?.(),a=null;try{let[{url:u,revoke:d},f]=await Promise.all([s.rawImageUrl(n.host,t.imagePath),t.labelPath?s.readText(n.host,t.labelPath).catch(()=>``):Promise.resolve(``)]);a=d;let p=new Image;p.onload=()=>{let a=h(c,p,f,o,r,n.poseKpts??G.poseKpts);l.textContent=`[${i+1}/${e.length}] ${t.name} · ${p.naturalWidth}×${p.naturalHeight} · ${a} 个目标 (${o.toUpperCase()})`},p.src=u}catch(e){l.textContent=`加载失败：${e instanceof Error?e.message:String(e)}`}}u.onclick=()=>{i--,m()},d.onclick=()=>{i++,m()},f.onchange=()=>{i=0,m()};let g=e=>{Ht.open&&(e.key===`ArrowLeft`?(i--,m()):e.key===`ArrowRight`&&(i++,m()))};window.addEventListener(`keydown`,g),Ht.onclose=()=>{window.removeEventListener(`keydown`,g),a?.()},Ht.showModal(),m()}function sr(e,t){let n=Ut.querySelector(`img`),r=Ut.querySelector(`.lb-cap`);n.src=e,r.textContent=t,Ut.showModal()}Ut.addEventListener(`click`,e=>{e.target===Ut&&Ut.close()});let cr=K(`.ys-rail`),lr=K(`[data-act="toggle-rail"]`);lr.addEventListener(`click`,()=>{cr.hidden=!cr.hidden,lr.setAttribute(`aria-expanded`,String(!cr.hidden)),lr.title=cr.hidden?`展开任务栏`:`收起任务栏`}),i.querySelector(`[data-nav="compose"]`)?.addEventListener(`click`,()=>yn(`compose`)),i.querySelector(`[data-nav="nodes"]`)?.addEventListener(`click`,()=>yn(`nodes`)),i.querySelectorAll(`.ys-filter-btn`).forEach(e=>{e.addEventListener(`click`,()=>{v=e.dataset.filter,vn()})}),i.querySelector(`[data-act="refresh-runs"]`)?.addEventListener(`click`,async()=>{Z(`busy`,`正在刷新远程任务状态…`);try{f=await s.listRuns(!0),vn(),m===`run`&&w&&await zn(!0),X(`已同步所有节点任务状态`,`ok`),Z(`happy`,`状态已同步 ✨`)}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}});let ur=Bt.querySelector(`.cd-url`),dr=Bt.querySelector(`.cd-token`),fr=Bt.querySelector(`.cd-error`);function pr(e){let t=e.match(/#?.*server=([^&\s]+)&token=([^&\s]+)/)??e.match(/token=([^&\s]+)/);return t?t.length>=3?(ur.value=decodeURIComponent(t[1]),dr.value=decodeURIComponent(t[2]),!0):(dr.value=decodeURIComponent(t[1]),!0):!1}ur.addEventListener(`input`,()=>pr(ur.value.trim())),dr.addEventListener(`input`,()=>pr(dr.value.trim())),kt.addEventListener(`click`,()=>{let e=A.get();ur.value=e?.url??`http://127.0.0.1:8765`,dr.value=e?.token??``,fr.textContent=``,Bt.showModal()}),Bt.querySelector(`form`)?.addEventListener(`submit`,async e=>{if(e.submitter?.value===`cancel`)return;e.preventDefault(),pr(ur.value.trim()),pr(dr.value.trim());let t=ur.value.trim(),n=dr.value.trim();if(!t){fr.textContent=`请填写服务地址（如 http://127.0.0.1:8765）`;return}if(!n){fr.textContent=`请填写访问令牌 Token（或直接把菜单栏 Copy Link 的整条链接粘贴进来）`;return}fr.textContent=`正在连接…`;let r=await en(t,n,!1);r?fr.textContent=r:Bt.close()}),At.addEventListener(`click`,()=>{A.set(null),$t(new d)}),(async()=>{let e=qt();if(e&&!await en(e.url,e.token,!1))return;let t=A.get();(!t||await en(t.url,t.token,!0))&&await $t(new d)})()}var xe=document.querySelector(`.yolo-studio`);xe&&be(xe);