import{c as e,l as t,s as n,t as r,u as i}from"./backend.B0J7feXh.js";var a=class{base;token;live=!0;label;constructor(e,t){this.base=e,this.token=t,this.label=e.replace(/^https?:\/\//,``)}url(e,t={},n=!1){let r=new URL(e,this.base);for(let[e,n]of Object.entries(t))n!==``&&n!==void 0&&r.searchParams.set(e,String(n));return n&&r.searchParams.set(`token`,this.token),r.toString()}async call(e,t,n={},i,a){let o;try{o=await fetch(this.url(t,n),{method:e,headers:{Authorization:`Bearer ${this.token}`,...i===void 0?{}:{"Content-Type":`application/json`}},body:i===void 0?void 0:JSON.stringify(i),signal:a})}catch(e){throw a?.aborted||e instanceof DOMException&&e.name===`AbortError`?e:new r(`无法连接本地 Sunday Server (${this.label})，请确认服务已启动`,0)}let s={};try{s=await o.json()}catch{if(o.ok)throw new r(`服务端返回了无效 JSON (${t})`,o.status)}if(!o.ok)throw new r(String(s.error??`HTTP ${o.status}`),o.status,s);return s}ping(){return this.call(`GET`,`/api/ping`)}hosts(){return this.call(`GET`,`/api/hosts`)}connect(e){return this.call(`POST`,`/api/connect`,{host:e})}async listDir(e,t){return(await this.call(`GET`,`/api/fs/list`,{host:e,path:t})).entries}async readText(e,t){return(await this.call(`GET`,`/api/fs/read`,{host:e,path:t})).content??``}async rawImageUrl(e,t){let n=await fetch(this.url(`/api/fs/raw`,{host:e,path:t}),{headers:{Authorization:`Bearer ${this.token}`}});if(!n.ok)throw new r(`无法读取图片 (HTTP ${n.status})`,n.status);let i=await n.blob(),a=URL.createObjectURL(i);return{url:a,revoke:()=>URL.revokeObjectURL(a)}}getConfig(){return this.call(`GET`,`/api/yolo/config`)}async saveConfig(e){await this.call(`PUT`,`/api/yolo/config`,{},e)}discover(e,t,n=``){return this.call(`POST`,`/api/yolo/discover`,{},{host:e,runtime:t,wslDistro:n})}probe(e,t,n,r=``,i=``,a=``){return this.call(`POST`,`/api/yolo/probe`,{},{host:e,runtime:t,python:n,wslDistro:r,profileId:i,workspace:a})}scanDataset(e,t){return this.call(`POST`,`/api/yolo/dataset/scan`,{},{host:e,path:t})}listDatasetImages(e,t,n){return this.call(`POST`,`/api/yolo/dataset/images`,{},{host:e,path:t,task:n||``})}async listDatasetSplits(e=``,t=``){return(await this.call(`GET`,`/api/yolo/splits`,{host:e,path:t})).splits||[]}async saveDatasetSplit(e){return(await this.call(`POST`,`/api/yolo/splits`,{},e)).split}async deleteDatasetSplit(e){await this.call(`DELETE`,`/api/yolo/splits/${encodeURIComponent(e)}`)}discoverWorkspace(e,t,n=!0){return this.call(`POST`,`/api/yolo/workspace/discover`,{},{host:e,path:t,saveToRoot:n})}async scanWeights(e,t,n=``,r=``){return(await this.call(`POST`,`/api/yolo/weights/scan`,{},{host:e,path:t,runtime:n,wslDistro:r})).items}async listRuns(e=!1,t=``,n=!1){let r={};return e&&(r.refresh=1),t&&(r.profileId=t),n&&!e&&(r.activeOnly=1),(await this.call(`GET`,`/api/yolo/runs`,r)).runs}async startRun(e,t){let n=await fetch(this.url(`/api/yolo/runs/start`),{method:`POST`,headers:{Authorization:`Bearer ${this.token}`,"Content-Type":`application/json`},body:JSON.stringify(e)});if(!n.ok||!n.body){let e=await n.json().catch(()=>({}));throw new r(String(e.error??`HTTP ${n.status}`),n.status)}let i=n.body.pipeThrough(new TextDecoderStream).getReader(),a=``,o=null;for(;;){let{value:e,done:n}=await i.read();if(n)break;a+=e;let s;for(;(s=a.indexOf(`
`))>=0;){let e=a.slice(0,s).trim();if(a=a.slice(s+1),!e)continue;let n=JSON.parse(e);if(t(n),n.stage===`error`)throw new r(n.error||`启动训练失败`,400);n.stage===`started`&&n.run&&(o=n.run)}}if(!o)throw new r(`启动流意外中断`,0);return o}getRun(e,t){let n={};return t?.csv===!1&&(n.csv=0),t?.artifacts===!1&&(n.artifacts=0),t?.yaml===!1?n.yaml=0:t?.yaml===!0&&(n.yaml=1),t?.job===!1&&(n.job=0),t?.csvSig&&(n.csvSig=t.csvSig),this.call(`GET`,`/api/yolo/runs/${encodeURIComponent(e)}`,n,void 0,t?.signal)}async stopRun(e,t=!1){await this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/stop`,{},{force:t})}prioritizeRun(e){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/prioritize`)}resumeRun(e){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/resume`)}retryColabFinalize(e){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/colab-finalize`)}renameRun(e,t){return this.call(`POST`,`/api/yolo/runs/${encodeURIComponent(e)}/rename`,{},{name:t})}colabStatus(){return this.call(`GET`,`/api/yolo/colab/status`)}colabStopAll(){return this.call(`POST`,`/api/yolo/colab/stop-all`)}driveStatus(e=!0){return this.call(`GET`,`/api/yolo/drive/status`,{items:e?`1`:`0`})}driveDeleteItem(e){return this.call(`DELETE`,`/api/yolo/drive/item`,{path:e})}async listEvalHistory(e=``,t=``){return(await this.call(`GET`,`/api/yolo/eval/history`,{seriesId:e,runId:t})).records||[]}async deleteEval(e){await this.call(`DELETE`,`/api/yolo/eval/${encodeURIComponent(e)}`)}async runEval(e,t){let n=await fetch(this.url(`/api/yolo/eval/run`),{method:`POST`,headers:{Authorization:`Bearer ${this.token}`,"Content-Type":`application/json`},body:JSON.stringify(e)});if(!n.ok||!n.body){let e=await n.json().catch(()=>({}));throw new r(String(e.error??`HTTP ${n.status}`),n.status)}let i=n.body.pipeThrough(new TextDecoderStream).getReader(),a=``,o=[];for(;;){let{value:e,done:n}=await i.read();if(n)break;a+=e;let s;for(;(s=a.indexOf(`
`))>=0;){let e=a.slice(0,s).trim();if(a=a.slice(s+1),!e)continue;let n=JSON.parse(e);if(t(n),n.stage===`error`)throw new r(n.error||`性能评测失败`,400);if(n.stage===`result`&&n.record&&o.push(n.record),n.stage===`done`&&n.records)return n.records}}return o}async deleteRun(e,t=!1){await this.call(`DELETE`,`/api/yolo/runs/${encodeURIComponent(e)}`,t?{remote:1}:{})}ws(e,t){return new WebSocket(this.url(e,t,!0).replace(/^http/,`ws`))}followLog(e,t,n,r){let i={id:e};typeof r?.offset==`number`&&r.offset>=0&&(i.offset=r.offset),typeof r?.interval==`number`&&r.interval>0&&(i.interval=r.interval),r?.once&&(i.once=1);let a=this.ws(`/ws/yolo/log`,i),o=!1;return a.onmessage=e=>{if(o)return;let r=JSON.parse(e.data);r.type===`data`&&t(r.text||``,r.size||0,{offset:typeof r.offset==`number`?r.offset:r.size||0,size:r.size||0,reset:!!r.reset}),r.type===`error`&&n(r.message||`日志流出错`)},a.onclose=()=>!o&&!r?.once&&n(`日志连接已关闭`),{close:()=>{o=!0,a.close(1e3)}}}stats(e,t,n){let r={host:e};typeof n==`number`&&n>=2&&(r.interval=Math.round(n));let i=this.ws(`/ws/stats`,r),a=!1;return i.onmessage=e=>{a||t(JSON.parse(e.data))},i.onclose=()=>!a&&t({type:`error`,message:`资源监控已断开`}),{close:()=>{a=!0,i.close(1e3)}}}async artifactImageUrl(e,t,n=``){let i={path:t};n&&(i.v=n);let a=await fetch(this.url(`/api/yolo/runs/${encodeURIComponent(e)}/artifact`,i),{headers:{Authorization:`Bearer ${this.token}`}});if(!a.ok)throw new r(`无法读取产物 (HTTP ${a.status})`,a.status);let o=await a.blob(),s=URL.createObjectURL(o);return{url:s,revoke:()=>URL.revokeObjectURL(s)}}downloadArtifact(e,t){let n=document.createElement(`a`);n.href=this.url(`/api/yolo/runs/${encodeURIComponent(e)}/artifact`,{path:t,download:1},!0),n.rel=`noopener`,n.click()}events(){let e=null,t=!1,n=0,r=()=>{e=this.ws(`/ws/events`,{}),e.onclose=()=>{t||(n=window.setTimeout(r,4e3))}};return r(),{close:()=>{t=!0,clearTimeout(n),e?.close(1e3)}}}},o=[{name:`weng`,hostname:`192.168.1.42`,user:`ShengGu`,port:`22`},{name:`lab-nas`,hostname:`192.168.1.10`,user:`sunday`,port:`22`},{name:`coffee`,hostname:`100.82.14.9`,user:`win`,port:`22`}],s=[{name:`yolo26n.pt`,path:`/data/weights/yolo26n.pt`,size:542e4,mtime:17319e5,family:`yolo26`,tier:`n`,task:`hbb`,custom:!1},{name:`yolo26s.pt`,path:`/data/weights/yolo26s.pt`,size:198e5,mtime:17319e5,family:`yolo26`,tier:`s`,task:`hbb`,custom:!1},{name:`yolo26s-obb.pt`,path:`/data/weights/yolo26s-obb.pt`,size:204e5,mtime:17319e5,family:`yolo26`,tier:`s`,task:`obb`,custom:!1},{name:`yolo26n-seg.pt`,path:`/data/weights/yolo26n-seg.pt`,size:621e4,mtime:17319e5,family:`yolo26`,tier:`n`,task:`seg`,custom:!1},{name:`yolo26n-pose.pt`,path:`/data/weights/yolo26n-pose.pt`,size:618e4,mtime:17319e5,family:`yolo26`,tier:`n`,task:`pose`,custom:!1},{name:`yolo11n.pt`,path:`/data/weights/yolo11n.pt`,size:561e4,mtime:17318e5,family:`yolo11`,tier:`n`,task:`hbb`,custom:!1},{name:`yolo11m-seg.pt`,path:`/data/weights/yolo11m-seg.pt`,size:452e5,mtime:17318e5,family:`yolo11`,tier:`m`,task:`seg`,custom:!1},{name:`yolo11s-obb.pt`,path:`/data/weights/yolo11s-obb.pt`,size:199e5,mtime:17318e5,family:`yolo11`,tier:`s`,task:`obb`,custom:!1},{name:`pcb_v3_best.pt`,path:`/data/weights/pcb_v3_best.pt`,size:201e5,mtime:1732e6,family:null,tier:null,task:null,custom:!0}];function c(e,t=1){let n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[];for(let u=1;u<=e;u++){let d=u/Math.max(e,1),f=Math.sin(u*1.9+t)*.012*(1-d*.5);n.push(u),r.push(Number((1.65*Math.exp(-2.6*d)+.36+f).toFixed(4))),i.push(Number((2.15*Math.exp(-3.1*d)+.28+f*.9).toFixed(4))),a.push(Number((1.05*Math.exp(-2.2*d)+.19+f*.4).toFixed(4))),o.push(Number(Math.min(.985,.34+.61*(1-Math.exp(-4.2*d))+f).toFixed(4))),s.push(Number(Math.min(.89,.16+.62*(1-Math.exp(-3.4*d))+f).toFixed(4))),c.push(Number(Math.min(.98,.42+.52*(1-Math.exp(-3.9*d))+f*1.1).toFixed(4))),l.push(Number(Math.min(.96,.31+.59*(1-Math.exp(-3.7*d))+f*1.2).toFixed(4)))}return{epochs:n,series:{"train/box_loss":r,"train/cls_loss":i,"train/dfl_loss":a,"metrics/mAP50(B)":o,"metrics/mAP50-95(B)":s,"metrics/precision(B)":c,"metrics/recall(B)":l}}}function l(e,t){let n=document.createElement(`canvas`);n.width=640,n.height=420;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,640,420);i.addColorStop(0,`#2a352f`),i.addColorStop(1,`#18211d`),r.fillStyle=i,r.fillRect(0,0,640,420),r.strokeStyle=`rgba(130, 195, 160, 0.14)`,r.lineWidth=1.5;for(let e=24;e<640;e+=36)r.beginPath(),r.moveTo(e,0),r.lineTo(e,420),r.stroke();for(let e=24;e<420;e+=36)r.beginPath(),r.moveTo(0,e),r.lineTo(640,e),r.stroke();return r.fillStyle=`#333b3f`,r.fillRect(105+e%3*10,92,138,92),r.fillStyle=`#b98f4a`,r.fillRect(345,168+e%2*14,130,62),r.fillStyle=`#5c6670`,r.fillRect(210,265,96,54),r.fillStyle=`rgba(255,255,255,0.45)`,r.font=`13px monospace`,r.fillText(`DEMO SAMPLE · ${t}`,18,28),new Promise(e=>{n.toBlob(t=>{let n=URL.createObjectURL(t);e({url:n,revoke:()=>URL.revokeObjectURL(n)})},`image/png`)})}var u=class{live=!1;label=`Demo 模式`;cfg={profiles:[{id:`demo-weng-wsl`,name:`weng · WSL Ubuntu · yolo`,host:`weng`,runtime:`wsl`,wslDistro:`Ubuntu`,python:`/home/shenggu/miniconda3/envs/yolo/bin/python`,workspace:`/home/shenggu/.yolo-studio`,probe:{pythonVersion:`3.11.17`,executable:`/home/shenggu/miniconda3/envs/yolo/bin/python`,platform:`Linux`,home:`/home/shenggu`,torchVersion:`2.14.1+cu132`,cudaAvailable:!0,cudaVersion:`13.2`,gpus:[{index:0,name:`RTX 4060 Ti`,totalMemMB:8188}],ultralyticsVersion:`8.4.177`,supportsYolo11:!0,supportsYolo26:!0,storage:{workspacePath:`/home/shenggu/.yolo-studio`,mountLabel:`/`,disk:{totalBytes:0xfbb6a6d000,usedBytes:425e8,freeBytes:0xf1d1744700,percent:3.9},hostDrive:{drive:`C:`,basePath:`C:\\Users\\ShengGu\\AppData\\Local\\Packages\\CanonicalGroupLimited.Ubuntu\\LocalState`,totalBytes:864266711040,usedBytes:599871741952,freeBytes:264394969088,percent:69.4,note:`WSL 虚拟盘所在盘`},workspaceUsage:{totalBytes:682e6,datasetsBytes:42e7,weightsBytes:98e6,runsBytes:164e6}},errors:[],probedAt:Date.now()/1e3}},{id:`demo-coffee-win`,name:`coffee · Windows · conda-yolo`,host:`coffee`,runtime:`windows`,python:`C:\\Users\\win\\miniconda3\\envs\\yolo\\python.exe`,workspace:`D:\\yolo-studio`,probe:{pythonVersion:`3.10.14`,executable:`C:\\Users\\win\\miniconda3\\envs\\yolo\\python.exe`,platform:`Windows`,home:`C:\\Users\\win`,torchVersion:`2.5.1+cu124`,cudaAvailable:!0,cudaVersion:`12.4`,gpus:[{index:0,name:`RTX 3080 Ti`,totalMemMB:12288}],ultralyticsVersion:`8.4.46`,supportsYolo11:!0,supportsYolo26:!0,storage:{workspacePath:`D:\\yolo-studio`,mountLabel:`D:`,disk:{totalBytes:0xe8e0db6000,usedBytes:412e9,freeBytes:588204886016,percent:41.2},hostDrive:null,workspaceUsage:{totalBytes:124e7,datasetsBytes:81e7,weightsBytes:12e7,runsBytes:31e7}},errors:[],probedAt:Date.now()/1e3}}],modelHub:{host:`lab-nas`,path:`/data/weights`,weights:s,scannedAt:Date.now()/1e3-3600},dataSources:[{id:`ds-pcb`,name:`PCB 旋转元件 (OBB)`,host:`lab-nas`,path:`/data/labels/pcb_obb`},{id:`ds-fruit`,name:`产线分拣检测 (HBB)`,host:`lab-nas`,path:`/data/labels/line_hbb`}],browser:{datasetHost:`lab-nas`,lastPaths:{"lab-nas":`/data/labels`},bookmarks:[{host:`lab-nas`,path:`/data/labels`,label:`labels`}]},projectRoot:{host:`lab-nas`,path:`/data/SundayLearning`,scannedAt:Math.floor(Date.now()/1e3)-600,elapsedMs:420,totalProjects:3,totalDatasets:5,recommendations:[{path:`/data/SundayLearning/Betelnut/BetelnutUpDown/AI/labels/camera5`,relPath:`Betelnut/BetelnutUpDown/AI/labels/camera5`,projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,folderLabel:`camera5`,layout:`flat`,totalImages:167,labeledImages:162,totalBytes:584e5,latestMtime:Math.floor(Date.now()/1e3)-1800,detectedTask:`hbb`,poseKpts:null,classNames:{0:`up`,1:`down`,2:`clean`},classNamesSource:`../class.txt`,classCount:3},{path:`/data/SundayLearning/TrackCounting/labels/pins`,relPath:`TrackCounting/labels/pins`,projectKey:`TrackCounting`,projectName:`TrackCounting`,folderLabel:`pins`,layout:`flat`,totalImages:384,labeledImages:342,totalBytes:1242e5,latestMtime:Math.floor(Date.now()/1e3)-9600,detectedTask:`obb`,poseKpts:null,classNames:{0:`pins`},classNamesSource:`../pins.txt`,classCount:1},{path:`/data/SundayLearning/Fries/labels/seg`,relPath:`Fries/labels/seg`,projectKey:`Fries`,projectName:`Fries`,folderLabel:`seg`,layout:`flat`,totalImages:818,labeledImages:818,totalBytes:245e6,latestMtime:Math.floor(Date.now()/1e3)-86400,detectedTask:`seg`,poseKpts:null,classNames:{0:`fry`},classNamesSource:`../class.txt`,classCount:1}],projects:[{projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,latestMtime:Math.floor(Date.now()/1e3)-1800,totalImages:972,datasetCount:2,datasets:[{path:`/data/SundayLearning/Betelnut/BetelnutUpDown/AI/labels/camera5`,relPath:`Betelnut/BetelnutUpDown/AI/labels/camera5`,projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,folderLabel:`camera5`,layout:`flat`,totalImages:167,labeledImages:162,totalBytes:584e5,latestMtime:Math.floor(Date.now()/1e3)-1800,detectedTask:`hbb`,poseKpts:null,classNames:{0:`up`,1:`down`,2:`clean`},classNamesSource:`../class.txt`,classCount:3},{path:`/data/SundayLearning/Betelnut/BetelnutUpDown/AI/labels/camera1`,relPath:`Betelnut/BetelnutUpDown/AI/labels/camera1`,projectKey:`Betelnut / BetelnutUpDown`,projectName:`BetelnutUpDown`,folderLabel:`camera1`,layout:`flat`,totalImages:805,labeledImages:798,totalBytes:281e6,latestMtime:Math.floor(Date.now()/1e3)-5400,detectedTask:`hbb`,poseKpts:null,classNames:{0:`up`,1:`down`,2:`clean`},classNamesSource:`../class.txt`,classCount:3}]},{projectKey:`TrackCounting`,projectName:`TrackCounting`,latestMtime:Math.floor(Date.now()/1e3)-9600,totalImages:687,datasetCount:2,datasets:[{path:`/data/SundayLearning/TrackCounting/labels/pins`,relPath:`TrackCounting/labels/pins`,projectKey:`TrackCounting`,projectName:`TrackCounting`,folderLabel:`pins`,layout:`flat`,totalImages:384,labeledImages:342,totalBytes:1242e5,latestMtime:Math.floor(Date.now()/1e3)-9600,detectedTask:`obb`,poseKpts:null,classNames:{0:`pins`},classNamesSource:`../pins.txt`,classCount:1},{path:`/data/SundayLearning/TrackCounting/labels/ram`,relPath:`TrackCounting/labels/ram`,projectKey:`TrackCounting`,projectName:`TrackCounting`,folderLabel:`ram`,layout:`flat`,totalImages:303,labeledImages:303,totalBytes:986e5,latestMtime:Math.floor(Date.now()/1e3)-21e3,detectedTask:`hbb`,poseKpts:null,classNames:{0:`ram`},classNamesSource:`../ram.txt`,classCount:1}]},{projectKey:`Fries`,projectName:`Fries`,latestMtime:Math.floor(Date.now()/1e3)-86400,totalImages:818,datasetCount:1,datasets:[{path:`/data/SundayLearning/Fries/labels/seg`,relPath:`Fries/labels/seg`,projectKey:`Fries`,projectName:`Fries`,folderLabel:`seg`,layout:`flat`,totalImages:818,labeledImages:818,totalBytes:245e6,latestMtime:Math.floor(Date.now()/1e3)-86400,detectedTask:`seg`,poseKpts:null,classNames:{0:`fry`},classNamesSource:`../class.txt`,classCount:1}]}]}};runs=[{runId:`20261124-174012_pcb-yolo26s-obb`,name:`PCB 元件旋转检测 · YOLO26s`,seriesId:`series-pcb-obb`,seriesName:`PCB 元件旋转检测 · YOLO26s`,version:2,parentRunId:`20261123-102000_pcb-yolo26s-obb-v1`,versionNote:`补标 32 张反光样本，epochs 80→100`,datasetStats:{mode:`remote_cache`,copied:64,skipped:896,totalFiles:960,reusedCache:!0},profileId:`demo-weng-wsl`,profileName:`weng · WSL Ubuntu · yolo`,host:`weng`,runtime:`wsl`,wslDistro:`Ubuntu`,python:`/home/shenggu/miniconda3/envs/yolo/bin/python`,runDir:`/home/shenggu/.yolo-studio/runs/20261124-174012_pcb-yolo26s-obb`,family:`yolo26`,task:`obb`,model:`yolo26s-obb.pt`,datasetHost:`lab-nas`,datasetPath:`/data/labels/pcb_obb`,createdAt:Date.now()/1e3-1100,startedAt:Date.now()/1e3-1080,status:`running`,pid:4821,winPid:11204,epoch:64,totalEpochs:100,bestMap50:.9462,bestMap5095:.7428,etaSec:420},{runId:`20261123-102000_pcb-yolo26s-obb-v1`,name:`PCB 元件旋转检测 · YOLO26s`,seriesId:`series-pcb-obb`,seriesName:`PCB 元件旋转检测 · YOLO26s`,version:1,parentRunId:null,versionNote:`初版基线训练`,datasetStats:{mode:`remote_cache`,copied:896,skipped:0,totalFiles:896,reusedCache:!1},profileId:`demo-weng-wsl`,profileName:`weng · WSL Ubuntu · yolo`,host:`weng`,runtime:`wsl`,wslDistro:`Ubuntu`,python:`/home/shenggu/miniconda3/envs/yolo/bin/python`,runDir:`/home/shenggu/.yolo-studio/runs/20261123-102000_pcb-yolo26s-obb-v1`,family:`yolo26`,task:`obb`,model:`yolo26s-obb.pt`,datasetHost:`lab-nas`,datasetPath:`/data/labels/pcb_obb`,createdAt:Date.now()/1e3-95e3,startedAt:Date.now()/1e3-94980,endedAt:Date.now()/1e3-92100,status:`done`,epoch:80,totalEpochs:80,bestMap50:.9184,bestMap5095:.7015,etaSec:0},{runId:`20261123-221504_belt-yolo11m-seg`,name:`传送带缺陷分割 · YOLO11m`,seriesId:`20261123-221504_belt-yolo11m-seg`,seriesName:`传送带缺陷分割 · YOLO11m`,version:1,profileId:`demo-coffee-win`,profileName:`coffee · Windows · conda-yolo`,host:`coffee`,runtime:`windows`,python:`C:\\Users\\win\\miniconda3\\envs\\yolo\\python.exe`,runDir:`C:\\Users\\win\\.yolo-studio\\runs\\20261123-221504_belt-yolo11m-seg`,family:`yolo11`,task:`seg`,model:`yolo11m-seg.pt`,datasetHost:`lab-nas`,datasetPath:`/data/labels/belt_seg`,createdAt:Date.now()/1e3-72e3,startedAt:Date.now()/1e3-72e3,endedAt:Date.now()/1e3-69500,status:`done`,epoch:120,totalEpochs:120,bestMap50:.9614,bestMap5095:.7812,etaSec:0}];async ping(){return{ok:!0,name:`Demo Mode`,version:`0.8.0`,features:[`remote`,`yolo`]}}async hosts(){return o}async connect(e){let t=e===`weng`||e===`coffee`;return{home:t?`/C:/Users/ShengGu`:`/data`,windows:t}}async listDir(e,t){return t===`/data`||t===`/`?[{name:`labels`,type:`dir`,size:0,mtime:1732e6,mode:16877},{name:`weights`,type:`dir`,size:0,mtime:1732e6,mode:16877}]:t.endsWith(`/labels`)?[{name:`pcb_obb`,type:`dir`,size:0,mtime:1732e6,mode:16877},{name:`line_hbb`,type:`dir`,size:0,mtime:1732e6,mode:16877}]:[{name:`pcb_0001.jpg`,type:`file`,size:32e4,mtime:1732e6,mode:33188},{name:`pcb_0001.txt`,type:`file`,size:420,mtime:1732e6,mode:33188},{name:`classes.txt`,type:`file`,size:32,mtime:1732e6,mode:33188}]}async readText(e,t){return t.includes(`line_hbb`)?`0 0.275 0.33 0.21 0.22
1 0.64 0.47 0.20 0.15
2 0.40 0.69 0.15 0.13
`:`0 0.17 0.22 0.38 0.20 0.39 0.43 0.18 0.45
1 0.54 0.39 0.74 0.42 0.73 0.57 0.53 0.54
2 0.33 0.63 0.48 0.62 0.48 0.76 0.33 0.77
`}async rawImageUrl(e,t){return l(Number(t.match(/(\d+)/)?.[1]??1),t.split(`/`).pop()||`sample.jpg`)}async getConfig(){return structuredClone(this.cfg)}async saveConfig(e){this.cfg=structuredClone(e)}async discover(e,t){return t===`wsl`?{host:e,windowsHost:!0,runtime:t,distros:[`Ubuntu`],pythons:[`/home/shenggu/miniconda3/envs/yolo/bin/python`,`/home/shenggu/miniconda3/bin/python`,`/usr/bin/python3`],home:`/home/shenggu`,defaultWorkspace:`/home/shenggu/.yolo-studio`}:{host:e,windowsHost:t===`windows`,runtime:t,distros:t===`windows`?[`Ubuntu`]:[],pythons:t===`windows`?[`C:\\Users\\ShengGu\\anaconda3\\envs\\yolo\\python.exe`,`C:\\Users\\ShengGu\\anaconda3\\python.exe`]:[`/home/sunday/miniconda3/envs/yolo26/bin/python`,`/usr/bin/python3`],home:t===`windows`?`C:\\Users\\ShengGu`:`/home/sunday`,defaultWorkspace:t===`windows`?`D:\\remote`:`/home/sunday/.yolo-studio`}}async probe(e,t,n,r=``,i=``,a=``){let o=a||(t===`windows`?`D:\\remote`:`/home/shenggu/.yolo-studio`);return{pythonVersion:`3.11.17`,executable:n,platform:t===`windows`?`Windows`:`Linux`,home:t===`windows`?`C:\\Users\\ShengGu`:`/home/shenggu`,torchVersion:`2.14.1+cu132`,cudaAvailable:!0,cudaVersion:`13.2`,gpus:[{index:0,name:`RTX 4060 Ti`,totalMemMB:8188}],ultralyticsVersion:`8.4.177`,supportsYolo11:!0,supportsYolo26:!0,storage:{workspacePath:o,mountLabel:t===`windows`?o.slice(0,2).toUpperCase():`/`,disk:{totalBytes:864266711040,usedBytes:599871741952,freeBytes:264394969088,percent:69.4},hostDrive:t===`wsl`?{drive:`C:`,basePath:`C:\\Users\\ShengGu\\AppData\\Local\\Packages\\CanonicalGroupLimited.Ubuntu\\LocalState`,totalBytes:864266711040,usedBytes:599871741952,freeBytes:264394969088,percent:69.4,note:`WSL 虚拟盘所在盘`}:null,workspaceUsage:{totalBytes:682e6,datasetsBytes:42e7,weightsBytes:98e6,runsBytes:164e6}},errors:[],probedAt:Date.now()/1e3}}async scanDataset(e,t){let n=t.includes(`hbb`),r=Array.from({length:12},(e,n)=>{let r=String(n+1).padStart(4,`0`);return{name:`sample_${r}.jpg`,imagePath:`${t.replace(/\/$/,``)}/sample_${r}.jpg`,labelPath:`${t.replace(/\/$/,``)}/sample_${r}.txt`,size:29e4+n*14e3,objects:3,classes:[0,1,2]}});return{host:e,path:t,windows:!1,layout:`flat`,totalImages:486,labeledImages:480,backgroundImages:6,emptyLabelFiles:2,orphanLabels:0,totalBytes:1624e5,detectedTask:n?`hbb`:`obb`,colHist:n?{5:1642}:{9:1824},poseKpts:null,classCounts:{0:740,1:612,2:472},classNames:n?{0:`chip`,1:`pad`,2:`defect`}:{0:`ic_chip`,1:`capacitor`,2:`resistor`},classNamesSource:`classes.txt`,warnings:[`有 6 张无标注图片（将作为负样本/背景图参与训练）`],samples:r}}async listDatasetImages(e,t,n){let r=await this.scanDataset(e,t),i=[`easy`,`medium`,`hard`],a=r.samples.map((e,t)=>{let n=e.objects===0?`easy`:i[t%3],r=e.objects===0?0:n===`easy`?18+t%12:n===`medium`?48+t%15:78+t%20,a=n===`hard`?.46:n===`medium`?.18:0;return{rel:e.name,name:e.name,imagePath:e.imagePath,labelPath:e.labelPath,origSplit:null,size:e.size,mtime:Math.floor(Date.now()/1e3)-t*60,objects:e.objects,classes:e.classes,difficulty:n,difficultyScore:r,difficultyReason:e.objects===0?`无目标背景图`:`${e.objects}目标 · ${a>0?`重叠${Math.round(a*100)}%`:`无重叠`}`,overlapRatio:a,maxIou:a,overlapPairs:Math.round(a*e.objects),smallRatio:n===`hard`?.35:.05}}),o={easy:a.filter(e=>e.difficulty===`easy`).length,medium:a.filter(e=>e.difficulty===`medium`).length,hard:a.filter(e=>e.difficulty===`hard`).length,bg:a.filter(e=>e.objects===0).length};return{host:e,path:t,windows:!1,layout:r.layout,totalImages:a.length,classNames:r.classNames,classCounts:r.classCounts,difficultySummary:o,items:a}}async listDatasetSplits(e=``,t=``){let n=this.cfg.datasetSplits||[];return e&&t?n.filter(n=>n.datasetHost===e&&n.datasetPath===t):structuredClone(n)}async saveDatasetSplit(e){let t=Date.now()/1e3,n=this.cfg.datasetSplits=this.cfg.datasetSplits||[],r=e.id?n.find(t=>t.id===e.id):void 0;if(r)return Object.assign(r,e,{valCount:e.valRels.length,updatedAt:t}),structuredClone(r);let i={id:`split-${Date.now()}-${Math.random().toString(16).slice(2,8)}`,name:e.name,note:e.note||``,datasetHost:e.datasetHost,datasetPath:e.datasetPath,valRels:[...e.valRels],valCount:e.valRels.length,totalImages:e.totalImages||e.valRels.length,createdAt:t,updatedAt:t};return n.unshift(i),structuredClone(i)}async deleteDatasetSplit(e){this.cfg.datasetSplits=(this.cfg.datasetSplits||[]).filter(t=>t.id!==e)}async discoverWorkspace(e,t,n=!0){let r=this.cfg.projectRoot,i=Math.floor(Date.now()/1e3),a={host:e,rootPath:t||r.path,scannedAt:i,scannedDirs:128,elapsedMs:380,truncated:!1,totalProjects:r.projects.length,totalDatasets:r.projects.reduce((e,t)=>e+t.datasetCount,0),recommendations:structuredClone(r.recommendations),projects:structuredClone(r.projects)};return n&&(this.cfg.projectRoot={host:a.host,path:a.rootPath,scannedAt:a.scannedAt,elapsedMs:a.elapsedMs,totalProjects:a.totalProjects,totalDatasets:a.totalDatasets,projects:structuredClone(a.projects),recommendations:structuredClone(a.recommendations)}),a}async scanWeights(){return s}deviceKey(e){return`${e.host}::${e.runtime}::${e.wslDistro||``}`}recalcDemoQueue(){let e=new Map;for(let t of this.runs)if(t.queuePosition=null,t.status===`queued`){let n=this.deviceKey(t),r=e.get(n)??[];r.push(t),e.set(n,r)}for(let t of e.values())t.sort((e,t)=>(e.queueOrder??e.createdAt)-(t.queueOrder??t.createdAt)),t.forEach((e,t)=>{e.queuePosition=t+1})}promoteDemoQueue(e){if(!this.runs.some(t=>this.deviceKey(t)===e&&(t.status===`running`||t.status===`starting`||t.status===`exporting`))){let t=this.runs.filter(t=>this.deviceKey(t)===e&&t.status===`queued`).sort((e,t)=>(e.queueOrder??e.createdAt)-(t.queueOrder??t.createdAt))[0];t&&(t.status=`running`,t.startedAt=Date.now()/1e3,t.pid=9e3+Math.floor(Math.random()*900),t.epoch=Math.max(1,t.epoch),t.etaSec=t.totalEpochs*8)}this.recalcDemoQueue()}async listRuns(){return this.recalcDemoQueue(),structuredClone(this.runs)}async startRun(e,t){let n=this.cfg.profiles.find(t=>t.id===e.profileId)??this.cfg.profiles[0],r=this.deviceKey(n),i=this.runs.some(e=>this.deviceKey(e)===r&&(e.status===`running`||e.status===`starting`||e.status===`exporting`||e.status===`queued`)),a=(e.queueMode??`queue`)!==`parallel`&&i,o=[{stage:`checking`,message:`正在连接训练节点（Demo 演示）…`},{stage:`syncing_weights`,message:`命中模型库权重 ${e.weight.name}，流式同步中…`,bytesDone:12e6,bytesTotal:2e7},{stage:`syncing_dataset`,message:`增量同步数据集（Demo：跳过 460 个缓存，更新 26 个文件）…`,done:26,total:26,bytesDone:92e5,bytesTotal:92e5},{stage:`writing_job`,message:`正在写入 job.json & runner.py…`},{stage:`launching`,message:a?`已写入远程训练队列，前序任务结束后将自动接力开训…`:`以脱离模式启动远程训练进程…`}];for(let e of o)t(e),await new Promise(e=>setTimeout(e,240));let s=Date.now()/1e3,c=`demo-${Date.now()}`,l=e.seriesId||c,u=e.seriesName||e.name||`${e.modelLabel} · ${e.task.toUpperCase()}`,d=this.runs.filter(e=>(e.seriesId||e.runId)===l).map(e=>e.version??1),f=e.seriesId?Math.max(1,...d)+1:1,p={runId:c,name:e.name||u,seriesId:l,seriesName:u,version:f,parentRunId:e.parentRunId??null,versionNote:e.versionNote||``,datasetStats:{mode:`remote_cache`,copied:26,skipped:460,totalFiles:486,reusedCache:!0},profileId:n.id,profileName:n.name,host:n.host,runtime:n.runtime,wslDistro:n.wslDistro,python:n.python,runDir:`${n.workspace}/runs/${c}`,family:e.family,task:e.task,model:e.weight.name,datasetHost:e.datasetHost,datasetPath:e.datasetPath,createdAt:s,startedAt:a?null:s,status:a?`queued`:`running`,queueOrder:s,queuePosition:null,pid:a?null:9012,epoch:+!a,totalEpochs:Number(e.params.epochs??100),bestMap50:a?null:.412,bestMap5095:a?null:.204,etaSec:a?null:600};return this.runs.unshift(p),this.recalcDemoQueue(),t({stage:`started`,message:a?`已加入 Demo 训练队列（第 ${p.queuePosition??1} 位）！前序任务完成后会自动接力训练。`:`Demo 训练已启动！`,run:structuredClone(p)}),structuredClone(p)}async getRun(e,t){this.recalcDemoQueue();let n=this.runs.find(t=>t.runId===e)??this.runs[0];n.status===`running`&&n.epoch<n.totalEpochs&&(n.epoch=Math.min(n.totalEpochs,n.epoch+1),n.etaSec=Math.max(0,(n.totalEpochs-n.epoch)*11),n.epoch>=n.totalEpochs&&(n.status=`done`,n.endedAt=Date.now()/1e3,this.promoteDemoQueue(this.deviceKey(n))));let r=n.status===`queued`,i=r?``:`demo:${n.runId}:${n.epoch}`,a=!!(t?.csvSig&&i&&t.csvSig===i),o=t?.csv!==!1,s=t?.artifacts!==!1,l=t?.yaml??s,u=!o||r||a?null:c(Math.max(n.epoch,8),n.runId.length);return{summary:structuredClone(n),job:t?.job===!1?{}:{runId:n.runId,model:n.model,family:n.family,task:n.task,datasetHost:n.datasetHost,datasetPath:n.datasetPath,params:{epochs:n.totalEpochs,imgsz:640,batch:-1,optimizer:`MuSGD`,lr0:.01,device:`0`}},state:{status:n.status,pid:n.pid,epoch:n.epoch,totalEpochs:n.totalEpochs,queueOrder:n.queueOrder},alive:n.status===`running`,curves:u,curvesUnchanged:a,csvSig:i,artifacts:s?r?{images:[],weights:[],hasDataYaml:!1}:{images:[{name:`val_batch0_pred.jpg`,rel:`output/val_batch0_pred.jpg`,size:284e3,mtime:1732e6},{name:`train_batch0.jpg`,rel:`output/train_batch0.jpg`,size:312e3,mtime:1732e6},{name:`confusion_matrix.png`,rel:`output/confusion_matrix.png`,size:142e3,mtime:1732e6},{name:`results.png`,rel:`output/results.png`,size:215e3,mtime:1732e6}],weights:[{name:`best.pt`,rel:`output/weights/best.pt`,size:2042e4,mtime:1732e6},{name:`last.pt`,rel:`output/weights/last.pt`,size:2042e4,mtime:1732e6}],hasDataYaml:!0}:null,dataYaml:!l||r?``:`path: ${n.runDir}\ntrain: ${n.runDir}/train.txt\nval: ${n.runDir}/val.txt\nnames:\n  0: "ic_chip"\n  1: "capacitor"\n  2: "resistor"\n`,logSize:r?0:18420}}async stopRun(e){let t=this.runs.find(t=>t.runId===e);if(t){let e=t.status===`queued`;t.status=`stopped`,t.endedAt=Date.now()/1e3,e&&(t.error=`已取消排队`),this.promoteDemoQueue(this.deviceKey(t))}}async prioritizeRun(e){let t=this.runs.find(t=>t.runId===e);if(!t||t.status!==`queued`)return{ok:!1,queuePosition:null};let n=this.deviceKey(t);return t.queueOrder=Math.min(Date.now()/1e3,...this.runs.filter(e=>this.deviceKey(e)===n&&e.status===`queued`).map(e=>e.queueOrder??e.createdAt))-10,this.recalcDemoQueue(),{ok:!0,queuePosition:t.queuePosition}}async resumeRun(e){let t=this.runs.find(t=>t.runId===e);if(t){let e=this.deviceKey(t);t.status=this.runs.some(n=>n.runId!==t.runId&&this.deviceKey(n)===e&&(n.status===`running`||n.status===`starting`||n.status===`exporting`))?`queued`:`running`,t.queueOrder=Date.now()/1e3,t.error=null,this.recalcDemoQueue()}return this.getRun(e)}async renameRun(e,t){let n=this.runs.find(t=>t.runId===e);if(!n)throw new r(`未找到该任务`,404);return n.name=t.trim(),{ok:!0,run:structuredClone(n),remoteSynced:!0}}async colabStatus(){return{installed:!0,authenticated:!0,version:`demo`,balance:200,usageRate:0,activeAssignments:0,sessions:[],eligibleGpus:[`T4`,`L4`,`A100`],ineligibleGpus:[`H100`],tiers:[{gpu:`T4`,label:`T4 · 省额度`,vram:`16 GB`,cuPerHr:`~1.2 CU/h`,desc:`轻量省额度，适合小样本快速验证`},{gpu:`L4`,label:`L4 · 性价比`,vram:`24 GB`,cuPerHr:`~2.4 CU/h`,desc:`24G 显存 Ada 架构，比 T4 快 2~3× 且很省额度`},{gpu:`A100`,label:`A100 · 主力超速`,vram:`40/80 GB`,cuPerHr:`~5.4 CU/h`,desc:`主力旗舰加速，训练速度大幅飞跃`},{gpu:`H100`,label:`H100 · 极限超速`,vram:`80 GB`,cuPerHr:`~10+ CU/h`,desc:`顶级算力怪兽，大尺寸大模型极速拉满（需对应算力权限）`}],error:null}}async colabStopAll(){return{ok:!0,stopped:[],status:await this.colabStatus()}}async retryColabFinalize(e){return this.getRun(e)}async driveStatus(){return{installed:!0,configured:!0,remote:`gdrive`,rootFolder:`yolo`,totalBytes:5*1024**4,usedBytes:680*1024**2,freeBytes:5*1024**4-680*1024**2,yoloBytes:680*1024**2,datasets:[],runs:[],weights:[],error:null}}async driveDeleteItem(e){return{ok:!0,deleted:`yolo/${e}`}}demoEvals=[];async listEvalHistory(e=``){return structuredClone(e?this.demoEvals.filter(t=>t.seriesId===e):this.demoEvals)}async deleteEval(e){this.demoEvals=this.demoEvals.filter(t=>t.evalId!==e)}async runEval(e,t){t({stage:`preparing_val`,message:`正在锁定统一验证集（Demo）…`}),await new Promise(e=>setTimeout(e,260));let n=e.valMode===`difficulty_all_tiers`?[{tier:`easy`,mode:`difficulty_easy`,label:`🟢 简单档 · 验证切片`,fp:`d3m0ea51`,count:35,drop:0},{tier:`medium`,mode:`difficulty_medium`,label:`🟡 中等档 · 验证切片`,fp:`d3m0ed22`,count:35,drop:.025},{tier:`hard`,mode:`difficulty_hard`,label:`🔴 困难档 · 验证切片`,fp:`d3m0ha7d`,count:34,drop:.068}]:e.valMode===`difficulty_easy`||e.valMode===`difficulty_medium`||e.valMode===`difficulty_hard`?[{tier:e.valMode.slice(11),mode:e.valMode,label:e.valMode===`difficulty_easy`?`🟢 简单档`:e.valMode===`difficulty_medium`?`🟡 中等档`:`🔴 困难档`,fp:`d3m0${e.valMode.slice(-4)}`,count:35,drop:e.valMode===`difficulty_hard`?.068:e.valMode===`difficulty_medium`?.025:0}]:[{tier:e.valMode===`difficulty_balanced`?`balanced`:null,mode:e.valMode,label:e.valMode===`difficulty_balanced`?`🧠 难易三档均衡 80/20`:`v2 验证集`,fp:e.valMode===`difficulty_balanced`?`d3m0ba1a`:`d3m0f19a`,count:104,drop:.015}];t({stage:`val_ready`,message:`基准验证集已锁定：${n.map(e=>`${e.label} ${e.count}张`).join(` / `)}`,valFingerprint:n[0].fp,valCount:n.reduce((e,t)=>e+t.count,0),valLabel:n[0].label});let r=e.valMode===`difficulty_all_tiers`?`demo-suite-${Date.now()}`:null,i=[],a=e.targetRunIds.length*n.length,o=0;for(let s=0;s<e.targetRunIds.length;s++){let c=e.targetRunIds[s],l=this.runs.find(e=>e.runId===c)??this.runs[0],u=l.family===`yolo26`;for(let s of n){t({stage:`evaluating`,message:`正在评测 v${l.version??1} (${l.model}) · ${s.label}…`,done:o,total:a}),await new Promise(e=>setTimeout(e,220));let n=s.drop,c=u&&e.testBothHeads!==!1?[{headMode:`one2one`,mAP50:Math.max(.5,.992-n),mAP5095:Math.max(.4,.935-n*1.35),precision:Math.max(.5,.972-n*.9),recall:Math.max(.5,.978-n*1.05),f1:Math.max(.5,.975-n),speed:{preprocessMs:.4,inferenceMs:8.2,postprocessMs:.21,totalMs:8.81,fps:113.5},perClass:[{id:0,name:`target`,ap50:.992-n,ap5095:.935-n*1.35,p:.972-n,r:.978-n}],elapsedSec:1.8},{headMode:`one2many`,mAP50:Math.max(.5,.991-n*1.1),mAP5095:Math.max(.4,.932-n*1.45),precision:Math.max(.5,.983-n),recall:Math.max(.5,.964-n*1.1),f1:Math.max(.5,.973-n*1.05),speed:{preprocessMs:.4,inferenceMs:8.1,postprocessMs:.65,totalMs:9.15,fps:109.3},perClass:[{id:0,name:`target`,ap50:.991-n,ap5095:.932-n*1.45,p:.983-n,r:.964-n}],elapsedSec:1.9}]:[{headMode:`default`,mAP50:Math.max(.5,.981-n*1.25),mAP5095:Math.max(.4,.905-n*1.5),precision:Math.max(.5,.962-n*1.1),recall:Math.max(.5,.954-n*1.2),f1:Math.max(.5,.958-n*1.15),speed:{preprocessMs:.4,inferenceMs:9.4,postprocessMs:.72,totalMs:10.52,fps:95.1},perClass:[{id:0,name:`target`,ap50:.981-n*1.25,ap5095:.905-n*1.5,p:.962-n,r:.954-n}],elapsedSec:2}];o++;let d={evalId:`demo-eval-${Date.now()}-${o}`,createdAt:Date.now()/1e3,seriesId:l.seriesId||l.runId,runId:l.runId,runName:l.name,version:l.version??1,family:l.family,task:l.task,model:l.model,weightName:e.weightName||`best.pt`,evalHost:l.host,evalProfileId:l.profileId,evalProfileName:l.profileName,gpuName:`RTX 4060 Ti (Demo)`,ultralyticsVersion:`8.4.177`,valMode:s.mode,valLabel:s.label,valRefRunId:e.valRefRunId??null,difficultyTier:s.tier,tierScope:e.tierScope??`val`,tierSuiteId:r,valFingerprint:s.fp,valCount:s.count,datasetHost:l.datasetHost,datasetPath:l.datasetPath,imgsz:e.imgsz||640,trainedImgsz:640,conf:e.conf??.001,iou:e.iou??.7,half:!!e.half,params:94e5,weightSizeBytes:204e5,hasDualHead:u,defaultEnd2End:u,heads:c};this.demoEvals.unshift(d),i.push(d),t({stage:`result`,record:d,done:o,total:a})}}return t({stage:`done`,records:i,message:`Demo 基准评测完成`}),i}async deleteRun(e){let t=this.runs.find(t=>t.runId===e);this.runs=this.runs.filter(t=>t.runId!==e),t&&this.promoteDemoQueue(this.deviceKey(t))}followLog(e,t,n,r){let i=this.runs.find(t=>t.runId===e)??this.runs[0];if(i.status===`queued`){let e=`[sunday-yolo] 任务 ${i.runId} 正在队列中等待（第 #${i.queuePosition??1} 位），前序任务完成后将自动接力启动…\n`;return(!r?.offset||r.offset<=0)&&t(e,e.length,{offset:e.length,size:e.length,reset:!1}),{close:()=>{}}}let a=[`[sunday-yolo] Run ${i.runId} started (pid=${i.pid??4821})`,`[sunday-yolo] Model=${i.model} Task=${i.task} Python=${i.python}`,`Ultralytics 8.4.177 🚀 Python-3.11.17 torch-2.14.1+cu132 CUDA:0 (NVIDIA GeForce RTX 4060 Ti, 8188MiB)`,`optimizer: MuSGD(lr=0.01, momentum=0.937) with parameter groups 68 weight, 74 bias`,`      Epoch    GPU_mem   box_loss   cls_loss   dfl_loss  Instances       Size`,`     ${String(Math.max(1,i.epoch-2)).padStart(3)}/${i.totalEpochs}      3.42G     0.5124     0.4218     0.2891         42        640  mAP50=0.931 mAP50-95=0.728`,`     ${String(Math.max(1,i.epoch-1)).padStart(3)}/${i.totalEpochs}      3.44G     0.4980     0.4052     0.2784         39        640  mAP50=0.941 mAP50-95=0.736`,`     ${String(i.epoch).padStart(3)}/${i.totalEpochs}      3.43G     0.4831     0.3914     0.2712         44        640  mAP50=0.946 mAP50-95=0.743`,``].join(`
`),o=typeof r?.offset==`number`&&r.offset>=0?r.offset:0;if(o===0&&(o=a.length,t(a,o,{offset:o,size:o,reset:!1})),r?.once||i.status!==`running`)return{close:()=>{}};let s=i.epoch,c=Math.max(1500,Math.round((r?.interval??3.5)*1e3)),l=window.setInterval(()=>{if(i.status!==`running`)return;s=Math.min(i.totalEpochs,s+1);let e=`     ${String(s).padStart(3)}/${i.totalEpochs}      3.44G     ${(.47-s*5e-4).toFixed(4)}     ${(.38-s*4e-4).toFixed(4)}     0.2680         41        640  mAP50=${Math.min(.97,.946+(s-i.epoch)*.001).toFixed(3)} mAP50-95=0.749\n`;o+=e.length,t(e,o,{offset:o,size:o,reset:!1})},c);return{close:()=>clearInterval(l)}}stats(e,t,n=3){let r=()=>{t({type:`stats`,t:Date.now()/1e3,cpu:28+Math.round(Math.random()*14),cores:16,load:2.1,mem:{used:11.4*1024**3,total:32*1024**3},cpuTemp:56,temps:[],gpus:[{name:`RTX 4060 Ti`,util:92+Math.round(Math.random()*6),memUsed:4620+Math.round(Math.random()*120),memTotal:8188,temp:64+Math.round(Math.random()*3),power:142+Math.round(Math.random()*12)}]})};r();let i=window.setInterval(r,Math.max(2e3,Math.round(n*1e3)));return{close:()=>clearInterval(i)}}async artifactImageUrl(e,t){return l(t.length,t.split(`/`).pop()||`artifact`)}downloadArtifact(){alert(`Demo 模式仅供界面体验，连接本地 Sunday Server 后可直接下载远程权重文件。`)}events(){return{close:()=>{}}}},d=[`#ff4fa3`,`#00d4ff`,`#ff9259`,`#a259ff`,`#26e2a5`,`#ffcb47`,`#ff5c77`,`#5390ff`];function f(e){return d[Math.abs(e)%d.length]}function p(e,t,n,r,i){e.font=`600 12px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;let a=Math.ceil(e.measureText(r).width)+14,o=Math.max(4,Math.min(t,e.canvas.width-a-4)),s=Math.max(4,n-20-4<4?n+4:n-20-4);e.save(),e.fillStyle=i,e.beginPath(),e.roundRect(o,s,a,20,6),e.fill(),e.fillStyle=`#fff`,e.textBaseline=`middle`,e.fillText(r,o+7,s+10+.5),e.restore()}function m(e,t,n,r,i,a){let o=Math.min(1,920/t.naturalWidth,560/t.naturalHeight),s=Math.max(1,Math.round(t.naturalWidth*o)),c=Math.max(1,Math.round(t.naturalHeight*o));e.width=s,e.height=c;let l=e.getContext(`2d`);l.clearRect(0,0,s,c),l.drawImage(t,0,0,s,c);let u=n.split(/\r?\n/).map(e=>e.trim()).filter(Boolean),d=0;for(let e of u){let t=e.split(/\s+/);if(t.length<5)continue;let n=Math.round(Number(t[0])),o=t.slice(1).map(Number);if(Number.isNaN(n)||o.some(Number.isNaN))continue;let u=f(n),m=i[String(n)]??`cls_${n}`;d++;let h=r===`obb`&&o.length===8?`obb`:r===`seg`&&o.length>=6&&o.length%2==0?`seg`:r===`pose`&&o.length>4?`pose`:o.length===4?`hbb`:o.length===8?`obb`:o.length>=6&&o.length%2==0?`seg`:`pose`;if(l.save(),l.strokeStyle=u,l.lineWidth=2.2,l.lineJoin=`round`,h===`hbb`){let[e,t,n,r]=o,i=(e-n/2)*s,a=(t-r/2)*c,d=n*s,f=r*c;l.fillStyle=`${u}22`,l.beginPath(),l.roundRect(i,a,d,f,6),l.fill(),l.stroke(),p(l,i,a,m,u)}else if(h===`obb`&&o.length>=8){let e=[[o[0]*s,o[1]*c],[o[2]*s,o[3]*c],[o[4]*s,o[5]*c],[o[6]*s,o[7]*c]];l.fillStyle=`${u}26`,l.beginPath(),l.moveTo(e[0][0],e[0][1]);for(let t=1;t<4;t++)l.lineTo(e[t][0],e[t][1]);l.closePath(),l.fill(),l.stroke(),l.fillStyle=`#fff`,l.beginPath(),l.arc((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2,3.8,0,Math.PI*2),l.fill(),l.stroke();let t=e.reduce((e,t)=>t[1]<e[1]?t:e);p(l,t[0],t[1],m,u)}else if(h===`seg`&&o.length>=6){l.fillStyle=`${u}38`,l.beginPath();let e=1/0,t=0;for(let n=0;n+1<o.length;n+=2){let r=o[n]*s,i=o[n+1]*c;n===0?l.moveTo(r,i):l.lineTo(r,i),i<e&&(e=i,t=r)}l.closePath(),l.fill(),l.stroke(),p(l,t,e,m,u)}else if(h===`pose`&&o.length>4){let[e,t,n,r]=o,i=(e-n/2)*s,d=(t-r/2)*c;l.fillStyle=`${u}16`,l.setLineDash([5,4]),l.beginPath(),l.roundRect(i,d,n*s,r*c,6),l.fill(),l.stroke(),l.setLineDash([]);let h=o.slice(4),g=a?.[1]??(h.length%3==0?3:2);for(let e=0;e+g-1<h.length;e+=g){let t=h[e]*s,n=h[e+1]*c,r=g===3?h[e+2]:2;if(r<=0&&t===0&&n===0)continue;let i=f(Math.floor(e/g)+1);l.beginPath(),l.arc(t,n,4.2,0,Math.PI*2),l.fillStyle=r>=2?i:`#fff`,l.fill(),l.lineWidth=2,l.strokeStyle=r>=2?`#fff`:i,l.stroke()}p(l,i,d,m,u)}l.restore()}return d}function h(e){let t=Object.keys(e.series),n=[[/^train\/box_loss$/,`Box`,`#ff4fa3`,!0,!1],[/^train\/cls_loss$/,`Cls`,`#00d4ff`,!1,!1],[/^train\/dfl_loss$/,`DFL`,`#ff9259`,!1,!1],[/^val\/box_loss$/,`Val Box`,`#ff85c0`,!1,!0],[/^train\/seg_loss$/,`Seg`,`#26e2a5`,!1,!1],[/^train\/pose_loss$/,`Pose`,`#a259ff`,!1,!1],[/^train\/kobj_loss$/,`Kpt`,`#ffcb47`,!1,!1]],r=[];for(let[e,i,a,o,s]of n){let n=t.find(t=>e.test(t));n&&r.push({key:n,label:i,color:a,primary:o,dashed:s})}return r}function g(e){let t=Object.keys(e.series),n=[[/^metrics\/mAP50\(B\)$/,`mAP50`,`#ff4fa3`,!0],[/^metrics\/mAP50-95\(B\)$/,`mAP50-95`,`#00d4ff`,!1],[/^metrics\/mAP50\(M\)$/,`mAP50(M)`,`#a259ff`,!1],[/^metrics\/mAP50\(P\)$/,`mAP50(P)`,`#ff9259`,!1],[/^metrics\/precision\(B\)$/,`Precision`,`#26e2a5`,!1],[/^metrics\/recall\(B\)$/,`Recall`,`#ffcb47`,!1]],r=[];for(let[e,i,a,o]of n){let n=t.find(t=>e.test(t));n&&r.push({key:n,label:i,color:a,primary:o})}return r}function _(e){if(!e)return null;for(let t=e.length-1;t>=0;t--){let n=e[t];if(typeof n==`number`&&Number.isFinite(n))return n}return null}function v(e,t,n,r,i){if(e.innerHTML=``,!n||!n.epochs.length||!r.length){e.innerHTML=`<div class="chart-empty">等待首个 Epoch 数据写入 results.csv…</div>`;return}let a=n.epochs,o=a.length,s=[];for(let e of r)for(let t of n.series[e.key]??[])typeof t==`number`&&Number.isFinite(t)&&s.push(t);if(!s.length){e.innerHTML=`<div class="chart-empty">暂无有效数值</div>`;return}let c=[...s].sort((e,t)=>e-t),l=c[0],u=c[c.length-1],d=!1,f=u;if(i===`loss`&&o>=8){let e=c[Math.min(c.length-1,Math.floor(c.length*.92))];e>0&&u>e*2.2&&(f=e*1.35,d=!0)}let p=i===`percent`?Math.max(0,Math.floor(l*10)/10-.05):Math.max(0,l*.88),m=i===`percent`?Math.min(1.02,Math.max(u*1.04,p+.1)):Math.max(f*1.08,p+.05),h=e=>46+(o===1?240:e/(o-1)*480),g=e=>208-(Math.max(p,Math.min(m,e))-p)/Math.max(m-p,1e-6)*194,v=e=>i===`percent`?`${(e*100).toFixed(1)}%`:e.toFixed(3),y=document.createElement(`div`);y.className=`chart-head`,y.innerHTML=`
		<div class="chart-title-wrap">
			<span class="chart-title">${t}</span>
			${d?`<span class="chart-clip-tag" title="已自动忽略早期尖峰以清晰展示主收敛区间">已聚焦收敛区间</span>`:``}
		</div>
		<div class="chart-legend">
			${r.map(e=>{let t=_(n.series[e.key]);return`<span class="leg-item"><i style="background:${e.color}"></i>${e.label}${t==null?``:` <b>${v(t)}</b>`}</span>`}).join(``)}
		</div>
	`,e.appendChild(y);let b=document.createElement(`div`);b.className=`chart-svg-wrap`;let x=``;for(let e=0;e<=4;e++){let t=p+(m-p)*e/4,n=g(t),r=i===`percent`?`${Math.round(t*100)}%`:t.toFixed(t<1?2:1);x+=`<line x1="46" y1="${n.toFixed(1)}" x2="526" y2="${n.toFixed(1)}" class="c-grid" />`,x+=`<text x="38" y="${(n+3.5).toFixed(1)}" text-anchor="end" class="c-axis">${r}</text>`}let S=o<=5?a.map((e,t)=>[t,e]):[0,Math.floor((o-1)/2),o-1].map(e=>[e,a[e]]);for(let[e,t]of S)x+=`<text x="${h(e).toFixed(1)}" y="229" text-anchor="middle" class="c-axis">E${t}</text>`;let ee=`cg-${Math.random().toString(36).slice(2,8)}`,C=``,te=``;for(let e of r){let t=n.series[e.key]??[],r=[];for(let e=0;e<Math.min(o,t.length);e++){let n=t[e];typeof n==`number`&&Number.isFinite(n)&&r.push([h(e),g(n)])}if(!r.length)continue;let i=r.map(([e,t],n)=>`${n===0?`M`:`L`}${e.toFixed(1)},${t.toFixed(1)}`).join(` `);e.primary&&r.length>1&&(te=`<defs><linearGradient id="${ee}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${e.color}" stop-opacity="0.24"/><stop offset="100%" stop-color="${e.color}" stop-opacity="0.01"/></linearGradient></defs><path d="${i} L${r[r.length-1][0].toFixed(1)},${208 .toFixed(1)} L${r[0][0].toFixed(1)},${208 .toFixed(1)} Z" fill="url(#${ee})" />`);let a=e.dashed?` stroke-dasharray="4 3"`:``;C+=`<path d="${i}" fill="none" stroke="${e.color}" stroke-width="${e.primary?2.5:1.75}"${a} stroke-linecap="round" stroke-linejoin="round" opacity="${e.primary?1:e.dashed?.72:.88}" />`;let s=r[r.length-1];C+=`<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="${e.primary?3.8:2.5}" fill="${e.color}" />`}b.innerHTML=`
		<svg viewBox="0 0 540 236" class="curve-svg" preserveAspectRatio="none">
			${x}
			${te}
			${C}
			<line class="c-cross" x1="0" y1="14" x2="0" y2="208" visibility="hidden" />
		</svg>
		<div class="chart-tip" hidden></div>
	`,e.appendChild(b);let ne=b.querySelector(`svg`),re=b.querySelector(`.c-cross`),w=b.querySelector(`.chart-tip`);ne.addEventListener(`mousemove`,e=>{let t=ne.getBoundingClientRect(),s=(e.clientX-t.left)/t.width*540,c=Math.max(0,Math.min(1,(s-46)/480)),l=Math.round(c*(o-1)),u=h(l);re.setAttribute(`x1`,u.toFixed(1)),re.setAttribute(`x2`,u.toFixed(1)),re.setAttribute(`visibility`,`visible`);let d=r.map(e=>{let t=n.series[e.key]?.[l];if(typeof t!=`number`||!Number.isFinite(t))return``;let r=i===`percent`?`${(t*100).toFixed(2)}%`:t.toFixed(4);return`<div><i style="background:${e.color}"></i><span>${e.label}</span><b>${r}</b></div>`}).join(``);w.innerHTML=`<div class="tip-ep">Epoch ${a[l]}</div>${d}`,w.hidden=!1;let f=u/540*100;w.style.left=f>62?``:`${Math.min(f+2,62)}%`,w.style.right=f>62?`${Math.min(100-f+2,62)}%`:``}),ne.addEventListener(`mouseleave`,()=>{re.setAttribute(`visibility`,`hidden`),w.hidden=!0})}var y=`remotedesk:server`,b=`sunday:yolo-prefs`,x={get(){try{let e=JSON.parse(localStorage.getItem(b)??`{}`);return{datasetHost:typeof e.datasetHost==`string`?e.datasetHost:``,lastPaths:e.lastPaths&&typeof e.lastPaths==`object`?e.lastPaths:{},bookmarks:Array.isArray(e.bookmarks)?e.bookmarks:[],lastDataset:e.lastDataset&&e.lastDataset.host&&e.lastDataset.path?e.lastDataset:null,lastProfileId:typeof e.lastProfileId==`string`?e.lastProfileId:``,lowPower:typeof e.lowPower!=`boolean`||e.lowPower}}catch{return{datasetHost:``,lastPaths:{},bookmarks:[],lastDataset:null,lastProfileId:``,lowPower:!0}}},set(e){try{localStorage.setItem(b,JSON.stringify(e))}catch{}}};function S(e){return{layout:e.layout,totalImages:e.totalImages,labeledImages:e.labeledImages,backgroundImages:e.backgroundImages,totalBytes:e.totalBytes,detectedTask:e.detectedTask,poseKpts:e.poseKpts,classCounts:e.classCounts,classNames:e.classNames,classNamesSource:e.classNamesSource,warnings:e.warnings,scannedAt:Date.now()/1e3}}function ee(e,t,n){return{host:e,path:t,windows:/^\/[A-Za-z]:/.test(t),layout:n.layout,totalImages:n.totalImages,labeledImages:n.labeledImages,backgroundImages:n.backgroundImages,emptyLabelFiles:0,orphanLabels:0,totalBytes:n.totalBytes,detectedTask:n.detectedTask,colHist:{},poseKpts:n.poseKpts,classCounts:n.classCounts,classNames:n.classNames,classNamesSource:n.classNamesSource,warnings:n.warnings,samples:[]}}var C={get(){try{return JSON.parse(localStorage.getItem(y)??`null`)}catch{return null}},set(e){try{e?localStorage.setItem(y,JSON.stringify(e)):localStorage.removeItem(y)}catch{}}},te=[{id:`n`,name:`Nano`,desc:`超轻极速`},{id:`s`,name:`Small`,desc:`均衡主力`},{id:`m`,name:`Medium`,desc:`进阶高精`},{id:`l`,name:`Large`,desc:`重载精细`},{id:`x`,name:`XLarge`,desc:`极限旗舰`}],ne=[{id:`hbb`,label:`HBB 水平框`,short:`HBB`,desc:`常规目标检测`},{id:`obb`,label:`OBB 旋转框`,short:`OBB`,desc:`任意角度航拍/工业元件`},{id:`seg`,label:`Seg 实例分割`,short:`Seg`,desc:`像素级轮廓掩码`},{id:`pose`,label:`Pose 姿态点`,short:`Pose`,desc:`边界框 + 关键点`}],re=[{gpu:`T4`,icon:`⚡`,name:`省额度`,vram:`16 GB`,cu:`~1.2 CU/h`,desc:`轻量省额度，适合小样本与快速验证`},{gpu:`L4`,icon:`💎`,name:`性价比`,vram:`24 GB`,cu:`~2.4 CU/h`,desc:`24G 显存 Ada 架构，比 T4 快 2~3× 且很省额度`},{gpu:`A100`,icon:`🚀`,name:`主力超速`,vram:`40/80 GB`,cu:`~5.4 CU/h`,desc:`主力旗舰显卡，训练速度大幅飞跃`},{gpu:`H100`,icon:`🔥`,name:`极限超速`,vram:`80 GB`,cu:`~10+ CU/h`,desc:`顶级算力怪兽，大尺寸模型极速拉满（需对应权限）`}],w={seed:null,lr0:null,patience:null,amp:``,cosLr:``,cache:``,end2end:``,mosaic:null,closeMosaic:null,mixup:null,degrees:null,fliplr:null,flipud:null,extraParams:``},ie={quick:{label:`快速试跑`,emoji:`⚡`,hint:`30 轮验证数据与管线（进阶全走官方默认）`,patch:{...w,epochs:30,imgsz:640,batch:-1}},standard:{label:`官方默认`,emoji:`🎯`,hint:`100 轮 640，所有进阶参数不覆写，纯走 Ultralytics 官方默认`,patch:{...w,epochs:100,imgsz:640,batch:-1}},smallObj:{label:`小目标高分`,emoji:`🔍`,hint:`150 轮 960 高分辨率（进阶走官方默认）`,patch:{...w,epochs:150,imgsz:960,batch:-1}},industrial:{label:`工业固定视角`,emoji:`🏭`,hint:`120 轮 640 · 关闭上下/左右翻转 · 轻度 Mosaic`,patch:{...w,epochs:120,imgsz:640,batch:-1,mosaic:.6,degrees:5,fliplr:0,flipud:0}}};function T(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function E(e){return!Number.isFinite(e)||e<=0?`0 B`:e<1024?`${e} B`:e<1024**2?`${(e/1024).toFixed(1)} KB`:e<1024**3?`${(e/1024**2).toFixed(1)} MB`:`${(e/1024**3).toFixed(2)} GB`}function ae(e){if(e==null||!Number.isFinite(e)||e<0)return`—`;let t=Math.round(e);if(t<60)return`${t}s`;let n=Math.floor(t/60),r=t%60;return n<60?`${n}m ${r}s`:`${Math.floor(n/60)}h ${n%60}m`}function D(e){if(!e)return`—`;let t=new Date(e*1e3),n=e=>String(e).padStart(2,`0`);return`${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}function O(e){if(!e)return`—`;let t=Math.max(0,Math.floor(Date.now()/1e3-e));if(t<120)return`刚刚`;if(t<3600)return`${Math.floor(t/60)} 分钟前`;if(t<86400)return`${Math.floor(t/3600)} 小时前`;if(t<604800)return`${Math.floor(t/86400)} 天前`;let n=new Date(e*1e3),r=e=>String(e).padStart(2,`0`);return`${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())}`}function k(e,t){let n={};for(let e of Object.keys(t.classNames||{}))n[e]=0;return{host:e,path:t.path,windows:/^\/[A-Za-z]:/.test(t.path),layout:t.layout,totalImages:t.totalImages,labeledImages:t.labeledImages,backgroundImages:Math.max(0,t.totalImages-t.labeledImages),emptyLabelFiles:0,orphanLabels:0,totalBytes:t.totalBytes,detectedTask:t.detectedTask,colHist:{},poseKpts:t.poseKpts,classCounts:n,classNames:{...t.classNames||{}},classNamesSource:t.classNamesSource||``,warnings:[],samples:[]}}function A(e,t,n){return`${e}${t}${n===`hbb`?``:`-${n}`}.pt`}var j=2e3,M=6,oe=16,se=8,ce=24;function N(e){return e.replace(/\x1b\[[0-9;?]*[A-Za-z]/g,``).replace(/\x1b\][^\x07]*\x07/g,``)}function le(e){if(!e.includes(`\r`))return e;let t=e.split(`\r`),n=``;for(let e=t.length-1;e>=0;e--)if(t[e].length>0){n=t[e];break}return n}function P(e,t,n){let r=!1;if(n?.reset&&(e.lines=[],e.tail=``,e.offset=0,r=!0),n&&(e.offset=n.offset,e.size=n.size),e.loadedOnce=!0,!t)return{reset:r,trimmed:!1,addedLines:[],tailChanged:!1};let i=N(t).split(`
`),a=[],o=e.tail;if(i.length===1)e.tail=le(e.tail+i[0]);else{let t=le(e.tail+i[0]);e.lines.push(t),a.push(t);for(let t=1;t<i.length-1;t++){let n=le(i[t]);e.lines.push(n),a.push(n)}e.tail=le(i[i.length-1])}let s=!1;return e.lines.length>j&&(e.lines=e.lines.slice(-2e3),s=!0),{reset:r,trimmed:s,addedLines:a,tailChanged:e.tail!==o}}function ue(e){return e?e.lines.length?e.tail?`${e.lines.join(`
`)}\n${e.tail}`:e.lines.join(`
`):e.tail:``}function F(e){switch(e){case`queued`:return{label:`排队中`,cls:`st-queued`,active:!0};case`running`:return{label:`训练中`,cls:`st-running`,active:!0};case`starting`:return{label:`启动中`,cls:`st-starting`,active:!0};case`exporting`:return{label:`导出中`,cls:`st-starting`,active:!0};case`done`:return{label:`已完成`,cls:`st-done`,active:!1};case`stopped`:return{label:`已停止`,cls:`st-stopped`,active:!1};case`failed`:return{label:`失败`,cls:`st-failed`,active:!1};case`lost`:return{label:`已中断`,cls:`st-failed`,active:!1};default:return{label:e||`未知`,cls:`st-stopped`,active:!1}}}function de(r){let o=new u,s=[],c={profiles:[],modelHub:{host:``,path:``},dataSources:[]},l=[],d=[],p=`compose`,_=`all`,y=null,b=null,j=`curves`,N=`datasets`,le=!1,de=!1,I=!1,fe=!1,pe=``,L=new Map,me=new Map,he=new Map,ge=new Map,_e=new Map,ve=`sunday:yolo-run-cache`,ye=new Map,be=new Map,xe=new Map,R=x.get(),Se=R.lowPower!==!1,Ce=0,we=!1,Te=``;try{let e=JSON.parse(sessionStorage.getItem(ve)??`{}`);for(let[t,n]of Object.entries(e))n?.detail?.summary?.runId&&ye.set(t,n)}catch{}function Ee(e,t,n){let r=ye.get(e);if(ye.set(e,{detail:t,fetchedAt:Date.now(),artifactsAt:n??r?.artifactsAt}),ye.size>oe){let e=Array.from(ye.entries()).filter(([e])=>e!==y).sort((e,t)=>e[1].fetchedAt-t[1].fetchedAt);for(;ye.size>oe&&e.length;){let t=e.shift();t&&ye.delete(t[0])}}Oe(!1)}function De(){if(Ce&&=(clearTimeout(Ce),0),we){we=!1;try{let e=Array.from(ye.entries()).sort((e,t)=>t[1].fetchedAt-e[1].fetchedAt).slice(0,se),t=e.map(([e,t])=>`${e}:${t.detail.summary.status}:${t.detail.summary.epoch}:${t.detail.summary.name}:${t.detail.csvSig??``}:${t.detail.artifacts?.weights.length??-1}`).join(`|`);if(t===Te)return;Te=t,sessionStorage.setItem(ve,JSON.stringify(Object.fromEntries(e)))}catch{}}}function Oe(e=!1){we=!0,e?De():Ce||=window.setTimeout(De,2e4)}function ke(e){let t=xe.get(e);if(t)return xe.delete(e),xe.set(e,t),t;for(t={lines:[],tail:``,offset:-1,size:0,loadedOnce:!1},xe.set(e,t);xe.size>M;){let e=xe.keys().next().value;if(!e||e===y)break;xe.delete(e)}return t}function Ae(e,t){let n=be.get(e);if(n&&n!==t)try{n.revoke()}catch{}for(be.delete(e),be.set(e,t);be.size>ce;){let e=be.keys().next().value;if(!e)break;let t=be.get(e);be.delete(e);try{t?.revoke()}catch{}}}function je(){for(let e of be.values())try{e.revoke()}catch{}be.clear()}function Me(){Vt(),qe&&=(clearInterval(qe),0),Le?.close(),Le=null,De(),je()}window.addEventListener(`pagehide`,Me),document.addEventListener(`astro:before-swap`,Me,{once:!0});function Ne(e=!0){x.set(R),c.browser={datasetHost:R.datasetHost,lastPaths:{...R.lastPaths},bookmarks:[...R.bookmarks]},e&&o.live&&o.saveConfig(c).catch(()=>{})}function Pe(){let e=new Set(s.map(e=>e.name));for(let t of[R.datasetHost,c.dataSources[0]?.host,c.modelHub.host,s[0]?.name])if(t&&(!e.size||e.has(t)))return t;return s[0]?.name??``}function Fe(e,t,n=!1){e&&t&&(R.lastPaths[e]=t,n&&(R.datasetHost=e),Ne(!0))}async function Ie(e,t,n,r){let a=t.replace(/\/+$/,``)||t,s=a.split(`/`).pop()||`dataset`,l=c.dataSources.find(t=>t.host===e&&(t.path.replace(/\/+$/,``)||t.path)===a);return l?(n&&(l.name=n),r&&(l.lastScan=S(r))):(l={id:`ds-${Date.now()}`,name:n||s,host:e,path:a,lastScan:r?S(r):null},c.dataSources.unshift(l)),R.datasetHost=e,R.lastDataset={host:e,path:l.path},R.lastPaths[e]=i(l.path)||l.path,c.browser={datasetHost:R.datasetHost,lastPaths:{...R.lastPaths},bookmarks:[...R.bookmarks]},x.set(R),await o.saveConfig(c),Xt(),l}let Le=null,Re=null,ze=``,Be=null,Ve=``,He=0,Ue=0,z=0,We=null,Ge=0,Ke=0,qe=0,Je=0,Ye=!1,Xe=0,Ze=``,Qe=``,$e=new Map,B=null,et=!1,V=null,tt=!1,nt=new Map,rt=!1,it=``,at=new Set,H={seriesId:``,valMode:`run_val`,tierScope:`val`,valRefRunId:``,valSplitId:``,customValRels:[],customValLabel:``,targetRunIds:new Set,evalProfileId:``,weightName:`best.pt`,imgsz:0,conf:.001,iou:.7,half:!1,testBothHeads:!0,trainRatio:.8,seed:42},ot=null,st=null,ct=``,lt=``,ut=``,dt=0,ft=null,U={name:``,host:``,path:``,scan:null,classNames:{}},pt=null,W={name:``,host:``,runtime:`wsl`,wslDistro:``,colabGpu:`A100`,python:``,workspace:`~/.yolo-studio`,weightsDir:``,discoveredDistros:[],discoveredPythons:[],probe:null},G={name:``,iterateFrom:null,versionNote:``,finetuneParent:!1,datasetHost:``,datasetPath:``,datasetScan:null,classNames:{},profileId:``,family:`yolo26`,task:`hbb`,tier:`s`,customWeight:null,preset:`standard`,epochs:100,imgsz:640,batch:-1,workers:4,trainRatio:.8,optimizer:`auto`,device:``,seed:null,lr0:null,patience:null,amp:``,cosLr:``,cache:``,end2end:``,mosaic:null,closeMosaic:null,mixup:null,degrees:null,fliplr:null,flipud:null,poseKpts:[17,3],flipIdxStr:``,exportFormat:``,exportHalf:!1,extraParams:``,overrideSplit:!1,splitMode:`stratified`,customValRels:null,splitPresetId:null,splitPresetName:``,queueMode:`queue`,colabGpu:`A100`};function mt(e,t){let n=String(t||``).trim().replace(/\\/g,`/`).replace(/\/+$/,``);return/^[A-Za-z]:\//.test(n)&&(n=`/`+n),/^\/[A-Za-z]:/.test(n)&&(n=n.toLowerCase()),`${String(e||``).trim()}::${n}`}function ht(e,t){let n=mt(e,t);return(c.datasetSplits||[]).filter(e=>mt(e.datasetHost,e.datasetPath)===n).sort((e,t)=>(t.updatedAt||t.createdAt||0)-(e.updatedAt||e.createdAt||0))}function gt(){let e={};for(let[t,n]of[[`lr0`,`lr0`],[`patience`,`patience`],[`seed`,`seed`],[`mosaic`,`mosaic`],[`closeMosaic`,`close_mosaic`],[`mixup`,`mixup`],[`degrees`,`degrees`],[`fliplr`,`fliplr`],[`flipud`,`flipud`]]){let r=G[t];typeof r==`number`&&Number.isFinite(r)&&(e[n]=r)}G.amp&&(e.amp=G.amp===`true`),G.cosLr&&(e.cos_lr=G.cosLr===`true`),G.cache&&(e.cache=G.cache),G.family===`yolo26`&&G.end2end&&(e.end2end=G.end2end===`true`);for(let t of G.extraParams.split(/\r?\n/)){let n=t.trim();if(!n||n.startsWith(`#`)||!n.includes(`=`))continue;let[r,...i]=n.split(`=`),a=r.trim(),o=i.join(`=`).trim();a&&(e[a]=o===`true`||o===`True`?!0:o===`false`||o===`False`?!1:o!==``&&!Number.isNaN(Number(o))?Number(o):o.replace(/^['"]|['"]$/g,``))}return e}let K=e=>r.querySelector(e),_t=K(`.ys-mode-text`),vt=K(`.ys-mode-detail`),yt=r.querySelector(`[data-act="toggle-power"]`),bt=K(`.ys-connect-btn`),xt=K(`.ys-disconnect-btn`),St=K(`.ys-buddy`),Ct=K(`.ys-buddy-bubble`),wt=K(`.ys-runs-list`),q=K(`.ys-stage`),Tt=K(`.ys-toast`),Et=K(`.ys-ds-count`),Dt=K(`.ys-node-count`),Ot=K(`.ys-hub-count`),kt=K(`.ys-connect-dialog`),J=K(`.ys-folder-dialog`),At=K(`.ys-radar-dialog`),jt=K(`.ys-preview-dialog`),Mt=K(`.ys-lightbox-dialog`),Y=K(`.ys-split-dialog`),Nt=0;function X(e,t=`info`){Tt.textContent=e,Tt.dataset.kind=t,Tt.hidden=!1,clearTimeout(Nt),Nt=window.setTimeout(()=>Tt.hidden=!0,3600)}let Pt=0;function Z(e,t){St.dataset.mood=e,t&&(Ct.textContent=t,Ct.hidden=!1,clearTimeout(Pt),Pt=window.setTimeout(()=>Ct.hidden=!0,3800))}let Ft=[`关掉 Mac 也能在远程继续训哦 ✨`,`选好模型库，权重自动匹配同步！`,`YOLO26 免 NMS，部署超丝滑～`,`图片和 txt 放一块也没关系，我会自动整理！`,`WSL 训练时我会保活，训完自动休眠省资源～`,`同台机器可连续排队多个任务，训完自动接力、空队自动退出 📋`];St.addEventListener(`click`,()=>{Z(`happy`,Ft[Math.floor(Math.random()*Ft.length)]),window.setTimeout(()=>{Z(d.some(e=>F(e.status).active)?`busy`:`idle`)},1200)});function It(){let e=location.hash.replace(/^#/,``);if(!e.includes(`server=`))return null;let t=new URLSearchParams(e),n=t.get(`server`)?.trim(),r=t.get(`token`)?.trim();return n&&r?(history.replaceState(null,``,location.pathname+location.search),{url:n,token:r}):null}function Lt(e,t=!1){Se=e,r.dataset.lowPower=Se?`1`:`0`,document.documentElement.dataset.yoloLowPower=Se?`1`:`0`,yt&&(yt.classList.toggle(`active`,Se),yt.setAttribute(`aria-pressed`,Se?`true`:`false`),yt.textContent=Se?`🍃 低功耗`:`🌴 动态特效`),R.lowPower=Se,x.set(R),window.dispatchEvent(new CustomEvent(`yolo:power-mode`,{detail:{lowPower:Se}})),p===`run`&&y&&Ht(z),Jt(),t&&X(Se?`已开启低功耗模式：静态海景背景 + 零持续装饰动画 + 省电轮询 🍃`:`已切回正常动态模式：低帧率海景 + 装饰动画 🌴`,`info`)}Lt(Se,!1),yt?.addEventListener(`click`,()=>Lt(!Se,!0));function Rt(){Re&&=(Re.close(),null),ze=``}function zt(){Be&&=(Be.close(),null),Ve=``}function Bt(){He&&=(clearInterval(He),0),Ue=0}function Vt(){z++,We&&=(We.abort(),null),Rt(),zt(),Bt(),Ke=0}function Ht(e=z){if(e!==z||p!==`run`||!y||document.hidden){Rt(),zt(),Bt();return}let t=y,n=b?.summary??d.find(e=>e.runId===t);if(!n){Rt(),zt(),Bt();return}let r=n.status===`running`||n.status===`starting`||n.status===`exporting`,i=n.status===`queued`,a=n.runtime===`colab`&&!!n.colabCleanupPending,s=r||i||a;if(r&&n.runtime!==`colab`){let e=Se?6:3,r=`${n.host}::${e}`;if(Be&&Ve!==r&&zt(),!Be){Ve=r;let i=z;Be=o.stats(n.host,e=>{i!==z||p!==`run`||y!==t||document.hidden||e.type===`stats`&&(ot=e,An())},e)}}else zt(),n.runtime===`colab`&&An();if(j!==`log`)Rt();else{let e=ke(t);if(r||a){let n=Se?2.5:1.5,r=`${t}::${n}`;if(Re&&ze!==r&&Rt(),!Re){ze=r;let i=z,a=e.loadedOnce&&e.offset>=0?e.offset:-1;Re=o.followLog(t,(e,n,r)=>{if(i!==z||y!==t)return;let a=ke(t),o=P(a,e,r??{offset:n,size:n});p===`run`&&j===`log`&&Mn(a,o)},()=>{i===z&&y===t&&(Re=null,ze=``)},{offset:a,interval:n})}}else if(e.loadedOnce)Rt();else{let e=`${t}::once`;if(!Re||ze!==e){Rt(),ze=e;let n=z,r=null;r=o.followLog(t,(e,i,a)=>{if(n===z&&y===t){let n=ke(t),r=P(n,e,a??{offset:i,size:i});p===`run`&&j===`log`&&Mn(n,r)}r?.close(),Re===r&&(Re=null,ze=``)},()=>{r?.close(),Re===r&&(Re=null,ze=``)},{offset:-1,once:!0}),Re=r}}}if(!s)Bt();else{let e=i?Se?15e3:1e4:Se?1e4:5e3;if(He&&Ue!==e&&Bt(),!He){Ue=e;let n=z;He=window.setInterval(()=>{if(n!==z||document.hidden||p!==`run`||y!==t)return;let e=b?.summary??d.find(e=>e.runId===t);e&&(F(e.status).active||e.runtime===`colab`&&e.colabCleanupPending?On(!1):Ht(n))},e)}}}async function Ut(e,t){Vt(),je(),ye.clear(),xe.clear(),Ze=``,Qe=``,$e.clear(),st=null,Le?.close(),Le=null,o=e,r.dataset.mode=e.live?`live`:`demo`,_t.textContent=e.live?`Sunday Server`:`Demo 演示`,vt.textContent=e.live?e.label:`未连本地服务`,bt.hidden=e.live,xt.hidden=!e.live,t&&C.set(t),e.live&&(Le=e.events());try{let[t,n,r]=await Promise.all([e.hosts(),e.getConfig(),e.listRuns(!1)]);s=t,c=n,d=r,ge.clear(),me.clear(),he.clear(),_e.clear();let i=x.get(),a=n.browser,o=[];for(let e of[...a?.bookmarks??[],...i.bookmarks])e?.host&&e?.path&&!o.some(t=>t.host===e.host&&t.path===e.path)&&o.push(e);R={datasetHost:a?.datasetHost||i.datasetHost||n.dataSources[0]?.host||n.modelHub.host||t[0]?.name||``,lastPaths:{...i.lastPaths,...a?.lastPaths??{}},bookmarks:o,lastDataset:i.lastDataset??null,lastProfileId:i.lastProfileId||``,lowPower:i.lowPower!==!1},x.set(R);for(let e of c.dataSources)e.lastScan&&!L.has(`${e.host}::${e.path}`)&&L.set(`${e.host}::${e.path}`,ee(e.host,e.path,e.lastScan));let u=c.profiles.find(e=>e.id===(G.profileId||R.lastProfileId))??c.profiles[0];if(u&&(G.profileId=u.id,Gt(u)),!G.datasetPath){let e=R.lastDataset,t=e&&c.dataSources.find(t=>t.host===e.host&&t.path===e.path)||c.dataSources[0];if(t){G.datasetHost=t.host,G.datasetPath=t.path;let e=L.get(`${t.host}::${t.path}`);e&&(G.datasetScan=e,G.classNames={...e.classNames},(e.detectedTask===`hbb`||e.detectedTask===`obb`||e.detectedTask===`seg`||e.detectedTask===`pose`)&&(G.task=e.detectedTask),e.poseKpts&&(G.poseKpts=e.poseKpts))}else e?(G.datasetHost=e.host,G.datasetPath=e.path):G.datasetHost=Pe()}!W.host&&s.length&&(W.host=s[0].name),U.host=U.host||Pe(),c.modelHub.weights?.length?l=c.modelHub.weights:c.modelHub.host&&c.modelHub.path&&!c.modelHub.scannedAt?(l=[],e.scanWeights(c.modelHub.host,c.modelHub.path).then(e=>{l=e,c.modelHub.weights=e,c.modelHub.scannedAt=Date.now()/1e3,Xt(),(p===`compose`||p===`nodes`)&&un()}).catch(()=>{})):l=[],!e.live&&d.length&&(y=d[0].runId,p=`compose`),Xt(),cn(),un(),Jt(),qt(!0);let f=d.filter(e=>F(e.status).active).length;Z(f>0?`busy`:`happy`,e.live?`已连上 Sunday Server（${s.length} 台主机）`:`当前为 Demo 演示模式，可自由点按体验～`)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}async function Wt(e,t,n=!1){let r=new a(e.replace(/\/+$/,``),t);try{let e=await r.ping();if(!e.features?.includes(`yolo`)){let t=`检测到旧版服务 (v${e.version})，请在菜单栏点击 Restart Server 升级到 Sunday Server 0.8+`;return n||X(t,`err`),t}return await Ut(r,{url:r.base,token:t}),null}catch(e){let t=e instanceof Error?e.message:`连接失败`;return n||X(t,`err`),t}}function Gt(e){e.runtime===`colab`?(G.colabGpu=e.colabGpu||`A100`,G.workers=4,G.device=`0`):(G.workers=e.runtime===`windows`?2:4,e.probe?.gpus?.length?G.device=`0`:e.probe&&!e.probe.cudaAvailable&&(G.device=`cpu`))}async function Kt(e=!1){if(tt)return V;tt=!0;try{let e=await o.driveStatus(!0);return V=e,p===`nodes`&&N===`nodes`&&$(),e}catch(t){return e||X(t instanceof Error?t.message:String(t),`err`),null}finally{tt=!1}}async function qt(e=!1){if(et)return B;et=!0;try{let e=await o.colabStatus();return B=e,p===`nodes`&&N===`nodes`?$():p===`compose`&&fn()?.runtime===`colab`&&Q(),e}catch(t){return e||X(t instanceof Error?t.message:String(t),`err`),null}finally{et=!1}}function Jt(){if(!d.some(e=>F(e.status).active)||document.hidden){qe&&(clearInterval(qe),qe=0,Je=0);return}let e=Se?3e4:18e3;qe&&Je===e||(qe&&=(clearInterval(qe),0),Je=e,qe=window.setInterval(async()=>{if(document.hidden||Ye)return;let e=d.filter(e=>F(e.status).active);if(!e.length)clearInterval(qe),qe=0,Je=0;else if(!(p===`run`&&y&&e.length===1&&e[0].runId===y)){Ye=!0;try{let e=await o.listRuns(!1,``,!0);Xe=Date.now(),d=e,cn(),Jt()}catch{}finally{Ye=!1}}},e))}document.addEventListener(`visibilitychange`,()=>{document.hidden?(De(),qe&&(clearInterval(qe),qe=0,Je=0),p===`run`&&Ht(z)):(p===`run`&&y&&(Ht(z),On(!1)),d.some(e=>F(e.status).active)&&Date.now()-Xe>12e3&&!Ye?(Ye=!0,o.listRuns(!1,``,!0).then(e=>{Xe=Date.now(),d=e,cn(),Jt()}).catch(()=>{}).finally(()=>{Ye=!1})):Jt())});async function Yt(e,t){let n=t.trim();if(!n)return X(`任务名不能为空`,`err`);try{let t=await o.renameRun(e,n),r=t.run;if(d=d.map(t=>t.runId===e?r:t),b&&b.summary.runId===e)b={...b,summary:r,job:{...b.job,name:r.name,nameUpdatedAt:r.nameUpdatedAt}},Ee(e,b),Oe(!0);else{let t=ye.get(e);t&&(t.detail.summary=r,Ee(e,t.detail),Oe(!0))}if(cn(),p===`run`&&y===e){let t=q.querySelector(`.rm-title-row h2`);t&&(t.textContent=r.name||r.seriesName||e)}X(t.remoteSynced===!1?`已改名为「${n}」（已本地保存，远程离线暂未同步）`:`已改名为「${n}」`,`ok`)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}function Xt(){Et.textContent=`${c.dataSources.length}`,Dt.textContent=`${c.profiles.length}`,Ot.textContent=l.length?`${l.length}`:c.modelHub.path?`已配`:`0`,r.querySelectorAll(`.ys-nav-card`).forEach(e=>{e.classList.toggle(`active`,e.dataset.nav===`compose`&&p===`compose`||e.dataset.nav===`nodes`&&p===`nodes`)})}function Zt(e){N=e,ln(`nodes`)}function Qt(e){return e.seriesId||e.runId}function $t(e){let t=Qt(e);return d.filter(e=>Qt(e)===t).sort((e,t)=>(t.version??1)-(e.version??1)||(t.createdAt??0)-(e.createdAt??0))}function en(e){if(!e)return``;let t=e.hostDrive,n=t??e.disk;if(!n||!n.totalBytes)return``;let r=t?t.drive:e.mountLabel||`/`,i=(n.freeBytes/1024**3).toFixed(0);return`<span class="mini-tag ${n.percent>=90?`err`:n.percent>=80?`warn`:``}" title="${T(e.workspacePath)}${t?.basePath?` · 宿主盘 ${t.basePath}`:``}">💾 ${T(r)} 剩 ${i}G</span>`}function tn(e,t){if(!e)return t?`<div class="sn-storage-empty mono">📂 工作区：${T(t)} <span class="sn-st-hint">（点「🩺 体检」查看对应磁盘剩余空间）</span></div>`:``;let n=e.hostDrive,r=n??e.disk,i=Math.min(100,Math.max(0,r?.percent??0)),a=i>=90?`crit`:i>=80?`warn`:`ok`,o=n?`${n.drive} 盘（${n.note||`WSL 所在盘`}）`:`${e.mountLabel||`/`} 分区`,s=E(r?.freeBytes??0),c=E(r?.totalBytes??0),l=e.workspaceUsage,u=l&&l.totalBytes>0?`已占 ${E(l.totalBytes)}（数据 ${E(l.datasetsBytes)} · 权重 ${E(l.weightsBytes)} · 任务 ${E(l.runsBytes)}）`:`工作区暂无历史占用`;return`
		<div class="sn-storage ${a}" title="${T(n?.basePath?`WSL 虚拟盘路径：${n.basePath}`:e.workspacePath)}">
			<div class="sn-st-top">
				<span class="sn-st-path mono" title="${T(e.workspacePath)}">📂 ${T(e.workspacePath)}</span>
				<span class="sn-st-disk">💾 ${T(o)} · 剩 <b>${s}</b> / ${c} (${i.toFixed(0)}%)</span>
			</div>
			<div class="sn-st-bar"><i style="width:${i}%"></i></div>
			<div class="sn-st-sub">${u}</div>
		</div>`}function nn(e){return new Promise(t=>{let n=document.createElement(`dialog`);n.className=`ys-dlg ys-del-dlg`;let i=`v${e.version??1}`,a=e.name||e.seriesName||e.runId,o=e.runtime===`colab`,s=e.bestMap50==null?F(e.status).label:`mAP50 ${(e.bestMap50*100).toFixed(1)}%`,c=o?`Mac 本地归档目录（权重与图表）`:`远程主机 ${e.host} 上的该版本目录`;n.innerHTML=`
				<div class="del-dlg-box">
					<div class="del-dlg-head">
						<span class="del-dlg-ico">🗑️</span>
						<div>
							<h3>删除迭代版本 ${T(i)}</h3>
							<p>${T(a)} · ${T(e.model)} · ${T(s)}</p>
						</div>
					</div>
					<div class="del-dlg-tip">
						选「仅从列表隐藏」会保留磁盘文件且刷新后不再重新出现；选「彻底删除」会同步清理 <b>${T(c)}</b> 释放磁盘空间。
					</div>
					<div class="del-dlg-acts">
						<button type="button" class="ys-btn ghost sm" data-del-choice="cancel">取消</button>
						<button type="button" class="ys-btn soft sm" data-del-choice="hide">🙈 仅从列表隐藏</button>
						<button type="button" class="ys-btn danger sm" data-del-choice="remote">🗑️ 彻底删除（含文件）</button>
					</div>
				</div>`,r.appendChild(n);let l=!1,u=e=>{if(!l){l=!0;try{n.close()}catch{}n.remove(),t(e)}};n.querySelectorAll(`[data-del-choice]`).forEach(e=>{e.addEventListener(`click`,()=>u(e.dataset.delChoice))}),n.addEventListener(`cancel`,()=>u(`cancel`)),n.addEventListener(`click`,e=>{e.target===n&&u(`cancel`)}),n.showModal()})}async function rn(e){let t=await nn(e);if(t===`cancel`)return;let n=t===`remote`;try{await o.deleteRun(e.runId,n);let t=Qt(e);if(d=d.filter(t=>t.runId!==e.runId),ye.delete(e.runId),xe.delete(e.runId),Oe(!0),X(n?`已彻底删除 v${e.version??1}（含${e.runtime===`colab`?`本地归档`:`远程`}文件）`:`已从归档中移除 v${e.version??1}（刷新不再出现）`,`ok`),cn(),p===`run`&&y===e.runId){let e=d.filter(e=>Qt(e)===t).sort((e,t)=>(t.version??1)-(e.version??1)||(t.createdAt??0)-(e.createdAt??0));e.length?Dn(e[0].runId):(y=null,b=null,ln(`compose`))}else p===`run`&&Pn()}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}function an(e,t){let n=$t(e),r=F(e.status),i=e.status===`queued`,a=e.totalEpochs>0?Math.min(Math.max(0,e.epoch),e.totalEpochs):Math.max(0,e.epoch),o=e.totalEpochs>0?Math.min(100,Math.round(a/e.totalEpochs*100)):0,s=p===`run`&&y===e.runId?`selected`:``,c=e.family===`yolo26`?`pill-y26`:`pill-y11`,l=i&&e.queuePosition?`${r.label} #${e.queuePosition}`:r.label,u=e.version??1,d=u>1||n.length>1,f=e.name||e.seriesName||e.runId,m=e.model?e.model.replace(/\.pt$/i,``):``,h=e.runtime===`colab`?`<span class="pill pill-colab">⚡ Colab·${T(e.colabGpu||`GPU`)}</span>`:`<span class="pill pill-node">${T(e.host)}${e.runtime===`wsl`?`·WSL`:e.runtime===`windows`?`·Win`:``}</span>`;return`
		<div class="ys-run-item ${s} ${t?`is-live`:``}" role="button" tabindex="0" data-run-id="${T(e.runId)}">
			<div class="ri-top">
				<span class="ri-name" title="${T(f)}">${d?`<em class="ver-tag">v${u}</em>`:``}${T(f)}</span>
				<button type="button" class="ri-rename-btn" data-rename-run="${T(e.runId)}" title="重命名任务">✏️</button>
				<span class="st-pill ${r.cls}"><i class="st-dot"></i>${l}</span>
			</div>
			<div class="ri-tags">
				<span class="pill ${c}">${e.family.toUpperCase()}</span>
				<span class="pill pill-task-${e.task}">${e.task.toUpperCase()}</span>
				${m?`<span class="pill pill-model-mini" title="${T(e.model)}">${T(m)}</span>`:``}
				${h}
			</div>
			${i?`<div class="ri-wait">⏳ 等待前序任务结束后自动接力 · ${e.totalEpochs} 轮</div>`:`<div class="ri-bar-row">
						<div class="ri-bar"><i style="width:${o}%"></i></div>
						<span class="ri-ep">E${a}/${e.totalEpochs}</span>
					</div>`}
			<div class="ri-foot">
				<span>${e.bestMap50==null?T(e.model):`mAP50 <b>${(e.bestMap50*100).toFixed(1)}%</b>`}</span>
				<span>${D(e.createdAt)}</span>
			</div>
			${n.length>1?`<div class="ri-vers" aria-label="同系列版本">
							${n.slice(0,6).map(t=>{let n=F(t.status),r=t.runId===e.runId?`cur`:``,i=t.runtime===`colab`?`Colab·${t.colabGpu||`GPU`}`:t.host,a=`v${t.version??1} · ${t.name||t.seriesName} · ${i} · ${t.model} · ${n.label}${t.bestMap50==null?``:` · mAP50 ${(t.bestMap50*100).toFixed(1)}%`}${t.versionNote?` · ${t.versionNote}`:``}`;return`<button type="button" class="ri-ver-pill ${r}" data-ver-run="${T(t.runId)}" title="${T(a)}"><i class="vdot ${n.cls}"></i>v${t.version??1}</button>`}).join(``)}
							${n.length>6?`<span class="ri-ver-more">+${n.length-6}</span>`:``}
						</div>`:``}
		</div>`}let on=!1;function sn(){on||(on=!0,wt.addEventListener(`click`,e=>{let t=e.target;if(!t)return;let n=t.closest(`[data-ver-run]`);if(n){e.stopPropagation(),n.dataset.verRun&&Dn(n.dataset.verRun);return}let r=t.closest(`[data-rename-run]`);if(r){e.stopPropagation();let t=r.dataset.renameRun,n=d.find(e=>e.runId===t);if(!n)return;let i=r.closest(`.ys-run-item`),a=i?.querySelector(`.ri-name`);if(!i||!a)return;let o=n.name||n.seriesName||n.runId,s=document.createElement(`input`);s.className=`ys-input sm`,s.value=o,s.style.flex=`1`,s.style.minWidth=`0`,s.style.padding=`0.16rem 0.4rem`,s.style.fontSize=`0.78rem`;let c=!1,l=()=>{c||(c=!0,Ze=``,cn())},u=async()=>{if(c)return;c=!0;let e=s.value.trim();!e||e===o?(Ze=``,cn()):(Ze=``,await Yt(t,e))};s.addEventListener(`click`,e=>e.stopPropagation()),s.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),u()):e.key===`Escape`&&(e.preventDefault(),l())}),s.addEventListener(`blur`,()=>u()),a.replaceWith(s),r.style.display=`none`,s.focus(),s.select();return}if(t.closest(`input,button`))return;let i=t.closest(`.ys-run-item`);i?.dataset.runId&&Dn(i.dataset.runId)}),wt.addEventListener(`keydown`,e=>{let t=e.target;if(!t||t.tagName===`INPUT`)return;let n=t.closest(`.ys-run-item`);n?.dataset.runId&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),Dn(n.dataset.runId))}))}function cn(){if(sn(),wt.querySelector(`input.ys-input`))return;let e=d.filter(e=>_===`active`?F(e.status).active:_!==`done`||!F(e.status).active);if(r.querySelectorAll(`.ys-filter-btn`).forEach(e=>{e.classList.toggle(`active`,e.dataset.filter===_)}),!e.length){let e=`<div class="ys-empty-mini">还没有训练任务<br/>点上方按钮开始第一次训练吧 ✨</div>`;Ze!==e&&(wt.innerHTML=e,Ze=e,Qe=``,$e.clear());return}let t=e.filter(e=>F(e.status).active).sort((e,t)=>{let n=+(e.status===`queued`),r=+(t.status===`queued`);return n===r?(t.createdAt??0)-(e.createdAt??0):n-r}),n=e.filter(e=>!F(e.status).active),i=new Set(t.map(e=>Qt(e))),a=[],o=new Map;for(let e of n){let t=Qt(e),n=p===`run`&&e.runId===y;if(_===`all`&&i.has(t)&&!n)continue;let r=o.get(t);r||(r=[],o.set(t,r),a.push({sid:t,items:r})),r.push(e)}let s=[],c=[],l=``,u=``;if(t.length){let e=t.filter(e=>e.status!==`queued`).length,n=t.length-e;l=`<div class="ri-section-label live"><span>🔥 进行中</span><span>${e>1?`${e} 台并行中${n?` · ${n} 排队`:``}`:n?`${e} 训 · ${n} 排队`:`运行中`}</span></div>`,c.push(l);for(let e of t){let t=an(e,!0);s.push({id:e.runId,html:t}),c.push(t)}}if(a.length){t.length&&(u=`<div class="ri-section-label"><span>📦 历史归档</span><span>${a.length} 组</span></div>`,c.push(u));for(let{items:e}of a){e.sort((e,t)=>(t.version??1)-(e.version??1)||(t.createdAt??0)-(e.createdAt??0));let t=(p===`run`?e.find(e=>e.runId===y):void 0)??e[0],n=an(t,!1);s.push({id:t.runId,html:n}),c.push(n)}}let f=c.join(``);if(f===Ze)return;let m=`${l}|${u}|${s.map(e=>e.id).join(`,`)}`;if(m===Qe&&wt.children.length>0){for(let e of s){if($e.get(e.id)===e.html)continue;let t=wt.querySelector(`.ys-run-item[data-run-id="${CSS.escape(e.id)}"]`);if(t){let n=document.createElement(`template`);n.innerHTML=e.html.trim();let r=n.content.firstElementChild;r&&(t.replaceWith(r),$e.set(e.id,e.html))}}Ze=f}else{wt.innerHTML=f,Ze=f,Qe=m,$e.clear();for(let e of s)$e.set(e.id,e.html)}}function ln(e){e!==`run`&&Vt(),p=e,Xt(),cn(),un()}function un(){p===`compose`?Q():p===`run`?Pn():$()}function dn(e,t,n){let r=A(e,t,n).toLowerCase();return l.find(e=>e.name.toLowerCase()===r)}function fn(){return c.profiles.find(e=>e.id===G.profileId)??c.profiles[0]}function pn(e){if(!e||e.runtime===`colab`)return{running:0,queued:0,busy:!1};let t=t=>t.host===e.host&&t.runtime===e.runtime&&(t.wslDistro||``)===(e.wslDistro||``),n=0,r=0;for(let e of d)t(e)&&(e.status===`queued`?r++:(e.status===`running`||e.status===`starting`||e.status===`exporting`)&&n++);return{running:n,queued:r,busy:n>0||r>0}}function mn(e){return e?e.runtime===`colab`?{badge:`⚡ Colab 云端超速 · 训完自动归档停机`,desc:`单包上传数据集到 Google Colab GPU，训完自动把权重/图表拉回 Mac 本地并立刻释放 VM`}:G.datasetHost?G.datasetHost===e.host?e.runtime===`wsl`?{badge:`🚀 Win→WSL 本地极速缓存`,desc:`同机从 Windows 盘增量复制到 WSL ext4，大幅加速训练 IO`}:{badge:`⚡ 同机零拷贝`,desc:`无需网络传输，自动零拷贝映射 images/labels 目录`}:{badge:`📡 跨机增量流式同步`,desc:`${G.datasetHost} → ${e.host}（仅传新增/变更文件，训练机自动缓存）`}:{badge:`待选择`,desc:`选好数据源和训练节点后自动规划传输策略`}:{badge:`待选择`,desc:`选好数据源和训练节点后自动规划传输策略`}}function Q(){let e=fn(),t=G.datasetScan,n=mn(e),r=l.filter(e=>e.custom),i=A(G.family,G.tier,G.task),a=dn(G.family,G.tier,G.task),o=!e?.probe||e.probe.supportsYolo26,s=`${G.datasetPath?G.datasetPath.replace(/\/+$/,``).split(`/`).pop():`train`}-${G.customWeight?G.customWeight.name.replace(/\.pt$/i,``):i.replace(/\.pt$/i,``)}`,u=Object.entries(G.classNames).sort((e,t)=>Number(e[0])-Number(t[0])),d=G.datasetHost&&G.datasetPath?`${G.datasetHost}::${G.datasetPath}`:``,p=c.dataSources.find(e=>`${e.host}::${e.path}`===d),m=e?.probe?.gpus?.[0],h=pn(e),g=h.busy&&G.queueMode!==`parallel`,_=G.iterateFrom,v=!!(_?.parentBestPt&&e&&e.host===_.parentHost&&e.runtime===_.parentRuntime&&(e.wslDistro||``)===(_.parentWslDistro||``));!v&&G.finetuneParent&&(G.finetuneParent=!1);let y=gt(),b=Object.keys(y).length,x=b?Object.entries(y).map(([e,t])=>`${e}=${t}`).join(`, `):`无（100% 沿用 Ultralytics 官方默认）`;q.innerHTML=`
		<div class="ys-compose">
			<div class="ys-hero-bar">
				<div>
					<h2 class="ys-page-title">✨ 新建 YOLO 训练任务</h2>
					<p class="ys-page-sub">在顶部快捷选好数据集与训练节点，下方专注调模型与参数，启动后脱离 Mac 后台静默开训。</p>
				</div>
				<div class="ys-preset-strip" aria-label="快捷场景预设">
					${Object.entries(ie).map(([e,t])=>`<button type="button" class="ys-preset-chip ${G.preset===e?`active`:``}" data-preset="${e}" title="${t.hint}"><span>${t.emoji}</span>${t.label}</button>`).join(``)}
				</div>
			</div>

			<!-- 版本迭代模式全息提示条 -->
			${_?`<section class="ys-iter-banner">
							<div class="iter-head">
								<div class="iter-title">
									<span class="ver-tag lg">v${_.parentVersion} → v${_.nextVersion}</span>
									<b>正在迭代「${T(_.seriesName)}」新版本</b>
									<span class="mini-tag ok">♻️ 复用同一数据集缓存 · 仅增量同步变动文件，不重复占盘</span>
								</div>
								<button type="button" class="ys-btn ghost xs" data-act="cancel-iter">✕ 改为全新任务</button>
							</div>
							<div class="iter-row">
								<label class="iter-note-wrap">
									<span>迭代备注</span>
									<input class="ys-input sm" data-bind="versionNote" value="${T(G.versionNote)}" placeholder="如：补标 30 张反光样本，epochs 调整为 150" />
								</label>
								${v?`<div class="iter-wt-seg" role="group" aria-label="权重起点">
												<button type="button" class="ld-q-opt ${G.finetuneParent?``:`active`}" data-finetune="0">📦 原预训练 (${T(_.parentModel)})</button>
												<button type="button" class="ld-q-opt ${G.finetuneParent?`active`:``}" data-finetune="1">🔥 基于 v${_.parentVersion} best.pt 微调</button>
											</div>`:``}
							</div>
						</section>`:``}

			<!-- 紧凑顶部上下文栏：数据集 + 计算节点一键切换，不占主画面 -->
			<section class="ys-context-bar">
				<div class="ctx-slot">
					<div class="ctx-head">
						<span class="ctx-title">📁 数据集</span>
						<div class="ys-chip-row">
							<button type="button" class="ys-btn neon xs" data-act="open-radar" title="从母文件夹自动探测最新项目、标签类型与类名">✨ 智能探测</button>
							<button type="button" class="ys-btn primary xs" data-act="quick-pick-ds">📂 选文件夹</button>
							<button type="button" class="ys-btn soft xs" data-act="scan-ds" ${G.datasetHost&&G.datasetPath?``:`disabled`}>🔍 ${t?`重扫`:`体检`}</button>
							${t?`<button type="button" class="ys-btn soft xs" data-act="open-preview">🖼️ 抽查标注</button>`:``}
							${t?`<button type="button" class="ys-btn ghost xs" data-act="toggle-classes">${de?`收起类别 ▲`:`类别 (${u.length}) ▼`}</button>`:``}
							<button type="button" class="ys-btn ghost xs" data-act="go-res" data-tab="datasets">管理</button>
						</div>
					</div>
					<div class="ctx-row">
						<select class="ys-input" data-act="pick-ds">
							${!c.dataSources.length&&!d?`<option value="">暂无已配置数据集 — 点「✨ 智能探测」或「📂 选文件夹」…</option>`:`<option value="">选择已配置数据集…</option>`}
							${c.dataSources.map(e=>`<option value="${T(e.id)}" ${p?.id===e.id?`selected`:``}>${T(e.name)} · ${T(e.host)} (${T(e.path)})</option>`).join(``)}
							${!p&&d?`<option value="__custom__" selected>当前目录 · ${T(G.datasetHost)}:${T(G.datasetPath)}</option>`:``}
						</select>
					</div>
					<div class="ctx-meta">
						${t?`<span class="mini-tag ok">🖼️ ${t.totalImages} 图（${t.labeledImages} 已标）</span>
								   <span class="mini-tag">${E(t.totalBytes)}</span>
								   <span class="pill pill-task-${t.detectedTask===`mixed`||t.detectedTask===`unknown`?`hbb`:t.detectedTask}">${t.detectedTask.toUpperCase()}</span>
								   ${t.classNamesSource?`<span class="mini-tag" title="自动匹配的类名文件">📄 ${T(t.classNamesSource)}</span>`:``}
								   ${t.warnings.length?`<span class="mini-tag warn" title="${T(t.warnings.join(`；`))}">⚠️ ${t.warnings.length} 项提示</span>`:``}`:G.datasetHost&&G.datasetPath?`<span>点击右侧 <b>🔍 体检</b> 自动统计图片、识别任务并预览标注</span>`:`<span>点 <b>✨ 智能探测</b> 自动发现母文件夹里的最新项目与类名</span>`}
					</div>
					${c.projectRoot?.recommendations?.length?`<div class="ctx-rec-strip" aria-label="智能探测最新推荐">
									<span class="ctx-rec-lbl" title="来源：${T(c.projectRoot.host)} · ${T(c.projectRoot.path)}">🛰️ 推荐</span>
									${c.projectRoot.recommendations.slice(0,3).map((e,t)=>{let n=G.datasetHost===c.projectRoot.host&&G.datasetPath===e.path,r=Object.values(e.classNames||{}).slice(0,5).join(`, `),i=e.detectedTask===`mixed`||e.detectedTask===`unknown`?`hbb`:e.detectedTask,a=e.projectName===e.folderLabel?e.folderLabel:`${e.projectName}/${e.folderLabel}`;return`<button type="button" class="ctx-rec-chip ${n?`active`:``}" data-quick-rec="${t}" title="${T(e.relPath)} · ${e.labeledImages}/${e.totalImages} 图${r?` · 类别: ${r}`:``}${e.classNamesSource?` (${e.classNamesSource})`:``} · ${O(e.latestMtime)}">
												<span class="rc-task pill-task-${i}">${T(e.detectedTask)}</span>
												<span class="rc-name">${T(a)}</span>
												<small>${e.totalImages}图</small>
											</button>`}).join(``)}
									<button type="button" class="ys-btn ghost xs" data-act="open-radar">全部 (${c.projectRoot.totalDatasets??c.projectRoot.recommendations.length}) ›</button>
								</div>`:``}
				</div>

				<div class="ctx-slot">
					<div class="ctx-head">
						<span class="ctx-title">🖥️ 远程训练节点</span>
						<button type="button" class="ys-btn ghost xs" data-act="go-res" data-tab="nodes">⚙️ 管理节点</button>
					</div>
					<div class="ctx-row">
						<select class="ys-input" data-act="pick-profile">
							${c.profiles.length?c.profiles.map(t=>{if(t.runtime===`colab`)return`<option value="${T(t.id)}" ${t.id===(e?.id??``)?`selected`:``}>⚡ ${T(t.name)} · Colab 超速 (${T(t.colabGpu||`A100`)})</option>`;let n=t.probe?.gpus?.[0],r=t.runtime===`wsl`?`WSL ${t.wslDistro||``}`.trim():t.runtime;return`<option value="${T(t.id)}" ${t.id===(e?.id??``)?`selected`:``}>${T(t.name)} · ${T(r)}${n?` · ${T(n.name)}`:``}</option>`}).join(``):`<option value="">暂无已配置节点 — 点右侧「⚙️ 管理节点」添加…</option>`}
						</select>
					</div>
					<div class="ctx-meta">
						${e?.runtime===`colab`?`<div class="colab-inline-tiers" role="group" aria-label="选择 Colab 显卡档位">
										${re.map(e=>{let t=!!B?.ineligibleGpus?.includes(e.gpu);return`<button type="button" class="colab-inline-chip ${G.colabGpu===e.gpu?`active`:``} ${t?`ineligible`:``}" data-compose-colab-gpu="${e.gpu}" title="${e.vram} · ${e.cu} · ${e.desc}${t?`（当前账号未开通该档位）`:``}">${e.icon} ${e.gpu} ${e.name}${t?` · 未开通`:``}</button>`}).join(``)}
									</div>
									${B?.balance==null?``:`<span class="colab-cu-badge" title="当前 Google Colab 账号剩余 Compute Units">💎 ${B.balance.toFixed(1)} CU</span>`}
									${B?.driveConfigured?`<span class="mini-tag ok" title="数据集免额度上传到 Google Drive (MyDrive/yolo/)，Colab 开机后走 Google 内网几秒直拉并备份模型">☁️ Drive 中转 (${T(B.driveRootFolder||`yolo`)}/) · 0 额度上传</span>`:`<span class="mini-tag ok" title="${T(n.desc)}">🛡️ 训完自动归档并停机</span>`}`:e?`${m?`<span class="mini-tag gpu">🎮 ${T(m.name)} · ${(m.totalMemMB/1024).toFixed(0)}G</span>`:`<span class="mini-tag">未体检 GPU</span>`}
									   ${e.probe?.ultralyticsVersion?`<span class="mini-tag">ultralytics ${T(e.probe.ultralyticsVersion)}</span>`:``}
									   ${en(e.probe?.storage)}
									   ${h.busy?`<span class="mini-tag busy">⏳ 忙碌：${h.running} 训${h.queued?` · ${h.queued} 排`:``}</span>`:`<span class="mini-tag ok">空闲</span>`}
									   <span class="mini-tag" title="${T(n.desc)}">${n.badge}</span>`:`<span>支持 Linux / Windows / WSL 及 ⚡ Google Colab 云端超速 GPU</span>`}
					</div>
				</div>

				${t&&de?(()=>{let e=u.filter(([e])=>(t.classCounts[e]??0)===0).map(([e])=>e),n=u.some(([e])=>(t.classCounts[e]??0)>0),r=Object.keys(t.classNames||{}).sort(),i=Object.keys(G.classNames).sort(),a=r.length!==i.length||i.some(e=>G.classNames[e]!==(t.classNames||{})[e]),o=u.map(([e])=>Number(e)),s=o.some((e,t)=>e!==t);return`<div class="ctx-classes-panel">
									<div class="ds-classes-head">
										<span>编辑写入 <code>data.yaml</code> 的类别（共 <b>${u.length}</b> 类，可改名 / 增删）：</span>
										<div class="ys-chip-row">
											${e.length&&n?`<button type="button" class="ys-btn soft xs" data-act="prune-empty-cls" title="一键移除所有标注数为 0 的多余类别">🧹 清除 0 样本 (${e.length})</button>`:``}
											<button type="button" class="ys-btn soft xs" data-act="add-cls" title="新增一个类别写入 data.yaml">＋ 添加类别</button>
											${a?`<button type="button" class="ys-btn ghost xs" data-act="reset-cls" title="恢复为自动扫描识别到的全部类别">↺ 还原识别</button>`:``}
											${t.warnings.length?`<span class="mini-tag warn">${T(t.warnings[0])}</span>`:``}
										</div>
									</div>
									<div class="ds-classes">
										${u.map(([e,n])=>{let r=t.classCounts[e]??0,i=u.length>1;return`<span class="cls-pill ${r===0?`is-zero`:``}" style="--cc:${f(Number(e))}">
													<i class="cls-dot"></i>
													<span class="cls-id">${e}</span>
													<input class="cls-edit" data-cls-id="${e}" value="${T(n)}" />
													<span class="cls-cnt ${r===0?`zero`:``}">${r}</span>
													${i?`<button type="button" class="cls-del" data-del-cls="${e}" title="删除类别 ${e} (${T(n)})">×</button>`:``}
												</span>`}).join(``)}
									</div>
									${s?`<div class="cls-hint">ℹ️ 类别 ID 存在空缺（${o.join(`, `)}），训练时将自动重排为连续 0..${u.length-1} 并过滤被删类别的框，不修改原始数据集。</div>`:``}
								</div>`})():``}
			</section>

			<!-- 主舞台：左 ① 模型架构与权重  ↔  右 ② 训练超参数（严格单排等高） -->
			<div class="ys-steps-grid">
				<!-- ① 模型架构与预训练权重 -->
				<section class="ys-card ys-step-card">
					<header class="ys-card-head">
						<span class="step-badge">1</span>
						<div>
							<h3>模型架构与预训练权重</h3>
							<p class="card-sub">${c.modelHub.path?`已关联权重库 ${T(c.modelHub.host)}:${T(c.modelHub.path)}`:`可在资源配置中指定已有 .pt 权重目录`}</p>
						</div>
						<button type="button" class="ys-btn ghost xs" data-act="go-res" data-tab="hub">📦 模型库 (${l.length})</button>
					</header>

					<div class="ys-step-body">
						<div class="ys-seg-row">
							<button type="button" class="ys-seg-btn ${G.family===`yolo26`?`active y26`:``}" data-family="yolo26">
								<b>YOLO26</b><span>✨ 端到端免 NMS · 新一代</span>
							</button>
							<button type="button" class="ys-seg-btn ${G.family===`yolo11`?`active y11`:``}" data-family="yolo11">
								<b>YOLO11</b><span>经典稳定 · 生态最全</span>
							</button>
						</div>
						${!o&&G.family===`yolo26`?`<div class="inline-warn">⚠️ 当前所选节点的 ultralytics 版本似乎不支持 YOLO26，建议切换虚拟环境或改选 YOLO11。</div>`:``}

						<div class="ys-label-sm"><span>任务类型</span></div>
						<div class="task-grid">
							${ne.map(e=>{let n=t&&t.detectedTask===e.id;return`<button type="button" class="task-pill ${G.task===e.id?`active t-${e.id}`:``}" data-task="${e.id}">
									<div class="tp-head"><b>${e.label}</b>${n?`<i class="rec-tag">推荐</i>`:``}</div>
									<span>${e.desc}</span>
								</button>`}).join(``)}
						</div>

						${G.task===`pose`?`<div class="pose-bar">
										<label>关键点数 K <input type="number" min="1" max="128" class="ys-input sm" data-bind="poseK" value="${G.poseKpts[0]}" /></label>
										<label>坐标维度
											<div class="chip-inline">
												<button type="button" class="opt-chip ${G.poseKpts[1]===3?`active`:``}" data-pose-dim="3">3 (x,y,vis)</button>
												<button type="button" class="opt-chip ${G.poseKpts[1]===2?`active`:``}" data-pose-dim="2">2 (x,y)</button>
											</div>
										</label>
										<label class="grow">flip_idx（可选，逗号分隔）<input class="ys-input sm mono" data-bind="flipIdxStr" value="${T(G.flipIdxStr)}" placeholder="如 0,2,1,4,3..." /></label>
									</div>`:``}

						<div class="ys-label-sm"><span>模型规模</span></div>
						<div class="tier-grid">
							${te.map(e=>{let t=dn(G.family,e.id,G.task);return`<button type="button" class="tier-card ${!G.customWeight&&G.tier===e.id?`active`:``}" data-tier="${e.id}">
									<div class="tc-top"><b>${e.id.toUpperCase()}</b><span>${e.name}</span></div>
									<div class="tc-desc">${e.desc}</div>
									<div class="tc-src ${t?`hit`:`cloud`}">${t?`📦 仓库已有`:`☁️ 自动拉取`}</div>
								</button>`}).join(``)}
						</div>

						${r.length?`<div class="custom-weights-box">
										<span class="ys-label-sm">或直接微调权重库中的自定义 .pt / .yaml：</span>
										<div class="ys-chip-row">
											${r.map(e=>`<button type="button" class="opt-chip ${G.customWeight?.path===e.path?`active`:``}" data-custom-weight="${T(e.path)}" data-cw-name="${T(e.name)}">🎯 ${T(e.name)} <small>${E(e.size)}</small></button>`).join(``)}
										</div>
									</div>`:``}
					</div>

					<div class="weight-summary ys-card-foot">
						当前选用：<code>${T(_&&G.finetuneParent&&v?`v${_.parentVersion} best.pt`:G.customWeight?G.customWeight.name:i)}</code>
						${_&&G.finetuneParent&&v?`<span class="pill pill-hub">🔥 复用 v${_.parentVersion} 训练权重微调（零传输）</span>`:G.customWeight?`<span class="pill pill-hub" title="${T(G.customWeight.host?`${G.customWeight.host}:${G.customWeight.path}`:G.customWeight.path)}">📦 ${T(G.customWeight.host||`远程`)} 自定义权重</span><button type="button" class="ys-btn ghost xs" data-act="clear-custom-weight" title="恢复官方默认权重">✕</button>`:a?`<span class="pill pill-hub">📦 命中模型库 · ${E(a.size)}</span>`:`<span class="pill pill-cloud">☁️ 训练机自动拉取</span>`}
						<button type="button" class="ys-btn soft xs fp-pick-weight" data-act="browse-custom-weight" title="浏览远程目录直接选择任意 .pt / .yaml 权重文件">📂 选权重文件</button>
					</div>
				</section>

				<!-- ② 训练超参数 -->
				<section class="ys-card ys-step-card">
					<header class="ys-card-head">
						<span class="step-badge">2</span>
						<div>
							<h3>训练超参数</h3>
							<p class="card-sub">基础项点选即可；进阶项留空不传参，100% 走 Ultralytics 官方默认</p>
						</div>
						<button type="button" class="ys-btn ${b?`soft`:`ghost`} xs" data-act="toggle-adv">
							${le?`收起进阶 ▲`:b?`进阶调参 (已改 ${b} 项) ▼`:`进阶调参 (官方默认) ▼`}
						</button>
					</header>

					<div class="ys-step-body">
						<div class="param-rows">
							<div class="param-row">
								<span class="pr-label">训练轮数</span>
								<div class="pr-chips">
									${[30,50,100,150,200,300].map(e=>`<button type="button" class="opt-chip ${G.epochs===e?`active`:``}" data-set="epochs" data-val="${e}">${e}</button>`).join(``)}
									<input type="number" min="1" max="5000" class="ys-mini-num" data-bind-num="epochs" value="${G.epochs}" title="自定义 Epochs" />
								</div>
							</div>

							<div class="param-row">
								<span class="pr-label">输入尺寸</span>
								<div class="pr-chips">
									${[320,512,640,800,960,1024,1280].map(e=>`<button type="button" class="opt-chip ${G.imgsz===e?`active`:``}" data-set="imgsz" data-val="${e}">${e}</button>`).join(``)}
									<input type="number" step="32" min="64" max="4096" class="ys-mini-num" data-bind-num="imgsz" value="${G.imgsz}" title="自定义尺寸（32 的倍数）" />
								</div>
							</div>

							<div class="param-row">
								<span class="pr-label">批次大小</span>
								<div class="pr-chips">
									${[[-1,`Auto`],[4,`4`],[8,`8`],[16,`16`],[32,`32`],[64,`64`]].map(([e,t])=>`<button type="button" class="opt-chip ${G.batch===Number(e)?`active`:``}" data-set="batch" data-val="${e}">${t}</button>`).join(``)}
									<input type="number" min="-1" max="512" class="ys-mini-num" data-bind-num="batch" value="${G.batch}" title="-1 为自动探测显存" />
								</div>
							</div>

							<div class="param-row">
								<span class="pr-label">优化器</span>
								<div class="pr-chips">
									${[`auto`,`MuSGD`,`AdamW`,`SGD`].map(e=>`<button type="button" class="opt-chip ${G.optimizer===e?`active`:``}" data-set-str="optimizer" data-val="${e}">${e}</button>`).join(``)}
								</div>
							</div>
							${G.family===`yolo26`&&G.optimizer===`auto`?`<div class="inline-tip">💡 YOLO26 在 <code>auto</code> 下若总步数 ≤ 10,000 会切回 AdamW 忽略 lr0；想稳定用 MuSGD 可直接点 <b>MuSGD</b>。</div>`:``}

							${(()=>{let e=G.datasetHost&&G.datasetPath?ht(G.datasetHost,G.datasetPath):[],t=!!(G.customValRels&&G.customValRels.length>0),n=G.datasetScan?.layout===`split_dirs`,r=G.datasetScan?.totalImages??0,i=G.customValRels?.length??0,a=r>i?r-i:0,o=!t&&(!n||G.overrideSplit),s=o&&G.splitMode===`difficulty`,c=Math.round(G.trainRatio*100),l=Math.round((1-G.trainRatio)*100);return`
							<div class="param-row">
								<span class="pr-label">数据划分</span>
								<div class="pr-chips">
									${n?`<button type="button" class="opt-chip ${!t&&!G.overrideSplit?`active`:``}" data-override-split="0" title="直接使用源数据集已有的 images/train 与 images/val 目录">📁 沿用原 train/val</button>`:``}
									<button type="button" class="opt-chip ${o&&G.splitMode===`stratified`?`active`:``}" data-split-mode="stratified" title="默认模式：按类别分层随机划分">🎲 随机分层</button>
									<button type="button" class="opt-chip ${s?`active`:``}" data-split-mode="difficulty" title="智能按目标数、重叠遮挡度、小目标与边缘截断自动分为 简单/中等/困难 三档，三档均按设定比例均衡划分">🧠 难易三档分层</button>
									${[[.7,`70 / 30`],[.8,`80 / 20`],[.85,`85 / 15`],[.9,`90 / 10`]].map(([e,t])=>`<button type="button" class="opt-chip ${o&&Math.abs(G.trainRatio-Number(e))<.001?`active`:``}" data-set="trainRatio" data-val="${e}">${t}</button>`).join(``)}
									<button type="button" class="opt-chip ${t?`active`:``}" data-act="open-train-split" ${G.datasetHost&&G.datasetPath?``:`disabled`} title="查看每张图的难易三档评分并手动挑选验证集与训练集，或加载已保存划分">🎯 自定义划分${t?` (${i}验)`:``}</button>
								</div>
							</div>
							${s?`<div class="inline-tip">🧠 <b>难易三档智能分层</b>：根据每张图的目标数量、精确重叠/遮挡度、小目标占比与边缘截断自动自适应划分为 <b>🟢 简单 / 🟡 中等 / 🔴 困难</b> 三档（空背景图归简单），三档各自严格按 <b>${c}/${l}</b> 切分并兼顾类别均衡，避免验证集抽签偏差。点右侧「🎯 自定义划分」可查看每张图的难度分与三档明细。</div>`:``}
							${t?`<div class="sp-split-inline-bar">
											${e.length?`<select class="ys-input sm" data-act="pick-train-split" style="max-width:220px;">
															<option value="">${T(G.splitPresetName?`当前：${G.splitPresetName}`:`临时自选 (${i} 张验证集)`)}</option>
															${e.map(e=>`<option value="${T(e.id)}" ${e.id===G.splitPresetId?`selected`:``}>📌 ${T(e.name)} (${e.valCount} 张验证)</option>`).join(``)}
													   </select>`:``}
											<button type="button" class="ys-btn soft xs" data-act="open-train-split">✏️ 选图 / 调整划分</button>
											<button type="button" class="ys-btn ghost xs" data-act="clear-train-split">↩️ 切回自动划分</button>
											<span class="pr-hint">🎯 已锁定验证集 <b>${i}</b> 张${r?` · 训练集约 <b>${a}</b> 张`:``}${G.splitPresetName?`（${T(G.splitPresetName)}）`:``}</span>
										</div>`:e.length?`<div class="sp-split-inline-bar">
												<select class="ys-input sm" data-act="pick-train-split" style="max-width:240px;">
													<option value="">📌 快速套用已保存划分（${e.length} 份）…</option>
													${e.map(e=>`<option value="${T(e.id)}">📌 ${T(e.name)}（${e.valCount} 张验证${e.note?` · ${T(e.note)}`:``}）</option>`).join(``)}
												</select>
												<button type="button" class="ys-btn soft xs" data-act="open-train-split">✏️ 查看难度分布 / 自选</button>
											</div>`:n&&!s?`<div class="inline-tip">${G.overrideSplit?`🎲 已启用「合并重划」：将合并原 <code>images/train</code> 与 <code>images/val</code> 并按 <b>${c}/${l}</b> 分层随机重分。`:`📁 当前数据集已自带 <code>images/train</code> + <code>images/val</code>，训练将沿用原划分；点上方「🎲 随机分层」「🧠 难易三档分层」或「🎯 自定义划分」可覆盖。`}</div>`:``}`})()}

							<div class="param-row">
								<span class="pr-label">计算设备</span>
								<div class="pr-chips">
									${e?.probe?.gpus?.length?e.probe.gpus.map(e=>`<button type="button" class="opt-chip ${G.device===String(e.index)?`active`:``}" data-set-str="device" data-val="${e.index}">🎮 GPU ${e.index} (${T(e.name)})</button>`).join(``):`<button type="button" class="opt-chip ${G.device===``||G.device===`0`?`active`:``}" data-set-str="device" data-val="0">🎮 GPU 0</button>`}
									<button type="button" class="opt-chip ${G.device===`cpu`?`active`:``}" data-set-str="device" data-val="cpu">CPU</button>
								</div>
							</div>

							<div class="param-row">
								<span class="pr-label">Workers</span>
								<div class="pr-chips">
									${[0,2,4,8].map(e=>`<button type="button" class="opt-chip ${G.workers===e?`active`:``}" data-set="workers" data-val="${e}">${e}</button>`).join(``)}
									<span class="pr-hint">${e?.runtime===`windows`?`Windows 建议 0 或 2`:`Linux/WSL 建议 4 或 8`}</span>
								</div>
							</div>

							<div class="param-row">
								<span class="pr-label">训完导出</span>
								<div class="pr-chips">
									<button type="button" class="opt-chip ${G.exportFormat?``:`active`}" data-export="">不导出</button>
									<button type="button" class="opt-chip ${G.exportFormat===`onnx`&&!G.exportHalf?`active`:``}" data-export="onnx">ONNX FP32</button>
									<button type="button" class="opt-chip ${G.exportFormat===`onnx`&&G.exportHalf?`active`:``}" data-export="onnx-fp16">ONNX FP16</button>
								</div>
							</div>
						</div>

						${le?`<div class="adv-drawer">
										<div class="ds-classes-head">
											<span>以下全部为可选覆写项：<b>留空 = 不传参，完全使用当前 Ultralytics 官方默认</b></span>
											${b?`<button type="button" class="ys-btn ghost xs" data-act="reset-adv">↺ 恢复全部官方默认</button>`:``}
										</div>
										<div class="adv-grid">
											<label>初始学习率 lr0 <input type="number" step="0.001" class="ys-input sm" data-bind-opt-num="lr0" value="${G.lr0??``}" placeholder="默认 0.01" /></label>
											<label>早停 Patience <input type="number" min="0" class="ys-input sm" data-bind-opt-num="patience" value="${G.patience??``}" placeholder="默认 100" /></label>
											<label>随机种子 Seed <input type="number" class="ys-input sm" data-bind-opt-num="seed" value="${G.seed??``}" placeholder="默认 0" /></label>
											<label>Mosaic <input type="number" step="0.1" min="0" max="1" class="ys-input sm" data-bind-opt-num="mosaic" value="${G.mosaic??``}" placeholder="默认 1.0" /></label>
											<label>Close Mosaic <input type="number" min="0" class="ys-input sm" data-bind-opt-num="closeMosaic" value="${G.closeMosaic??``}" placeholder="默认 10" /></label>
											<label>Mixup <input type="number" step="0.05" min="0" max="1" class="ys-input sm" data-bind-opt-num="mixup" value="${G.mixup??``}" placeholder="默认 0.0" /></label>
											<label>旋转 Degrees <input type="number" step="5" min="0" max="180" class="ys-input sm" data-bind-opt-num="degrees" value="${G.degrees??``}" placeholder="默认 0.0" /></label>
											<label>水平翻转 FlipLR <input type="number" step="0.1" min="0" max="1" class="ys-input sm" data-bind-opt-num="fliplr" value="${G.fliplr??``}" placeholder="默认 0.5" /></label>
											<label>垂直翻转 FlipUD <input type="number" step="0.1" min="0" max="1" class="ys-input sm" data-bind-opt-num="flipud" value="${G.flipud??``}" placeholder="默认 0.0" /></label>
										</div>
										<div class="adv-toggles">
											<span class="ys-label-inline">AMP：</span>
											${[[``,`默认`],[`true`,`开`],[`false`,`关`]].map(([e,t])=>`<button type="button" class="opt-chip ${G.amp===e?`active`:``}" data-set-str="amp" data-val="${e}">${t}</button>`).join(``)}
											<span class="pr-sep">|</span>
											<span class="ys-label-inline">cos_lr：</span>
											${[[``,`默认`],[`true`,`开`],[`false`,`关`]].map(([e,t])=>`<button type="button" class="opt-chip ${G.cosLr===e?`active`:``}" data-set-str="cosLr" data-val="${e}">${t}</button>`).join(``)}
											${G.family===`yolo26`?`<span class="pr-sep">|</span>
													   <span class="ys-label-inline">end2end：</span>
													   ${[[``,`默认`],[`true`,`开`],[`false`,`关`]].map(([e,t])=>`<button type="button" class="opt-chip ${G.end2end===e?`active`:``}" data-set-str="end2end" data-val="${e}">${t}</button>`).join(``)}`:``}
											<span class="pr-sep">|</span>
											<span class="ys-label-inline">缓存：</span>
											${[[``,`默认(关)`],[`ram`,`RAM`],[`disk`,`Disk`]].map(([e,t])=>`<button type="button" class="opt-chip ${G.cache===e?`active`:``}" data-set-str="cache" data-val="${e}">${t}</button>`).join(``)}
										</div>
										<label class="ys-field">
											<span>额外 Ultralytics 透传参数（每行一个 key=value）</span>
											<textarea class="ys-input mono" rows="2" data-bind="extraParams" placeholder="留空不传，例如 weight_decay=0.0005">${T(G.extraParams)}</textarea>
										</label>
										<div class="inline-tip">📌 当前进阶覆写：<code>${T(x)}</code></div>
									</div>`:``}
					</div>
				</section>
			</div>

			<!-- 仿 macOS Dock 自动隐藏启动坞：平时完全收起只留底部极细隐形感应线，鼠标移到工作区下方平滑钻出（远离屏幕最底边，不触发系统 Dock） -->
			<div class="ys-dock-zone ${fe?`pinned`:``} ${I?`launching`:``}">
				<div class="ys-dock-sensor" aria-hidden="true">
					<span class="ys-dock-bar"></span>
				</div>
				<div class="ys-launch-dock">
					<div class="ld-left">
						<label class="ld-name-wrap">
							<span>任务名称</span>
							<input class="ys-input" data-bind="name" value="${T(G.name)}" placeholder="${T(s)}" />
						</label>
						<div class="ld-progress" hidden>
							<div class="ld-prog-text">准备中…</div>
							<div class="ld-prog-bar"><i></i></div>
						</div>
					</div>
					<div class="ld-right">
						${h.busy?`<div class="ld-queue-bar" title="同台设备默认按序排队接力，避免爆显存；也可以强制并行">
										<span class="ld-q-info">⏳ ${h.running} 训${h.queued?` · ${h.queued} 排`:``}</span>
										<div class="ld-q-seg" role="group" aria-label="执行方式">
											<button type="button" class="ld-q-opt ${G.queueMode===`parallel`?``:`active`}" data-queue-mode="queue">📋 排队接力</button>
											<button type="button" class="ld-q-opt ${G.queueMode===`parallel`?`active`:``}" data-queue-mode="parallel">⚡ 立即并行</button>
										</div>
									</div>`:``}
						<button type="button" class="ys-btn ghost xs dock-pin-btn ${fe?`active`:``}" data-act="toggle-dock-pin" title="${fe?`取消固定，鼠标离开后自动收起`:`固定展开启动栏`}">${fe?`📌 已固定`:`📍 固定`}</button>
						<button type="button" class="ys-btn launch-btn ${g?`is-queue`:``}" data-act="start-run" ${I?`disabled`:``}>
							${g?`📋 加入训练队列 (#${h.queued+1})${_?` · v${_.nextVersion}`:``}`:h.busy?`⚡ 立即并行启动${_?` v${_.nextVersion}`:``}`:_?`🚀 启动 v${_.nextVersion} 迭代训练`:`🚀 开始后台训练`}
						</button>
					</div>
				</div>
			</div>
		</div>`,gn(s)}function hn(e,t,n=!0){let r=mt(G.datasetHost,G.datasetPath)!==mt(e,t);dt++,G.datasetHost=e,G.datasetPath=t,r&&(G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``),R.lastDataset={host:e,path:t},R.datasetHost=e,x.set(R);let i=L.get(`${e}::${t}`);i?(G.datasetScan=i,G.classNames={...i.classNames},(i.detectedTask===`hbb`||i.detectedTask===`obb`||i.detectedTask===`seg`||i.detectedTask===`pose`)&&(G.task=i.detectedTask),i.poseKpts&&(G.poseKpts=i.poseKpts),Q()):(G.datasetScan=null,Q(),n&&e&&t&&_n())}function gn(e){q.querySelectorAll(`[data-preset]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.preset;G.preset=t,Object.assign(G,ie[t].patch),Q()})}),q.querySelector(`[data-act="pick-ds"]`)?.addEventListener(`change`,e=>{let t=e.target.value;if(!t||t===`__custom__`)return;let n=c.dataSources.find(e=>e.id===t);n&&hn(n.host,n.path,!0)}),q.querySelector(`[data-act="pick-profile"]`)?.addEventListener(`change`,e=>{let t=e.target.value;if(!t)return;G.profileId=t,R.lastProfileId=t,x.set(R);let n=fn();n&&Gt(n),n?.runtime===`colab`&&!B&&qt(!0),Q()}),q.querySelectorAll(`[data-compose-colab-gpu]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.composeColabGpu;G.colabGpu=t,Q()})}),q.querySelectorAll(`[data-bind]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.bind;t===`poseK`?G.poseKpts=[Math.max(1,Number(e.value)||17),G.poseKpts[1]]:G[t]=e.value.trim()})}),q.querySelectorAll(`[data-bind-num]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.bindNum,n=Number(e.value);Number.isFinite(n)&&(G[t]=n),G.preset=``,Q()})}),q.querySelectorAll(`[data-bind-opt-num]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.bindOptNum,n=e.value.trim();if(n===``)G[t]=null;else{let e=Number(n);Number.isFinite(e)&&(G[t]=e)}G.preset=``,Q()})}),q.querySelector(`[data-act="reset-adv"]`)?.addEventListener(`click`,()=>{Object.assign(G,w),Q()}),q.querySelectorAll(`.cls-edit`).forEach(e=>{e.addEventListener(`input`,()=>{let t=e.dataset.clsId;G.classNames[t]=e.value}),e.addEventListener(`change`,()=>{let t=e.dataset.clsId,n=e.value.trim()||`class_${t}`;G.classNames[t]=n,e.value=n})}),q.querySelectorAll(`[data-del-cls]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.delCls;if(Object.keys(G.classNames).length<=1)return X(`至少保留 1 个类别`,`err`);let n=G.datasetScan?.classCounts[t]??0,r=G.classNames[t]||`class_${t}`;n>0&&!confirm(`类别 ${t} (${r}) 在标注中有 ${n} 个框。\n删除后训练时会自动过滤这些框（不修改原始文件），确认删除？`)||(delete G.classNames[t],Q())})}),q.querySelector(`[data-act="prune-empty-cls"]`)?.addEventListener(`click`,()=>{let e=G.datasetScan?.classCounts??{},t=Object.entries(G.classNames).filter(([t])=>(e[t]??0)>0);if(!t.length)return X(`当前全部类别标注数均为 0，请至少保留 1 个类别`,`err`);let n=Object.keys(G.classNames).length-t.length;G.classNames=Object.fromEntries(t),X(`已移除 ${n} 个 0 样本类别，当前保留 ${t.length} 类 ✓`,`ok`),Q()}),q.querySelector(`[data-act="add-cls"]`)?.addEventListener(`click`,()=>{let e=new Set(Object.keys(G.classNames).map(e=>Number(e)).filter(Number.isFinite)),t=0;for(;e.has(t);)t++;let n=String(t);G.classNames[n]=`class_${t}`,Q();let r=q.querySelector(`.cls-edit[data-cls-id="${n}"]`);r&&(r.focus(),r.select())}),q.querySelector(`[data-act="reset-cls"]`)?.addEventListener(`click`,()=>{G.datasetScan&&(G.classNames={...G.datasetScan.classNames},X(`已还原为自动扫描识别到的全部类别`,`info`),Q())}),q.querySelectorAll(`[data-family]`).forEach(e=>{e.addEventListener(`click`,()=>{G.family=e.dataset.family,G.customWeight=null,Q()})}),q.querySelectorAll(`[data-task]`).forEach(e=>{e.addEventListener(`click`,()=>{G.task=e.dataset.task,G.customWeight=null,Q()})}),q.querySelectorAll(`[data-tier]`).forEach(e=>{e.addEventListener(`click`,()=>{G.tier=e.dataset.tier,G.customWeight=null,Q()})}),q.querySelectorAll(`[data-custom-weight]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.customWeight;G.customWeight?.path===t?G.customWeight=null:G.customWeight={source:`hub`,name:e.dataset.cwName,host:c.modelHub.host,path:t},Q()})}),q.querySelector(`[data-act="clear-custom-weight"]`)?.addEventListener(`click`,()=>{G.customWeight=null,Q()}),q.querySelector(`[data-act="browse-custom-weight"]`)?.addEventListener(`click`,()=>{let e=G.customWeight?.host||c.modelHub.host||fn()?.host||Pe();Gn({title:`🎯 选择远程预训练权重文件 (.pt / .yaml)`,host:e,initialPath:G.customWeight?.path?i(G.customWeight.path):c.modelHub.path||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!1,mode:`file`,fileFilter:/\.(pt|pth|yaml|yml|onnx)$/i,onSelect:(e,t)=>{let n=t.replace(/[\\/]+$/,``).split(/[\\/]/).pop()||`custom.pt`;G.customWeight={source:`hub`,name:n,host:e,path:t},G.finetuneParent=!1,X(`已选用权重文件「${n}」`,`ok`),Q()}})}),q.querySelectorAll(`[data-pose-dim]`).forEach(e=>{e.addEventListener(`click`,()=>{G.poseKpts=[G.poseKpts[0],Number(e.dataset.poseDim)],Q()})}),q.querySelectorAll(`[data-override-split]`).forEach(e=>{e.addEventListener(`click`,()=>{G.overrideSplit=e.dataset.overrideSplit===`1`,G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,Q()})}),q.querySelectorAll(`[data-split-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.splitMode===`difficulty`?`difficulty`:`stratified`;G.splitMode=t,G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,G.datasetScan?.layout===`split_dirs`&&(G.overrideSplit=!0),Q()})}),q.querySelectorAll(`[data-set]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.set;G[t]=Number(e.dataset.val),t===`trainRatio`&&(G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,G.datasetScan?.layout===`split_dirs`&&(G.overrideSplit=!0)),G.preset=``,Q()})}),q.querySelectorAll(`[data-act="open-train-split"]`).forEach(e=>{e.addEventListener(`click`,()=>{if(!G.datasetHost||!G.datasetPath)return X(`请先选择数据集`,`err`);qn({mode:`train_split`,host:G.datasetHost,path:G.datasetPath,task:G.task,classNames:G.classNames,poseKpts:G.poseKpts,trainRatio:G.trainRatio,initialValRels:G.customValRels??[],initialSplitId:G.splitPresetId,onApply:({valRels:e,splitId:t,splitName:n})=>{G.customValRels=e.length?e:null,G.splitPresetId=t,G.splitPresetName=n,Q(),X(e.length?`已应用自定义划分（验证集 ${e.length} 张${n?` · ${n}`:``}）✨`:`已切回默认随机划分`,`ok`)}})})}),q.querySelector(`[data-act="pick-train-split"]`)?.addEventListener(`change`,e=>{let t=e.target.value;if(!t)return;let n=(c.datasetSplits||[]).find(e=>e.id===t);n&&(G.customValRels=[...n.valRels],G.splitPresetId=n.id,G.splitPresetName=n.name,Q(),X(`已套用划分「${n.name}」（验证集 ${n.valRels.length} 张）`,`ok`))}),q.querySelector(`[data-act="clear-train-split"]`)?.addEventListener(`click`,()=>{G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,Q(),X(`已切回默认随机分层划分`,`info`)}),q.querySelectorAll(`[data-set-str]`).forEach(e=>{e.addEventListener(`click`,()=>{G[e.dataset.setStr]=e.dataset.val,Q()})}),q.querySelectorAll(`[data-export]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.export;G.exportFormat=t?`onnx`:``,G.exportHalf=t===`onnx-fp16`,Q()})}),q.querySelector(`[data-act="toggle-adv"]`)?.addEventListener(`click`,()=>{le=!le,Q()}),q.querySelector(`[data-act="toggle-classes"]`)?.addEventListener(`click`,()=>{de=!de,Q()}),q.querySelectorAll(`[data-act="go-res"]`).forEach(e=>{e.addEventListener(`click`,()=>Zt(e.dataset.tab||`datasets`))}),q.querySelectorAll(`[data-act="open-radar"]`).forEach(e=>{e.addEventListener(`click`,()=>Wn())}),q.querySelectorAll(`[data-quick-rec]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.projectRoot,n=t?.recommendations?.[Number(e.dataset.quickRec)];t&&n&&Un(t.host,n)})}),q.querySelector(`[data-act="quick-pick-ds"]`)?.addEventListener(`click`,()=>{let e=G.datasetHost||Pe();Gn({title:`📂 快速选择数据集文件夹`,host:e,initialPath:(G.datasetPath?i(G.datasetPath):``)||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:async(e,t)=>{let n=await Ie(e,t);X(`已选中并记住数据集「${n.name}」`,`ok`),hn(n.host,n.path,!0)}})}),q.querySelector(`[data-act="scan-ds"]`)?.addEventListener(`click`,()=>_n()),q.querySelector(`[data-act="open-preview"]`)?.addEventListener(`click`,async()=>{G.datasetScan&&!G.datasetScan.samples.length&&await _n(),Jn()}),q.querySelector(`[data-act="cancel-iter"]`)?.addEventListener(`click`,()=>{G.iterateFrom=null,G.versionNote=``,G.finetuneParent=!1,Q()}),q.querySelectorAll(`[data-finetune]`).forEach(e=>{e.addEventListener(`click`,()=>{G.finetuneParent=e.dataset.finetune===`1`,Q()})}),q.querySelectorAll(`[data-queue-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{G.queueMode=e.dataset.queueMode===`parallel`?`parallel`:`queue`,Q()})}),q.querySelector(`[data-act="toggle-dock-pin"]`)?.addEventListener(`click`,()=>{fe=!fe,Q()});let t=q.querySelector(`.ys-dock-zone`);if(t){let e=0,n=()=>{clearTimeout(e),t.classList.add(`open`)};t.querySelector(`.ys-dock-sensor`)?.addEventListener(`mouseenter`,n),t.querySelector(`.ys-launch-dock`)?.addEventListener(`mouseenter`,n),t.addEventListener(`mouseleave`,()=>{clearTimeout(e),e=window.setTimeout(()=>{!t.matches(`:hover`)&&!t.matches(`:focus-within`)&&!fe&&!I&&t.classList.remove(`open`)},280)})}q.querySelector(`[data-act="start-run"]`)?.addEventListener(`click`,()=>vn(e))}async function _n(e){if(!G.datasetHost||!G.datasetPath)return X(`请先选择数据集（点「📂 选文件夹」即可快速添加）`,`err`);let t=++dt,n=G.datasetHost,r=G.datasetPath;Z(`busy`,`正在高速体检数据集…`),X(`正在扫描图片与 .txt 标签…`,`info`);try{let i=await o.scanDataset(n,r);if(me.delete(mt(n,r)),me.delete(mt(n,i.path)),L.set(`${n}::${i.path}`,i),L.set(`${n}::${r}`,i),await Ie(n,i.path,void 0,i),t!==dt||G.datasetHost!==n||G.datasetPath!==r)return;G.datasetScan=i,G.datasetPath=i.path;let a=!!e?.preserveConfig;(!a||!Object.keys(G.classNames).length)&&(G.classNames={...i.classNames}),!a&&(i.detectedTask===`hbb`||i.detectedTask===`obb`||i.detectedTask===`seg`||i.detectedTask===`pose`)&&(G.task=i.detectedTask),i.poseKpts&&!e?.preservePoseKpts&&(G.poseKpts=i.poseKpts),Z(`happy`,`扫描完成！共 ${i.totalImages} 张图，识别为 ${i.detectedTask.toUpperCase()}`),X(`体检完成并已记住：${i.totalImages} 张图 · ${Object.keys(i.classNames).length} 个类别`,`ok`),Q()}catch(e){if(t!==dt)return;Z(`err`,`扫描失败啦`),X(e instanceof Error?e.message:String(e),`err`)}}async function vn(e){let t=fn();if(!t)return X(`请先在「计算节点」里添加至少一台训练机`,`err`);if(!G.datasetHost||!G.datasetPath)return X(`请先选择数据集主机与目录`,`err`);if(!G.datasetScan&&(await _n(),!G.datasetScan)||I)return;I=!0;let n=q.querySelector(`.ld-progress`),r=q.querySelector(`.ld-prog-text`),i=q.querySelector(`.ld-prog-bar i`),a=q.querySelector(`[data-act="start-run"]`),s=q.querySelector(`.ys-dock-zone`);a&&(a.disabled=!0),n&&(n.hidden=!1),s&&s.classList.add(`launching`,`open`),Z(`busy`,`准备同步并脱离启动训练…`);let l={epochs:G.epochs,imgsz:G.imgsz,batch:G.batch,workers:G.workers,...gt()};G.optimizer&&G.optimizer!==`auto`&&(l.optimizer=G.optimizer),G.device&&(l.device=G.device);let u=A(G.family,G.tier,G.task),f=dn(G.family,G.tier,G.task),p=G.iterateFrom,m=!!(p?.parentBestPt&&t.host===p.parentHost&&t.runtime===p.parentRuntime&&(t.wslDistro||``)===(p.parentWslDistro||``)),h=p&&G.finetuneParent&&m&&p.parentBestPt?{source:`remote_run`,name:`v${p.parentVersion}_best.pt`,path:p.parentBestPt}:G.customWeight?{source:G.customWeight.source,name:G.customWeight.name,host:G.customWeight.host,path:G.customWeight.path}:f?{source:`hub`,name:f.name,host:c.modelHub.host,path:f.path}:{source:`official`,name:u},g=G.task===`pose`&&G.flipIdxStr.trim()?G.flipIdxStr.split(/[,，\s]+/).map(e=>e.trim()).filter(Boolean).map(e=>Number(e)).filter(e=>Number.isInteger(e)):null,_=(G.name||p?.seriesName||e).trim(),v={name:_,seriesId:p?.seriesId,seriesName:p?.seriesName||_,parentRunId:p?.parentRunId??null,versionNote:G.versionNote.trim()||void 0,profileId:t.id,datasetHost:G.datasetHost,datasetPath:G.datasetPath,datasetLayout:G.datasetScan?.layout??`flat`,overrideSplit:G.overrideSplit,splitMode:G.splitMode,trainRatio:G.trainRatio,seed:G.seed??42,customValRels:G.customValRels&&G.customValRels.length?G.customValRels:null,splitPresetId:G.splitPresetId,splitPresetName:G.splitPresetName||null,family:G.family,task:G.task,modelLabel:h.name,weight:h,classNames:Object.fromEntries(Object.entries(G.classNames).map(([e,t])=>[e,t.trim()||`class_${e}`])),kptShape:G.task===`pose`?G.poseKpts:null,flipIdx:g,params:l,exportFormat:G.exportFormat,exportHalf:G.exportHalf,queueMode:G.queueMode,colabGpu:t.runtime===`colab`?G.colabGpu:void 0};try{let e=``,t=await o.startRun(v,t=>{if(t.stage===`started`&&t.message&&(e=t.message),r&&t.message&&(r.textContent=t.message),i){let e=t.bytesTotal&&t.bytesTotal>0?Math.min(95,Math.round((t.bytesDone??0)/t.bytesTotal*80)+10):t.stage===`checking`?12:t.stage===`syncing_weights`?30:t.stage===`syncing_dataset`?60:t.stage===`writing_job`?85:t.stage===`launching`?94:100;i.style.width=`${e}%`}});d=[t,...d.filter(e=>e.runId!==t.runId)],Jt();let n=t.status===`queued`;X(e||(n?`已加入训练队列（第 #${t.queuePosition??1} 位），前序任务完成后将自动接力训练 ✨`:`训练已在远程后台启动！现在关闭网页或 Mac 也不会中断 ✨`),`ok`),Z(`happy`,n?`已入队排在第 #${t.queuePosition??1} 位，训完自动接力 📋`:`已经脱离 Mac 在后台开训啦 🚀`),G.queueMode=`queue`,G.iterateFrom=null,G.versionNote=``,G.finetuneParent=!1,I=!1,Dn(t.runId)}catch(e){I=!1,a&&(a.disabled=!1),s&&s.classList.remove(`launching`);let t=e instanceof Error?e.message:String(e);r&&(r.textContent=`❌ 启动失败：${t}`),i&&(i.style.width=`0%`),Z(`err`,`启动遇到点小问题`),X(t,`err`)}}function yn(e){return e===`queued`?`queued`:F(e).active?`active`:`ended:${e}`}function bn(e){if(!e||!e.epochs.length)return`empty`;let t=e.epochs.length;return`${t}:${e.epochs[t-1]}:${e.series[`metrics/mAP50(B)`]?.[t-1]??e.series[`metrics/mAP50(M)`]?.[t-1]??``}:${e.series[`train/box_loss`]?.[t-1]??``}`}function xn(e){return e?`${e.weights.map(e=>`${e.name}:${e.size}:${e.mtime}`).join(`|`)}##${e.images.map(e=>`${e.name}:${e.size}:${e.mtime}`).join(`|`)}`:`none`}function Sn(e){if(!e)return[null,null];let t=null,n=null;for(let r=e.length-1;r>=0;r--){let i=e[r];if(typeof i==`number`&&Number.isFinite(i)){if(t===null)t=i;else{n=i;break}}}return[t,n]}function Cn(e,t){let n=e?.curves?.series;if(n){for(let e of t)if(n[e]){let t=Sn(n[e]);if(t[0]!==null)return t}}let r=e?.state?.metrics??{};for(let e of t){let t=r[e];if(typeof t==`number`&&Number.isFinite(t))return[t,null]}return[null,null]}function wn(e,t){for(let n of t)if(e[n]?.length)return e[n];return null}function Tn(e,t){let n=e?.curves;if(!n?.epochs?.length)return null;let r=n.series,i=wn(r,[`metrics/mAP50(B)`,`metrics/mAP50(M)`,`metrics/mAP50(P)`]),a=wn(r,[`metrics/mAP50-95(B)`,`metrics/mAP50-95(M)`,`metrics/mAP50-95(P)`]),o=wn(r,[`metrics/precision(B)`,`metrics/precision(M)`,`metrics/precision(P)`]),s=wn(r,[`metrics/recall(B)`,`metrics/recall(M)`,`metrics/recall(P)`]),c=n.epochs.length,l=-1,u=-1,d=null,f=null,p=null,m=null,h=(e,t)=>{let n=e?.[t];return typeof n==`number`&&Number.isFinite(n)?n:null};for(let e=0;e<c;e++){let t=h(i,e),n=h(a,e),r=h(o,e),c=h(s,e);if(t!=null&&(d==null||t>d)&&(d=t),n!=null&&(f==null||n>f)&&(f=n),r!=null&&(p==null||r>p)&&(p=r),c!=null&&(m==null||c>m)&&(m=c),t!=null||n!=null){let r=.1*(t??0)+.9*(n??0);r>=u&&(u=r,l=e)}}if(l<0)return null;let g=n.epochs[l],_=t>0?Math.min(g,t):g,v=h(o,l),y=h(s,l),b=v!=null&&y!=null&&v+y>0?2*v*y/(v+y):null;return{epoch:_,m50:h(i,l),m5095:h(a,l),prec:v,rec:y,f1:b,peakM50:d,peakM5095:f,peakPrec:p,peakRec:m}}function En(e,t){let[n,r]=Cn(t,[`metrics/mAP50(B)`,`metrics/mAP50(M)`,`metrics/mAP50(P)`]),[i,a]=Cn(t,[`metrics/mAP50-95(B)`,`metrics/mAP50-95(M)`,`metrics/mAP50-95(P)`]),[o]=Cn(t,[`metrics/precision(B)`,`metrics/precision(M)`,`metrics/precision(P)`]),[s]=Cn(t,[`metrics/recall(B)`,`metrics/recall(M)`,`metrics/recall(P)`]),[c]=Cn(t,[`train/box_loss`]),[l]=Cn(t,[`train/cls_loss`]),[u]=Cn(t,[`train/dfl_loss`]),[d]=Cn(t,[`lr/pg0`]),f=Tn(t,e.totalEpochs),p=e.totalEpochs>0?Math.min(Math.max(0,e.epoch),e.totalEpochs):Math.max(0,e.epoch),m=o!=null&&s!=null&&o+s>0?2*o*s/(o+s):null,h=e=>e==null?`—`:`${(e*100).toFixed(2)}%`,g=e=>e==null?`—`:`${(e*100).toFixed(1)}%`,_=(e,t)=>{if(e==null||t==null)return``;let n=(e-t)*100;return Math.abs(n)<.01?``:`<em class="hud-delta ${n>0?`up`:`dn`}">${n>0?`▲`:`▼`}${Math.abs(n).toFixed(2)}%</em>`},v=f?.m50??e.bestMap50??n,y=f?.peakM50??e.bestMap50??v,b=f?.m5095??e.bestMap5095??i,x=f?.peakM5095??e.bestMap5095??b,S=n??v,ee=i??b,C=f?`<em>E${f.epoch}</em>`:``,te=f&&(f.prec!=null||f.rec!=null)?`<div class="hud-best-pill gold" title="best.pt（第 E${f.epoch} 轮）详细精度 · 单项历史峰值 P ${g(f.peakPrec)} / R ${g(f.peakRec)}">
						<i>🏆</i><span>best.pt</span><b>P ${g(f.prec)} · R ${g(f.rec)}</b>${f.f1==null?``:`<em>F1 ${g(f.f1)}</em>`}
					</div>`:`<span class="hud-sub">${p>0?`第 ${p} 轮验证`:`等待首轮验证`}</span>`;return`
			<div class="hud-tile hl-pink">
				<div class="hud-head"><span>实时 mAP50</span>${_(n,r)}</div>
				<b class="hud-val">${h(S)}</b>
				<div class="hud-best-pill pink" title="best.pt 对应 mAP50：${h(v)} · 全程单指标最高：${h(y)}">
					<i>🏆</i><span>最高</span><b>${h(y)}</b>${C}
				</div>
			</div>
			<div class="hud-tile hl-cyan">
				<div class="hud-head"><span>实时 mAP50-95</span>${_(i,a)}</div>
				<b class="hud-val">${h(ee)}</b>
				<div class="hud-best-pill cyan" title="Ultralytics 按 0.1×mAP50 + 0.9×mAP50-95 综合选出 best.pt（E${f?.epoch??`—`}：${h(b)}）">
					<i>🏆</i><span>最高</span><b>${h(x)}</b>${C}
				</div>
			</div>
			<div class="hud-tile hl-gold">
				<div class="hud-head"><span>Precision / Recall</span>${m==null?``:`<em class="hud-f1">F1 ${(m*100).toFixed(1)}%</em>`}</div>
				<div class="hud-pair">
					<span>P <b>${g(o)}</b></span>
					<span>R <b>${g(s)}</b></span>
				</div>
				${te}
			</div>
			<div class="hud-tile">
				<div class="hud-head"><span>Train Loss</span>${d==null?``:`<em class="hud-lr">lr ${d.toExponential(1)}</em>`}</div>
				<div class="hud-loss-row">
					<span>Box <b>${c==null?`—`:c.toFixed(3)}</b></span>
					<span>Cls <b>${l==null?`—`:l.toFixed(3)}</b></span>
					<span>DFL <b>${u==null?`—`:u.toFixed(3)}</b></span>
				</div>
				<span class="hud-sub">${f?`🏆 best.pt @ <b>E${f.epoch}</b> · `:``}开始 ${D(e.startedAt??e.createdAt)}</span>
			</div>
		`}async function Dn(e){Vt();let t=z;We=new AbortController,y=e;let n=ye.get(e),r=d.find(t=>t.runId===e),i=n?.detail?.summary,a=!!(r&&i&&r.status!==i.status);b=n?.detail??null,ot=null,p=`run`,st=null,lt=``,ut=``,Xt(),cn(),Pn();let o=r??i,s=!o||F(o.status).active,c=!!(o?.runtime===`colab`&&(o.colabCleanupPending||o.colabSession&&!o.colabStoppedAt)),l=n?Date.now()-n.fetchedAt:1/0;if(!n||a||c||s&&l>3500){let e=!n||a||!n.detail.artifacts;await On(e,e?{needArtifacts:!0,needYaml:!0,needJob:!0}:void 0,t)}t===z&&y===e&&p===`run`&&Ht(t)}async function On(e,t,n=z){if(!y||n!==z||!e&&Ke!==0)return;let r=y,i=n,a=++Ge;Ke=a;let s=ye.get(r),c=(b?.summary.runId===r?b:s?.detail)??null,l=c?.summary.status??d.find(e=>e.runId===r)?.status,u=!!(c?.job&&Object.keys(c.job).length>0),f=e||!!t?.needJob||!u,m=s?.artifactsAt?Date.now()-s.artifactsAt:1/0,h=e||!!t?.needArtifacts||!c?.artifacts||j===`artifacts`&&m>15e3,g={csv:!0,artifacts:h,yaml:e||!!t?.needYaml||j===`config`&&!c?.dataYaml,job:f,csvSig:(e?``:c?.csvSig||``)||void 0,signal:We?.signal};try{let e=await o.getRun(r,g);if(!e?.summary?.runId||i!==z||y!==r)return;let t={...e,job:e.job&&Object.keys(e.job).length>0?e.job:c?.job??{},curves:e.curvesUnchanged||e.curves==null&&c?.curves?c?.curves??null:e.curves,csvSig:e.csvSig||c?.csvSig||``,artifacts:e.artifacts==null?c?.artifacts??null:e.artifacts,dataYaml:e.dataYaml!=null&&e.dataYaml!==``?e.dataYaml:c?.dataYaml??``},n=!!(l&&l!==t.summary.status),u=!F(t.summary.status).active;if(Ee(r,t,h?Date.now():s?.artifactsAt),n&&Oe(!0),b=t,d=d.map(e=>e.runId===t.summary.runId?t.summary:e),n&&o.listRuns(!1,``,!0).then(e=>{d=e,cn(),Jt()}).catch(()=>{}),cn(),p===`run`){let e=yn(t.summary.status);st===r&&ct===e&&q.querySelector(`.ys-monitor`)?kn(t):Pn()}if(Z(F(t.summary.status).active?`busy`:t.summary.status===`done`?`happy`:`idle`),n&&u&&!h){Ke===a&&(Ke=0),await On(!0,{needArtifacts:!0,needYaml:!0,needJob:!1},i);return}(n||u)&&Ht(i)}catch(t){if(t instanceof DOMException&&t.name===`AbortError`||i!==z)return;e&&X(t instanceof Error?t.message:String(t),`err`)}finally{Ke===a&&(Ke=0)}}function kn(e){let t=e.summary,n=F(t.status),r=t.totalEpochs>0?Math.min(Math.max(0,t.epoch),t.totalEpochs):Math.max(0,t.epoch),i=t.totalEpochs>0?Math.min(100,Math.round(r/t.totalEpochs*100)):0,a=q.querySelector(`.rm-prog-fill`),o=q.querySelector(`.rm-ep-txt`);a&&(a.style.width=`${i}%`),o&&(o.textContent=`Epoch ${r} / ${t.totalEpochs} (${i}%)${n.active?` · ETA ${ae(t.etaSec)}`:``}`);let s=q.querySelector(`.rm-metrics-hud`);s&&(s.innerHTML=En(t,e)),t.runtime===`colab`&&An();let c=q.querySelector(`[data-rtab="artifacts"]`);c&&e.artifacts&&(c.textContent=`🖼️ 产物 & 权重 (${e.artifacts.weights.length+e.artifacts.images.length})`);let l=q.querySelector(`.rm-body`);if(l){if(j===`curves`){let t=bn(e.curves);t!==lt&&(lt=t,Fn(l))}else if(j===`artifacts`){let n=xn(e.artifacts);n!==ut&&(ut=n,Ln(l,t.runId))}}}function An(){let e=q.querySelector(`.ys-telemetry`);if(!e)return;let t=b?.summary??d.find(e=>e.runId===y);if(t?.runtime===`colab`){let n=b?.colabGpu;if(!F(t.status).active){let n=t.colabArchived?`📦 已拉回 Mac 本地归档`:t.colabCleanupPending?`⏳ 正在归档并释放云端 VM…`:t.colabArchiveError?`⚠️ 归档失败（${T(t.colabArchiveError)}）`:`⚠️ 尚未归档到本地`,r=t.colabStoppedAt?`<span class="tc-sub">🛡️ 云端 VM 已确认释放，停止计费</span>`:t.colabSession?`<span class="tc-sub" style="color:#d97706;font-weight:600">⚠️ 云端 VM 释放未确认（请立即检查或重试，避免继续扣费）</span><button type="button" class="ys-btn warn xs" data-act="colab-retry-finalize">🔄 重试归档与释放 VM</button>`:`<span class="tc-sub">已结束</span>`;e.innerHTML=`<div class="tel-chip gpu"><span>⚡ Google Colab · ${T(t.colabGpuName||t.colabGpu||`GPU`)}</span><b>${n}</b>${t.driveBackupPath?`<span class="tc-sub">☁️ Drive 已备份 (${T(t.driveBackupPath)})</span>`:``}${r}</div>`,e.querySelector(`[data-act="colab-retry-finalize"]`)?.addEventListener(`click`,async e=>{let n=e.currentTarget;n.disabled=!0,n.textContent=`⏳ 正在重试…`;try{let e=await o.retryColabFinalize(t.runId);b=e,Ee(t.runId,e,Date.now()),Oe(!0),d=d.map(n=>n.runId===t.runId?e.summary:n),cn(),Pn(),X(e.summary.colabStoppedAt?`已确认释放 Colab VM`+(e.summary.colabArchived?`并完成本地归档 ✓`:`（云端归档失败，可检查 Drive 备份）`):`仍未确认 Colab VM 释放，请稍后再试或在 Colab 面板手动释放`,e.summary.colabStoppedAt?`ok`:`err`)}catch(e){n.disabled=!1,n.textContent=`🔄 重试归档与释放 VM`,X(e instanceof Error?e.message:String(e),`err`)}});return}e.innerHTML=n?`<div class="tel-chip gpu">
						<span class="tc-k">⚡ Colab · ${T(n.name||t.colabGpu||`GPU`)}</span>
						${n.util==null?``:`<b>${Math.round(n.util)}%</b>`}
						<span class="tc-sub">${n.memUsed!=null&&n.memTotal!=null?`${(n.memUsed/1024).toFixed(1)}/${(n.memTotal/1024).toFixed(1)} GB`:n.memTotal==null?``:`${(n.memTotal/1024).toFixed(0)} GB`}</span>
						${n.temp==null?``:`<span class="tc-temp ${n.temp>80?`hot`:``}">${Math.round(n.temp)}°C</span>`}
						${n.power==null?``:`<span class="tc-sub">${Math.round(n.power)}W</span>`}
					</div>
					<div class="tel-chip"><span>🛡️ 训完自动拉回 Mac 本地并立刻停机释放 VM</span></div>`:`<div class="tel-chip"><span>⚡ 正在同步 Colab (${T(t.colabGpu||`GPU`)}) 显卡遥测…</span></div>`;return}if(!ot){t&&!F(t.status).active&&(e.innerHTML=`<div class="tel-chip"><span>☁️ 已结束 · 未占用远端监控连接</span></div>`);return}let n=ot.gpus?.[0],r=ot.mem.total?Math.round(ot.mem.used/ot.mem.total*100):0;e.innerHTML=`
			${n?`<div class="tel-chip gpu">
							<span class="tc-k">🎮 ${T(n.name)}</span>
							<b>${n.util??0}%</b>
							<span class="tc-sub">${n.memUsed!=null&&n.memTotal!=null?`${(n.memUsed/1024).toFixed(1)}/${(n.memTotal/1024).toFixed(1)} GB`:``}</span>
							${n.temp==null?``:`<span class="tc-temp ${n.temp>80?`hot`:``}">${n.temp}°C</span>`}
							${n.power==null?``:`<span class="tc-sub">${Math.round(n.power)}W</span>`}
						</div>`:`<div class="tel-chip"><span>未检测到 NVIDIA GPU</span></div>`}
			<div class="tel-chip">
				<span class="tc-k">CPU</span>
				<b>${ot.cpu==null?`—`:`${Math.round(ot.cpu)}%`}</b>
				${ot.cpuTemp==null?``:`<span class="tc-sub">${Math.round(ot.cpuTemp)}°C</span>`}
			</div>
			<div class="tel-chip">
				<span class="tc-k">内存</span>
				<b>${r}%</b>
				<span class="tc-sub">${(ot.mem.used/1024**3).toFixed(1)}/${(ot.mem.total/1024**3).toFixed(0)}G</span>
			</div>
		`}function jn(e){let t=q.querySelector(`.ys-log-pre`),n=t?.querySelector(`.log-body`),r=t?.querySelector(`.log-tail`);if(!t||!n||!r)return;let i=t.scrollHeight-t.scrollTop-t.clientHeight<60;n.textContent=e.lines.length?`${e.lines.join(`
`)}\n`:``,r.textContent=e.tail||(e.lines.length?``:e.loadedOnce?`暂无日志输出`:`等待日志输出…`),i&&(t.scrollTop=t.scrollHeight)}function Mn(e,t){let n=q.querySelector(`.ys-log-pre`),r=n?.querySelector(`.log-body`),i=n?.querySelector(`.log-tail`);if(!n||!r||!i)return;let a=n.scrollHeight-n.scrollTop-n.clientHeight<60;t.reset||t.trimmed?r.textContent=e.lines.length?`${e.lines.join(`
`)}\n`:``:t.addedLines.length&&(r.appendChild(document.createTextNode(`${t.addedLines.join(`
`)}\n`)),r.childNodes.length>220&&(r.textContent=e.lines.length?`${e.lines.join(`
`)}\n`:``)),(t.reset||t.trimmed||t.addedLines.length||t.tailChanged||!e.lines.length)&&(i.textContent=e.tail||(e.lines.length?``:e.loadedOnce?`暂无日志输出`:`等待日志输出…`)),a&&(n.scrollTop=n.scrollHeight)}function Nn(){let e=q.querySelector(`.rm-body`),t=b?.summary??d.find(e=>e.runId===y);e&&t&&(j===`curves`?(lt=bn(b?.curves),Fn(e)):j===`log`?In(e):j===`artifacts`?(ut=xn(b?.artifacts),Ln(e,t.runId)):j===`eval`?zn(e,t):Bn(e))}function Pn(){let e=b?.summary??d.find(e=>e.runId===y);if(!e){q.innerHTML=`<div class="ys-card"><p>请选择左侧的一个训练任务。</p></div>`;return}st=e.runId,ct=yn(e.status);let t=F(e.status),n=e.status===`queued`,r=e.totalEpochs>0?Math.min(Math.max(0,e.epoch),e.totalEpochs):Math.max(0,e.epoch),i=e.totalEpochs>0?Math.min(100,Math.round(r/e.totalEpochs*100)):0,a=!!b?.artifacts?.weights?.some(e=>e.name===`last.pt`),s=e.family===`yolo26`?`pill-y26`:`pill-y11`,l=n&&e.queuePosition?`${t.label} #${e.queuePosition}`:t.label,u=$t(e),f=e.version??1,p=Math.max(f,...u.map(e=>e.version??1))+1,m=e.datasetStats;q.innerHTML=`
		<div class="ys-monitor">
			<section class="ys-card rm-hero">
				<div class="rm-top">
					<div>
						<div class="rm-title-row">
							<span class="ver-tag lg">v${f}</span>
							<h2>${T(e.name||e.seriesName)}</h2>
							<button type="button" class="rm-rename-btn" data-run-act="rename" title="重命名此训练任务">✏️</button>
							<span class="st-pill ${t.cls}"><i class="st-dot"></i>${l}${e.stopRequested?` · 正在收尾`:``}</span>
						</div>
						<div class="rm-tags">
							<span class="pill ${s}">${e.family.toUpperCase()}</span>
							<span class="pill pill-task-${e.task}">${e.task.toUpperCase()}</span>
							<span class="pill pill-model">📦 ${T(e.model)}</span>
							<span class="pill ${e.runtime===`colab`?`pill-colab`:`pill-node`}">${e.runtime===`colab`?`⚡ ${T(e.profileName||`Colab · ${e.colabGpu||`GPU`}`)}`:`🖥️ ${T(e.profileName||e.host)}`}</span>
							<span class="pill">📁 ${T(e.datasetHost)}:${T(e.datasetPath)}</span>
							${(()=>{let t=e.splitStats;if(!t)return``;let n=`${Math.round(t.ratio*100)}/${Math.round((1-t.ratio)*100)}`;if(t.mode===`difficulty`){let e=t.tiers,r=e?` · 🟢简单 ${e.easy?.[0]??0}/${e.easy?.[1]??0} · 🟡中等 ${e.medium?.[0]??0}/${e.medium?.[1]??0} · 🔴困难 ${e.hard?.[0]??0}/${e.hard?.[1]??0}`:``;return`<span class="pill" title="难易三档联合分层（seed=${t.seed??42}，比例 ${n}${r}）">🧠 难易三档 ${t.train}训/${t.val}验</span>`}return t.mode===`custom`?`<span class="pill" title="自定义锁定划分：${T(t.name||`自定义`)}（比例 ${n}）">🎯 ${T(t.name||`自定义`)} ${t.train}训/${t.val}验</span>`:`<span class="pill" title="按类别分层随机划分（seed=${t.seed??42}，比例 ${n}）">🎲 分层 ${t.train}训/${t.val}验</span>`})()}
							${e.runtime===`colab`&&e.colabArchived?`<span class="pill pill-hub" title="${T(e.runDir)}">📦 已归档 Mac 本地</span>`:m?`<span class="pill pill-hub" title="同一数据集共用远程缓存目录，仅同步变更文件，不会重复占盘">${m.mode===`direct`?`⚡ 同机零拷贝`:m.mode===`colab_upload`?`☁️ Colab 直传 ${m.totalFiles} 文件`:m.reusedCache?`♻️ 复用缓存 · 增量 ${m.copied} / 跳过 ${m.skipped}`:`📦 已缓存 ${m.totalFiles} 文件`}</span>`:``}
						</div>
						${e.versionNote?`<div class="rm-ver-note">📝 v${f} 备注：${T(e.versionNote)}</div>`:``}
					</div>
					<div class="rm-actions">
						<button type="button" class="ys-btn primary sm" data-run-act="iterate" title="继承当前全部配置并增量更新数据集，创建 v${p} 新版本（历史版本完整归档）">✨ 迭代 v${p}</button>
						${n?`${(e.queuePosition??1)>1?`<button type="button" class="ys-btn soft sm" data-run-act="prioritize">⬆️ 置顶优先</button>`:``}
								   <button type="button" class="ys-btn warn sm" data-run-act="cancel-queue">✕ 取消排队</button>
								   <button type="button" class="ys-btn ghost sm" data-run-act="delete">🗑️ 删除</button>`:t.active?`<button type="button" class="ys-btn soft sm" data-run-act="queue-another" title="保持当前训练不变，新建下一个任务排在它后面">➕ 排下一个</button>
									   <button type="button" class="ys-btn warn sm" data-run-act="stop" ${e.stopRequested?`disabled`:``}>⏹ 优雅停止</button>
									   <button type="button" class="ys-btn danger sm" data-run-act="kill">⚡ 强杀</button>`:`${a&&e.status!==`done`?`<button type="button" class="ys-btn soft sm" data-run-act="resume">▶️ 续训</button>`:``}
									   <button type="button" class="ys-btn soft sm" data-run-act="clone">📋 复用配置</button>
									   <button type="button" class="ys-btn ghost sm" data-run-act="delete">🗑️ 删除</button>`}
						<button type="button" class="ys-btn soft sm" data-run-act="refresh" title="强制从远程拉取最新状态与曲线">↻</button>
					</div>
				</div>

				${u.length>1?`<div class="rm-ver-bar">
								<span class="rm-vb-label">🗂️ 历史归档（${u.length} 版）</span>
								<div class="rm-vb-list">
									${u.map(t=>{let n=F(t.status),r=t.runId===e.runId?`active`:``,i=!n.active||t.status===`queued`,a=t.runtime===`colab`?`Colab·${t.colabGpu||`GPU`}`:t.host,o=`v${t.version??1} · ${t.name||t.seriesName} · ${a} · ${t.model}${t.versionNote?` · ${t.versionNote}`:``} · ${D(t.createdAt)}`;return`<span class="rm-vb-chip ${r}">
												<button type="button" class="rm-vb-pill ${r}" data-switch-ver="${T(t.runId)}" title="${T(o)}">
													<i class="vdot ${n.cls}"></i>
													<b>v${t.version??1}</b>
													<span>${t.bestMap50==null?n.label:`${(t.bestMap50*100).toFixed(1)}%`}</span>
												</button>${i?`<button type="button" class="rm-vb-del" data-del-ver="${T(t.runId)}" title="删除 v${t.version??1}">×</button>`:``}
											</span>`}).join(``)}
								</div>
							</div>`:``}

				${n?`<div class="rm-queue-banner">
								<span>🕒 <b>正在队列中等待（第 #${e.queuePosition??1} 位）</b> · 该节点当前任务结束后会在远程自动接力启动，关闭网页或 Mac 都不影响；整条队列跑完后自动退出，不留后台进程。</span>
							</div>`:`<div class="rm-progress-row">
								<div class="rm-prog-bar"><i class="rm-prog-fill" style="width:${i}%"></i></div>
								<span class="rm-ep-txt">Epoch ${r} / ${e.totalEpochs} (${i}%)${t.active?` · ETA ${ae(e.etaSec)}`:``}</span>
							</div>`}

				<!-- 实时关键指标 HUD（mAP50 / mAP50-95 / Precision & Recall / Loss / LR） -->
				<div class="rm-metrics-hud">${En(e,b)}</div>

				<div class="rm-telemetry-row">
					<div class="ys-telemetry"><div class="tel-chip">${t.active?`正在读取 ${T(e.host)} 显卡状态…`:`☁️ 已结束 · 未占用远端监控连接`}</div></div>
				</div>
				${e.error?`<div class="rm-err">⚠️ ${T(e.error)}</div>`:``}
			</section>

			<div class="rm-tabs-bar">
				<div class="rm-tabs">
					<button type="button" class="rm-tab ${j===`curves`?`active`:``}" data-rtab="curves">📈 训练曲线</button>
					<button type="button" class="rm-tab ${j===`log`?`active`:``}" data-rtab="log">📜 实时日志</button>
					<button type="button" class="rm-tab ${j===`artifacts`?`active`:``}" data-rtab="artifacts">🖼️ 产物 & 权重 ${b?.artifacts?`(${b.artifacts.weights.length+b.artifacts.images.length})`:``}</button>
					<button type="button" class="rm-tab ${j===`eval`?`active`:``}" data-rtab="eval">🧪 性能评测</button>
					<button type="button" class="rm-tab ${j===`config`?`active`:``}" data-rtab="config">⚙️ 配置详情</button>
				</div>
				<span class="rm-detach-note">💾 已启用本机缓存 · 切页零重拉（点 ↻ 可手动强刷）</span>
			</div>

			<div class="rm-body"></div>
		</div>`,An(),q.querySelectorAll(`[data-rtab]`).forEach(t=>{t.addEventListener(`click`,()=>{if(j=t.dataset.rtab,q.querySelectorAll(`[data-rtab]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.rtab===j)}),Nn(),Ht(z),j===`artifacts`&&y){let t=ye.get(y),n=!t?.artifactsAt||F(e.status).active&&Date.now()-t.artifactsAt>15e3;(!b?.artifacts||n)&&On(!1,{needArtifacts:!0})}else j===`config`&&y&&!b?.dataYaml&&On(!1,{needYaml:!0,needJob:!0})})}),q.querySelectorAll(`[data-switch-ver]`).forEach(t=>{t.addEventListener(`click`,()=>{t.dataset.switchVer&&t.dataset.switchVer!==e.runId&&Dn(t.dataset.switchVer)})}),q.querySelectorAll(`[data-del-ver]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation();let n=d.find(t=>t.runId===e.dataset.delVer);n&&rn(n)})}),q.querySelector(`[data-run-act="rename"]`)?.addEventListener(`click`,()=>{let t=q.querySelector(`.rm-title-row`),n=t?.querySelector(`h2`),r=t?.querySelector(`[data-run-act="rename"]`);if(!t||!n)return;let i=e.name||e.seriesName||e.runId,a=document.createElement(`form`);a.className=`rm-rename-form`,a.innerHTML=`<input class="ys-input rm-rename-input" value="${T(i)}" maxlength="80" /><button type="submit" class="ys-btn primary xs">✓</button><button type="button" class="ys-btn ghost xs">✕</button>`;let o=a.querySelector(`input`),s=a.querySelector(`button[type="button"]`),c=()=>{a.replaceWith(n),r&&(r.hidden=!1)};a.addEventListener(`submit`,async t=>{t.preventDefault();let r=o.value.trim();if(!r||r===i)return c();n.textContent=r,c(),await Yt(e.runId,r)}),s.addEventListener(`click`,c),o.addEventListener(`keydown`,e=>{e.key===`Escape`&&c()}),n.replaceWith(a),r&&(r.hidden=!0),o.focus(),o.select()});let h=new Set([`epochs`,`imgsz`,`batch`,`workers`,`optimizer`,`device`,`lr0`,`patience`,`seed`,`mosaic`,`close_mosaic`,`mixup`,`degrees`,`fliplr`,`flipud`,`amp`,`cos_lr`,`end2end`,`cache`]),g=t=>{dt++;let n=t.params??{};G.preset=``,G.customWeight=null,G.classNames={},G.poseKpts=[17,3],G.flipIdxStr=``,G.epochs=100,G.imgsz=640,G.batch=-1,G.workers=4,G.optimizer=`auto`,G.device=``,G.trainRatio=.8,G.overrideSplit=!1,G.splitMode=`stratified`,G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``,G.exportFormat=``,G.exportHalf=!1,G.extraParams=``,Object.assign(G,w),G.datasetHost=e.datasetHost,G.datasetPath=e.datasetPath,G.datasetScan=null,G.profileId=e.profileId||G.profileId,(e.colabGpu===`T4`||e.colabGpu===`L4`||e.colabGpu===`A100`)&&(G.colabGpu=e.colabGpu),G.family=e.family,G.task=e.task;let r=t.weight&&typeof t.weight==`object`?t.weight:null,i=String(r?.source||t.weightSource||``),a=e.model.match(/^yolo(?:11|26)([nsmlx])(?:-(?:obb|seg|pose))?\.pt$/i);if(a&&i!==`remote_run`&&i!==`local`)G.tier=a[1].toLowerCase(),G.customWeight=null;else if(r&&(r.path||r.name)){let n=r.source===`local`?`local`:`hub`;G.customWeight={source:n,name:String(r.name||e.model||`custom.pt`),host:r.host?String(r.host):n===`local`?e.host:c.modelHub.host||e.host,path:String(r.path||t.modelPath||``)}}else if(typeof t.modelPath==`string`&&t.modelPath&&t.modelPath!==e.model){let n=i===`local`||i===`remote_run`?`local`:`hub`;G.customWeight={source:n,name:e.model||t.modelPath.split(/[\\/]/).pop()||`custom.pt`,host:n===`local`?e.host:c.modelHub.host||e.host,path:t.modelPath}}t.classNames&&typeof t.classNames==`object`&&(G.classNames={...t.classNames});let o=!1;if(Array.isArray(t.kptShape)&&t.kptShape.length===2){let e=Number(t.kptShape[0]),n=Number(t.kptShape[1]);Number.isFinite(e)&&e>0&&(n===2||n===3)&&(G.poseKpts=[e,n],o=!0)}G.flipIdxStr=Array.isArray(t.flipIdx)&&t.flipIdx.length?t.flipIdx.map(e=>String(e)).join(`,`):``,typeof n.epochs==`number`&&(G.epochs=n.epochs),typeof n.imgsz==`number`&&(G.imgsz=n.imgsz),typeof n.batch==`number`&&(G.batch=n.batch),typeof n.workers==`number`&&(G.workers=n.workers),typeof n.optimizer==`string`&&(G.optimizer=n.optimizer),typeof n.device==`string`&&(G.device=n.device),typeof t.trainRatio==`number`&&(G.trainRatio=t.trainRatio),G.overrideSplit=!!t.overrideSplit,G.splitMode=t.splitMode===`difficulty`?`difficulty`:`stratified`,Array.isArray(t.customValRels)&&t.customValRels.length&&(G.customValRels=t.customValRels.map(e=>String(e)).filter(Boolean),G.splitPresetId=typeof t.splitPresetId==`string`?t.splitPresetId:null,G.splitPresetName=typeof t.splitPresetName==`string`?t.splitPresetName:``),G.exportFormat=t.exportFormat===`onnx`?`onnx`:``,G.exportHalf=!!t.exportHalf,typeof n.lr0==`number`&&(G.lr0=n.lr0),typeof n.patience==`number`&&(G.patience=n.patience),typeof n.seed==`number`?G.seed=n.seed:typeof t.seed==`number`&&t.seed!==42&&(G.seed=t.seed),typeof n.mosaic==`number`&&(G.mosaic=n.mosaic),typeof n.close_mosaic==`number`&&(G.closeMosaic=n.close_mosaic),typeof n.mixup==`number`&&(G.mixup=n.mixup),typeof n.degrees==`number`&&(G.degrees=n.degrees),typeof n.fliplr==`number`&&(G.fliplr=n.fliplr),typeof n.flipud==`number`&&(G.flipud=n.flipud),typeof n.amp==`boolean`&&(G.amp=n.amp?`true`:`false`),typeof n.cos_lr==`boolean`&&(G.cosLr=n.cos_lr?`true`:`false`),typeof n.end2end==`boolean`&&(G.end2end=n.end2end?`true`:`false`),(n.cache===`ram`||n.cache===`disk`)&&(G.cache=n.cache);let s=[];for(let[e,t]of Object.entries(n))h.has(e)||t==null||s.push(`${e}=${String(t)}`);return s.length&&(G.extraParams=s.join(`
`)),{hadKptShape:o}};q.querySelector(`[data-run-act="iterate"]`)?.addEventListener(`click`,()=>{let t=b?.job??{},n=e.runtime===`windows`?`\\`:`/`,r=b?.artifacts?.weights?.some(e=>e.name===`best.pt`)?`${e.runDir.replace(/[\\/]+$/,``)}${n}output${n}weights${n}best.pt`:null,{hadKptShape:i}=g(t),a=e.seriesName||e.name;G.name=a,G.versionNote=``,G.finetuneParent=!1,G.queueMode=`queue`,G.iterateFrom={seriesId:Qt(e),seriesName:a,nextVersion:p,parentRunId:e.runId,parentVersion:f,parentHost:e.host,parentRuntime:e.runtime,parentWslDistro:e.wslDistro||``,parentBestPt:r,parentModel:e.model},ln(`compose`),X(`已进入「${a}」v${p} 迭代模式！正在重新扫描数据集以检测新增/修改文件…`,`ok`),_n({preserveConfig:!0,preservePoseKpts:i})}),q.querySelector(`[data-run-act="refresh"]`)?.addEventListener(`click`,()=>{lt=``,ut=``,On(!0)}),q.querySelector(`[data-run-act="queue-another"]`)?.addEventListener(`click`,()=>{e.profileId&&(G.profileId=e.profileId),G.queueMode=`queue`,G.name=``,ln(`compose`),X(`已切回新建页面，配置好点「加入训练队列」即可接力开跑 ✨`,`info`)}),q.querySelector(`[data-run-act="prioritize"]`)?.addEventListener(`click`,async()=>{try{await o.prioritizeRun(e.runId),d=await o.listRuns(!1),X(`已置顶为下一顺位优先训练 ⬆️`,`ok`),await On(!0)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-run-act="cancel-queue"]`)?.addEventListener(`click`,async()=>{try{await o.stopRun(e.runId,!1),d=await o.listRuns(!1),X(`已取消排队，不会影响当前正在运行的训练`,`info`),await On(!0)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-run-act="stop"]`)?.addEventListener(`click`,async()=>{await o.stopRun(e.runId,!1),X(`已发送优雅停止信号（STOP），当前轮结束并保存权重后退出`,`ok`),On(!0)}),q.querySelector(`[data-run-act="kill"]`)?.addEventListener(`click`,async()=>{confirm(`确认强制终止该训练进程？当前 epoch 未保存进度将丢失。`)&&(await o.stopRun(e.runId,!0),X(`已强制终止训练进程`,`info`),On(!0))}),q.querySelector(`[data-run-act="resume"]`)?.addEventListener(`click`,async()=>{try{X(`正在从 last.pt 恢复后台训练…`,`info`);let t=await o.resumeRun(e.runId);b=t,Ee(e.runId,t,Date.now()),Oe(!0),d=d.map(n=>n.runId===e.runId?t.summary:n),X(`已重新拉起断点续训！`,`ok`),Dn(e.runId)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-run-act="clone"]`)?.addEventListener(`click`,()=>{let e=b?.job??{},{hadKptShape:t}=g(e);G.iterateFrom=null,G.name=``,ln(`compose`),X(`已载入该任务全部配置，可直接微调后重训`,`ok`),_n({preserveConfig:!0,preservePoseKpts:t})}),q.querySelector(`[data-run-act="delete"]`)?.addEventListener(`click`,()=>{rn(e)}),Nn()}function Fn(e){e.innerHTML=`<div class="charts-grid"><div class="ys-card chart-box" id="ch-loss"></div><div class="ys-card chart-box" id="ch-metric"></div></div>`;let t=b?.curves??null;v(e.querySelector(`#ch-loss`),`训练损失 Loss`,t,t?h(t):[],`loss`),v(e.querySelector(`#ch-metric`),`验证指标 mAP / P / R`,t,t?g(t):[],`percent`)}function In(e){e.innerHTML=`
		<div class="ys-card log-card">
			<div class="log-head">
				<span>train.log · 按需增量流（仅本页订阅）</span>
				<button type="button" class="ys-btn ghost xs" data-act="copy-log">📋 复制日志</button>
			</div>
			<pre class="ys-log-pre"><span class="log-body"></span><span class="log-tail"></span></pre>
		</div>`,y&&jn(ke(y)),e.querySelector(`[data-act="copy-log"]`)?.addEventListener(`click`,()=>{let e=y?ue(xe.get(y)):``;navigator.clipboard?.writeText(e),X(`日志已复制`,`ok`)})}function Ln(e,t){let n=b?.artifacts,r=b?.summary,i=r?F(r.status).active:!1;if(!n||!n.weights.length&&!n.images.length)e.innerHTML=`<div class="ys-card"><div class="ds-placeholder">训练尚未生成权重或可视化图片，请稍候刷新～</div></div>`;else{e.innerHTML=`
		<div class="arts-wrap">
			${n.weights.length?`<section class="ys-card">
							<div class="sub-h-row">
								<h3 class="sub-h">⚖️ 模型权重与导出文件</h3>
								${i?`<span class="arts-weight-tip">💡 训练中保存的 .pt 含优化器与 EMA 状态以便断点续训（体积约 4×），全部训完后会自动 strip 瘦身</span>`:``}
							</div>
							<div class="weights-dl-grid">
								${n.weights.map(e=>`<div class="wdl-item">
											<div>
												<b>${T(e.name)}</b>
												<span>${E(e.size)} · ${D(e.mtime)}</span>
											</div>
											<button type="button" class="ys-btn primary xs" data-dl="${T(e.rel)}">⬇️ 下载</button>
										</div>`).join(``)}
							</div>
						</section>`:``}
			${n.images.length?`<section class="ys-card">
							<h3 class="sub-h">🖼️ 验证预测与评估图表（点击放大 · 本机已缓存零闪屏）</h3>
							<div class="img-gallery">
								${n.images.map(e=>{let n=`${t}::${e.rel}::${e.size}::${e.mtime}`,r=be.get(n);return`<button type="button" class="gal-item" data-art-img="${T(e.rel)}" data-art-name="${T(e.name)}" data-art-key="${T(n)}">
											<div class="gal-thumb" data-thumb="${T(e.rel)}">${r?`<img src="${r.url}" alt="${T(e.name)}" />`:`<span>加载中…</span>`}</div>
											<div class="gal-cap">${T(e.name)}</div>
										</button>`}).join(``)}
							</div>
						</section>`:``}
		</div>`,e.querySelectorAll(`[data-dl]`).forEach(e=>{e.addEventListener(`click`,()=>o.downloadArtifact(t,e.dataset.dl))});for(let r of n.images){let n=`${t}::${r.rel}::${r.size}::${r.mtime}`,i=e.querySelector(`[data-thumb="${CSS.escape(r.rel)}"]`);if(!i)continue;let a=be.get(n);if(a){i.closest(`.gal-item`)?.addEventListener(`click`,()=>Yn(a.url,r.name));continue}let s=`${r.size}_${r.mtime}`;o.artifactImageUrl(t,r.rel,s).then(e=>{Ae(n,e),i.isConnected&&(i.innerHTML=`<img src="${e.url}" alt="${T(r.name)}" />`,i.closest(`.gal-item`)?.addEventListener(`click`,()=>Yn(e.url,r.name)))}).catch(()=>{i.isConnected&&(i.innerHTML=`<span>加载失败（点 ↻ 重试）</span>`)})}}}function Rn(e){let t=Qt(e),n=$t(e),r=c.profiles.filter(e=>e.runtime!==`colab`),i=ht(e.datasetHost,e.datasetPath);if(H.seriesId!==t){H.seriesId=t,H.valRefRunId=e.runId,H.valSplitId=i[0]?.id??``,H.customValRels=[],H.customValLabel=``,H.targetRunIds=new Set([e.runId]);let n=r.find(t=>t.id===e.profileId)??r.find(t=>t.host===e.host)??r[0];H.evalProfileId=n?.id??``}else{let t=new Set(n.map(e=>e.runId));for(let e of Array.from(H.targetRunIds))t.has(e)||H.targetRunIds.delete(e);H.targetRunIds.size||H.targetRunIds.add(e.runId),t.has(H.valRefRunId)||(H.valRefRunId=e.runId),H.valSplitId&&!i.some(e=>e.id===H.valSplitId)?H.valSplitId=i[0]?.id??``:!H.valSplitId&&i.length&&(H.valSplitId=i[0].id),r.some(e=>e.id===H.evalProfileId)||(H.evalProfileId=r[0]?.id??``)}}function zn(e,t){let n=Qt(t);Rn(t);let r=$t(t),i=c.profiles.filter(e=>e.runtime!==`colab`);nt.get(n)===void 0&&(nt.set(n,[]),o.listEvalHistory(n,t.runId).then(e=>{if(nt.set(n,e),p===`run`&&j===`eval`){let e=q.querySelector(`.rm-body`),t=b?.summary??d.find(e=>e.runId===y);e&&t&&zn(e,t)}}).catch(()=>{}));let a=nt.get(n)??[],s=[],l=new Map;for(let e of a){let t=`${e.valFingerprint}::${e.valCount}`,n=l.get(t);n||(n={fp:e.valFingerprint,label:e.valLabel||`统一验证集`,count:e.valCount,items:[]},l.set(t,n),s.push(n)),n.items.push(e)}let u=e=>typeof e==`number`&&Number.isFinite(e)?`${(e*100).toFixed(2)}%`:`—`,f=e=>typeof e==`number`&&Number.isFinite(e)?`${(e*100).toFixed(1)}%`:`—`,m=e=>e===`one2one`?`<span class="ev-head-pill o2o" title="YOLO26 端到端免 NMS 检测头">⚡ one2one 免NMS</span>`:e===`one2many`?`<span class="ev-head-pill o2m" title="YOLO26 传统 NMS 检测头">📦 one2many NMS</span>`:`<span class="ev-head-pill def">标准检测头</span>`,h=(()=>{let e=a.filter(e=>{let t=e.difficultyTier||(e.valMode.startsWith(`difficulty_`)?e.valMode.slice(11):null);return t===`easy`||t===`medium`||t===`hard`});if(!e.length)return``;let t=new Map;for(let n of e){let e=n.difficultyTier||n.valMode.slice(11),r=n.tierSuiteId?`suite::${n.tierSuiteId}`:`scope::${mt(n.datasetHost,n.datasetPath)}::${n.tierScope||`val`}::${n.imgsz}::${n.conf}`,i=t.get(r);i||(i={groupKey:r,scopeLabel:`${n.tierScope===`all`?`各档全量`:`各档验证切片`} · ${n.imgsz}px · conf=${n.conf}`,counts:{},rows:new Map},t.set(r,i)),i.counts[e]||(i.counts[e]=n.valCount);for(let t of n.heads||[]){let r=`${n.runId}::${n.weightName}::${t.headMode}`,a=i.rows.get(r);a||(a={key:r,version:n.version,runName:n.runName,model:n.model,weightName:n.weightName,headMode:t.headMode,latestAt:n.createdAt},i.rows.set(r,a)),a[e]||(a[e]={h:t,count:n.valCount}),n.createdAt>a.latestAt&&(a.latestAt=n.createdAt)}}let n=[];for(let e of t.values()){if([`easy`,`medium`,`hard`].filter(t=>e.counts[t]!=null).length<2)continue;let t=Array.from(e.rows.values()).sort((e,t)=>(t.hard?.h.mAP5095??-1)-(e.hard?.h.mAP5095??-1)),r=Math.max(-1,...t.map(e=>e.hard?.h.mAP5095??-1)),i=(e,t=!1)=>{if(!e)return`<td class="ev-num">—</td>`;let n=t&&e.h.mAP5095!=null&&r>0&&Math.abs(e.h.mAP5095-r)<1e-5;return`<td class="ev-num ev-tier-cell ${n?`best`:``}">
						<b>${n?`🏆 `:``}${u(e.h.mAP50)}</b>
						<small>50-95: ${u(e.h.mAP5095)} · F1 ${f(e.h.f1)}</small>
					</td>`},a=t.map(e=>{let t=e.easy?.h.mAP50!=null&&e.hard?.h.mAP50!=null?(e.hard.h.mAP50-e.easy.h.mAP50)*100:null,n=e.easy?.h.mAP5095!=null&&e.hard?.h.mAP5095!=null?(e.hard.h.mAP5095-e.easy.h.mAP5095)*100:null,r=t==null?null:Math.abs(t),a=r==null?``:r<3?`good`:r<8?`mid`:`steep`;return`<tr>
							<td><b>v${e.version}</b> ${T(e.runName)} <span class="pill pill-model-mini">${T(e.model)}</span> <small class="ev-spd-sub">${T(e.weightName)}</small></td>
							<td>${m(e.headMode)}</td>
							${i(e.easy)}
							${i(e.medium)}
							${i(e.hard,!0)}
							<td class="ev-num">
								${t==null?`—`:`<span class="ev-drop-pill ${a}">${t>=0?`+`:``}${t.toFixed(2)}%</span>
										   ${n==null?``:`<span class="ev-spd-sub">50-95: ${n>=0?`+`:``}${n.toFixed(2)}%</span>`}`}
							</td>
						</tr>`}).join(``);n.push(`<section class="ys-card ev-group-card ev-tier-matrix-card">
					<div class="ev-fp-head">
						<div class="ev-fp-badges">
							<span class="ev-fp-pill">📊 难易三档能力对比矩阵</span>
							<span class="mini-tag">${T(e.scopeLabel)}</span>
							${e.counts.easy==null?``:`<span class="sp-cls-pill tier-easy">🟢 简单 ${e.counts.easy}张</span>`}
							${e.counts.medium==null?``:`<span class="sp-cls-pill tier-medium">🟡 中等 ${e.counts.medium}张</span>`}
							${e.counts.hard==null?``:`<span class="sp-cls-pill tier-hard">🔴 困难 ${e.counts.hard}张</span>`}
						</div>
					</div>
					<div class="ev-table-scroll">
						<table class="ev-table">
							<thead>
								<tr>
									<th>版本 / 模型</th>
									<th>检测头</th>
									<th>🟢 简单档 mAP50 / 50-95</th>
									<th>🟡 中等档 mAP50 / 50-95</th>
									<th>🔴 困难档 mAP50 / 50-95</th>
									<th>易→难衰减</th>
								</tr>
							</thead>
							<tbody>${a}</tbody>
						</table>
					</div>
				</section>`)}return n.slice(0,3).join(``)})(),g=s.length?s.map(e=>{let t=e.items.flatMap(e=>e.heads||[]),n=Math.max(-1,...t.map(e=>e.mAP50??-1)),r=Math.max(-1,...t.map(e=>e.mAP5095??-1)),i=Math.max(-1,...t.map(e=>e.speed?.fps??-1)),a=e.items.map(e=>{let t=e.heads||[],a=t.find(e=>e.headMode===`one2one`),o=t.find(e=>e.headMode===`one2many`),s=at.has(e.evalId),c=t.map((t,a)=>{let o=t.mAP50!=null&&n>0&&Math.abs(t.mAP50-n)<1e-5,c=t.mAP5095!=null&&r>0&&Math.abs(t.mAP5095-r)<1e-5,l=t.speed?.fps!=null&&i>0&&Math.abs(t.speed.fps-i)<.05;return`<tr>
											<td>
												${a===0?`<b>v${e.version}</b> ${T(e.runName)} <span class="pill pill-model-mini">${T(e.model)}</span> <small class="ev-spd-sub">${T(e.weightName)} · ${D(e.createdAt)}</small>`:`<span class="ev-spd-sub">↳ 同模型对照头</span>`}
											</td>
											<td>${m(t.headMode)}</td>
											<td class="ev-num ${o?`best`:``}">${o?`👑 `:``}${u(t.mAP50)}</td>
											<td class="ev-num ${c?`best`:``}">${c?`🏆 `:``}${u(t.mAP5095)}</td>
											<td class="ev-num">${f(t.precision)}</td>
											<td class="ev-num">${f(t.recall)}</td>
											<td class="ev-num">${f(t.f1)}</td>
											<td class="ev-num">
												${t.speed.totalMs.toFixed(1)} ms
												<span class="ev-spd-sub">推 ${t.speed.inferenceMs.toFixed(1)} + 后 ${t.speed.postprocessMs.toFixed(2)}</span>
											</td>
											<td class="ev-num ${l?`fast`:``}">${t.speed.fps==null?`—`:`${t.speed.fps.toFixed(1)}`}</td>
											<td>
												<span class="ev-num">${e.imgsz}px${e.half?` FP16`:``}</span>
												<span class="ev-spd-sub">${T(e.gpuName||e.evalHost)} · conf=${e.conf}</span>
											</td>
											<td>
												${a===0?`<div class="ys-chip-row">
																${t.perClass?.length?`<button type="button" class="ys-btn ghost xs" data-ev-expand="${T(e.evalId)}">${s?`收起`:`逐类`}</button>`:``}
																<button type="button" class="ys-btn ghost xs" data-ev-del="${T(e.evalId)}" title="删除这条评测记录">×</button>
															</div>`:``}
											</td>
										</tr>`}).join(``),l=``;if(a&&o){let t=a.mAP50!=null&&o.mAP50!=null?(a.mAP50-o.mAP50)*100:null,n=a.mAP5095!=null&&o.mAP5095!=null?(a.mAP5095-o.mAP5095)*100:null,r=a.speed.postprocessMs>0?o.speed.postprocessMs/a.speed.postprocessMs:null,i=e=>e==null?`—`:`${e>=0?`+`:``}${e.toFixed(2)}%`;l=`<tr class="ev-percls-row"><td colspan="11">
										<div class="ev-diff-strip">
											<span>⚡ <b>v${e.version} YOLO26 双头对照 (one2one vs one2many)</b>：</span>
											<span>mAP50 <b>${i(t)}</b></span>
											<span>mAP50-95 <b>${i(n)}</b></span>
											<span>后处理 <b>${a.speed.postprocessMs.toFixed(2)}ms</b> vs <b>${o.speed.postprocessMs.toFixed(2)}ms</b>${r&&r>=1.1?`（免NMS 快 <b>${r.toFixed(1)}×</b>）`:``}</span>
											<span>总延迟 <b>${a.speed.totalMs.toFixed(1)}ms</b> vs <b>${o.speed.totalMs.toFixed(1)}ms</b></span>
										</div>
									</td></tr>`}let d=``;return s&&t.some(e=>e.perClass?.length)&&(d=`<tr class="ev-percls-row"><td colspan="11">
										${t.map(e=>`<div style="margin-bottom:0.35rem;">
													<div style="margin-bottom:0.25rem;font-size:0.71rem;color:var(--fg-muted);">${m(e.headMode)} 逐类别指标：</div>
													<div class="ev-percls-grid">
														${e.perClass.map(e=>`<span class="ev-cls-chip"><b>${T(e.name)}</b> mAP50 ${f(e.ap50)} · 50-95 ${f(e.ap5095)} · P ${f(e.p)} · R ${f(e.r)}</span>`).join(``)}
													</div>
												</div>`).join(``)}
									</td></tr>`),c+l+d}).join(``);return`<section class="ys-card ev-group-card">
							<div class="ev-fp-head">
								<div class="ev-fp-badges">
									<span class="ev-fp-pill">🔒 统一验证集 #${T(e.fp)} · ${e.count} 张图</span>
									<span class="mini-tag">${T(e.label)}</span>
									<span class="mini-tag ok">同验证集公平对比 · ${e.items.length} 条记录</span>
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
						</section>`}).join(``):`<section class="ys-card"><div class="ds-placeholder">还没有在统一验证集上跑过基准评测。在上方锁定验证集、勾选要对比的版本，点「🚀 开始统一评测」即可（YOLO26 会自动分别测试 <code>one2one</code> 与 <code>one2many</code> 两个检测头）！</div></section>`;e.innerHTML=`
		<div class="ev-wrap">
			<section class="ys-card">
				<header class="ys-card-head">
					<span class="step-badge">🧪</span>
					<div>
						<h3>统一验证集性能评测（同尺公平对比 · YOLO26 双头对照）</h3>
						<p class="card-sub">锁定同一份验证集（精确校验指纹）统测任意多个版本，消除划分差异；YOLO26 自动分别测试 <code>one2one</code>（免 NMS）与 <code>one2many</code>（NMS）两个检测头。</p>
					</div>
				</header>

				<div class="ev-ctrl-grid">
					<div class="ev-block">
						<div class="ev-block-title">
							<span>① 基准验证集（保证所有模型用完全一样的图）</span>
						</div>
						<div class="ys-chip-row">
							<button type="button" class="opt-chip ${H.valMode===`dataset_val`?`active`:``}" data-ev-vmode="dataset_val">🎲 随机分层划分</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_balanced`?`active`:``}" data-ev-vmode="difficulty_balanced" title="从简单/中等/困难三档各按设定比例均衡抽取验证集，避免抽签偏差">🧠 难易三档均衡</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_all_tiers`?`active`:``}" data-ev-vmode="difficulty_all_tiers" title="一次同步权重，自动依次在 简单 / 中等 / 困难 三档分别跑分并生成能力对比矩阵">📊 一键三档分测</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_easy`?`active`:``}" data-ev-vmode="difficulty_easy">🟢 仅简单档</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_medium`?`active`:``}" data-ev-vmode="difficulty_medium">🟡 仅中等档</button>
							<button type="button" class="opt-chip ${H.valMode===`difficulty_hard`?`active`:``}" data-ev-vmode="difficulty_hard">🔴 仅困难档</button>
							<button type="button" class="opt-chip ${H.valMode===`saved_split`?`active`:``}" data-ev-vmode="saved_split">📌 已保存划分${(()=>{let e=ht(t.datasetHost,t.datasetPath).length;return e?` (${e})`:``})()}</button>
							<button type="button" class="opt-chip ${H.valMode===`custom_pick`?`active`:``}" data-ev-vmode="custom_pick">🖼️ 现场选图${H.customValRels.length?` (${H.customValRels.length}张)`:``}</button>
							<button type="button" class="opt-chip ${H.valMode===`run_val`?`active`:``}" data-ev-vmode="run_val">🎯 版本 val.txt</button>
							<button type="button" class="opt-chip ${H.valMode===`dataset_all`?`active`:``}" data-ev-vmode="dataset_all">📦 全部图片</button>
						</div>
						${(()=>{let e=ht(t.datasetHost,t.datasetPath),n=`<label class="ev-param-item">比例
								<select class="ys-input sm" data-ev-ratio style="width:92px;">
									${[[.7,`70 / 30`],[.8,`80 / 20`],[.85,`85 / 15`],[.9,`90 / 10`]].map(([e,t])=>`<option value="${e}" ${Math.abs(H.trainRatio-Number(e))<.001?`selected`:``}>${t}</option>`).join(``)}
								</select>
							</label>
							<label class="ev-param-item">随机种子 <input type="number" class="ys-mini-num" data-ev-seed value="${H.seed}" /></label>`;if(H.valMode===`difficulty_balanced`)return`<div class="sp-split-inline-bar">
									${n}
									<span class="ev-spd-sub">🧠 自动按目标数+重叠度+小目标分三档，各档按比例抽取（与训练「难易三档分层」同种子严格一致）</span>
								</div>`;if(H.valMode===`difficulty_all_tiers`||H.valMode===`difficulty_easy`||H.valMode===`difficulty_medium`||H.valMode===`difficulty_hard`){let e=H.valMode===`difficulty_all_tiers`;return`<div class="sp-split-inline-bar">
									<div class="sp-seg">
										<button type="button" class="opt-chip ${H.tierScope===`val`?`active`:``}" data-ev-tscope="val" title="仅抽取每档中属于验证集的切片（如 20%），与难易分层训练严格对齐、避免训练集泄露">🔒 仅验证切片（防泄露）</button>
										<button type="button" class="opt-chip ${H.tierScope===`all`?`active`:``}" data-ev-tscope="all" title="使用该难度档位的全部图片评测（适合独立测试集或全量压力测试）">📦 该档全量图片</button>
									</div>
									${H.tierScope===`val`?n:``}
									<span class="ev-spd-sub">${e?`📊 权重仅同步一次，自动依次测完 🟢简单 / 🟡中等 / 🔴困难 三档并生成对比矩阵`:`针对性检验模型在单一难度档位上的真实表现`}</span>
								</div>`}if(H.valMode===`saved_split`)return`<div class="sp-split-inline-bar">
									${e.length?`<select class="ys-input sm" data-ev-split style="flex:1 1 200px;">
													${e.map(e=>`<option value="${T(e.id)}" ${e.id===H.valSplitId?`selected`:``}>📌 ${T(e.name)}（${e.valCount} 张验证${e.note?` · ${T(e.note)}`:``}）</option>`).join(``)}
											   </select>`:`<span class="ev-spd-sub">当前数据集还没有已保存的自定义划分</span>`}
									<button type="button" class="ys-btn soft xs" data-act="ev-manage-split">✏️ 新建 / 编辑划分</button>
								</div>`;if(H.valMode===`custom_pick`){let e=H.customValRels.slice(0,4).map(e=>e.split(`/`).pop()||e).join(`、`);return`<div class="sp-split-inline-bar">
									<button type="button" class="ys-btn primary xs" data-act="ev-pick-images">🖼️ ${H.customValRels.length?`重新选图（已选 ${H.customValRels.length} 张）`:`从全部图片中现场挑选`}</button>
									<input class="ys-input sm" data-ev-custom-lbl value="${T(H.customValLabel)}" placeholder="本次测试集标签（可选，如：斜拍反光专项）" style="width:220px;" />
									${H.customValRels.length?`<span class="ev-spd-sub">已选：${T(e)}${H.customValRels.length>4?` 等共 ${H.customValRels.length} 张`:``}</span>`:`<span class="ev-spd-sub">支持按难度/文件名/类别筛选、预览标注框、直接勾选若干张针对性测模型能力</span>`}
								</div>`}return H.valMode===`run_val`?`<select class="ys-input sm" data-ev-ref>
									${r.map(e=>`<option value="${T(e.runId)}" ${e.runId===H.valRefRunId?`selected`:``}>v${e.version??1} · ${T(e.name||e.seriesName)} (${T(e.host)} · ${T(e.model)})</option>`).join(``)}
								</select>`:H.valMode===`dataset_val`?`<div class="ys-chip-row">${n}</div>`:`<div class="ev-spd-sub">使用 ${T(t.datasetHost)}:${T(t.datasetPath)} 下的全部图片做全量评测</div>`})()}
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
										<input type="checkbox" data-ev-target="${T(e.runId)}" ${t?`checked`:``} />
										<b>v${e.version??1}</b>
										<span>${T(e.model.replace(/\.pt$/i,``))}</span>
										${n?`<small style="color:var(--ys-pink);">26</small>`:``}
									</label>`}).join(``)}
						</div>
					</div>
				</div>

				<div class="ev-params-row">
					<label class="ev-param-item">
						<span>评测 GPU 节点</span>
						<select class="ys-input sm" data-ev-prof>
							${i.length?i.map(e=>{let t=e.probe?.gpus?.[0];return`<option value="${T(e.id)}" ${e.id===H.evalProfileId?`selected`:``}>${T(e.name)}${t?` · ${T(t.name)}`:``}</option>`}).join(``):`<option value="">请先添加一台 SSH GPU 节点</option>`}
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
						<input type="checkbox" data-ev-dual ${H.testBothHeads?`checked`:``} /> ⚡ YOLO26 分别测 one2one & one2many 双头
					</label>
				</div>

				<div class="ev-action-bar">
					<div class="ev-prog">${rt?`⏳ ${T(it||`评测中…`)}`:it?`✅ ${T(it)}`:`💡 同一校验指纹的结果会自动进入同表排行榜，并高亮最佳 mAP 与最高 FPS`}</div>
					<button type="button" class="ys-btn primary sm" data-act="start-eval" ${rt||!i.length?`disabled`:``}>
						${rt?`⏳ 评测运行中…`:`🚀 开始统一评测 (${H.targetRunIds.size} 个版本)`}
					</button>
				</div>
			</section>

			${h}
			${g}
		</div>`,e.querySelectorAll(`[data-ev-vmode]`).forEach(n=>{n.addEventListener(`click`,()=>{H.valMode=n.dataset.evVmode,zn(e,t)})}),e.querySelectorAll(`[data-ev-tscope]`).forEach(n=>{n.addEventListener(`click`,()=>{H.tierScope=n.dataset.evTscope===`all`?`all`:`val`,zn(e,t)})}),e.querySelector(`[data-ev-ref]`)?.addEventListener(`change`,e=>{H.valRefRunId=e.target.value}),e.querySelector(`[data-ev-split]`)?.addEventListener(`change`,e=>{H.valSplitId=e.target.value}),e.querySelector(`[data-ev-ratio]`)?.addEventListener(`change`,e=>{let t=Number(e.target.value);Number.isFinite(t)&&t>=.5&&t<=.98&&(H.trainRatio=t)}),e.querySelector(`[data-ev-seed]`)?.addEventListener(`change`,e=>{let t=Number(e.target.value);Number.isFinite(t)&&(H.seed=Math.round(t))}),e.querySelector(`[data-ev-custom-lbl]`)?.addEventListener(`change`,e=>{H.customValLabel=e.target.value.trim()});let _=n=>{let r=b?.job??{},i=(r.classNames&&typeof r.classNames==`object`?r.classNames:{})||{},a=Array.isArray(r.kptShape)&&r.kptShape.length===2?[Number(r.kptShape[0]),Number(r.kptShape[1])]:void 0,o=n?(c.datasetSplits||[]).find(e=>e.id===H.valSplitId):void 0;qn({mode:`eval_pick`,host:t.datasetHost,path:t.datasetPath,task:t.task,classNames:i,poseKpts:a,trainRatio:H.trainRatio,initialValRels:n?o?.valRels??[]:H.customValRels,initialSplitId:n?o?.id??null:null,onApply:({valRels:n,splitId:r,splitName:i})=>{r?(H.valMode=`saved_split`,H.valSplitId=r):(H.valMode=`custom_pick`,H.customValRels=n,i&&!H.customValLabel&&(H.customValLabel=i)),zn(e,t)}})};e.querySelector(`[data-act="ev-manage-split"]`)?.addEventListener(`click`,()=>_(!0)),e.querySelector(`[data-act="ev-pick-images"]`)?.addEventListener(`click`,()=>_(!1)),e.querySelectorAll(`[data-ev-target]`).forEach(n=>{n.addEventListener(`change`,()=>{let r=n.dataset.evTarget;n.checked?H.targetRunIds.add(r):H.targetRunIds.delete(r),zn(e,t)})}),e.querySelectorAll(`[data-ev-sel]`).forEach(n=>{n.addEventListener(`click`,()=>{n.dataset.evSel===`all`?H.targetRunIds=new Set(r.map(e=>e.runId)):H.targetRunIds=new Set([t.runId]),zn(e,t)})}),e.querySelector(`[data-ev-prof]`)?.addEventListener(`change`,e=>{H.evalProfileId=e.target.value}),e.querySelector(`[data-ev-wname]`)?.addEventListener(`change`,e=>{H.weightName=e.target.value}),e.querySelector(`[data-ev-imgsz]`)?.addEventListener(`change`,e=>{H.imgsz=Number(e.target.value)||0}),e.querySelector(`[data-ev-conf]`)?.addEventListener(`change`,e=>{H.conf=Number(e.target.value)||.001}),e.querySelector(`[data-ev-half]`)?.addEventListener(`change`,e=>{H.half=e.target.checked}),e.querySelector(`[data-ev-dual]`)?.addEventListener(`change`,e=>{H.testBothHeads=e.target.checked}),e.querySelectorAll(`[data-ev-expand]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=n.dataset.evExpand;at.has(r)?at.delete(r):at.add(r),zn(e,t)})}),e.querySelectorAll(`[data-ev-del]`).forEach(r=>{r.addEventListener(`click`,async()=>{let i=r.dataset.evDel;await o.deleteEval(i),nt.set(n,(nt.get(n)??[]).filter(e=>e.evalId!==i)),zn(e,t)})}),e.querySelector(`[data-act="start-eval"]`)?.addEventListener(`click`,async()=>{if(rt)return;let r=Array.from(H.targetRunIds);if(!r.length)return X(`请至少勾选一个模型版本`,`err`);if(!H.evalProfileId)return X(`请先选择一台评测 GPU 节点`,`err`);if(H.valMode===`saved_split`&&!H.valSplitId)return X(`请先选择一个已保存划分（或点「新建 / 编辑划分」创建）`,`err`);if(H.valMode===`custom_pick`&&!H.customValRels.length)return X(`请先点「从全部图片中现场挑选」至少勾选 1 张验证图片`,`err`);rt=!0,it=`正在准备基准验证集…`,zn(e,t),Z(`busy`,`正在统一验证集上跑性能评测…`);let i={seriesId:n,targetRunIds:r,weightName:H.weightName,evalProfileId:H.evalProfileId,valMode:H.valMode,tierScope:H.tierScope,valRefRunId:H.valRefRunId,valSplitId:H.valMode===`saved_split`?H.valSplitId:void 0,customValRels:H.valMode===`custom_pick`?H.customValRels:void 0,customValLabel:H.valMode===`custom_pick`&&H.customValLabel||void 0,datasetHost:t.datasetHost,datasetPath:t.datasetPath,trainRatio:H.trainRatio,seed:H.seed,imgsz:H.imgsz,conf:H.conf,iou:H.iou,half:H.half,batch:8,testBothHeads:H.testBothHeads};try{await o.runEval(i,e=>{if(e.message&&(it=e.message),e.stage===`result`&&e.record){let t=nt.get(n)??[];nt.set(n,[e.record,...t.filter(t=>t.evalId!==e.record.evalId)])}if(p===`run`&&j===`eval`){let e=q.querySelector(`.rm-body`),t=b?.summary??d.find(e=>e.runId===y);e&&t&&zn(e,t)}}),rt=!1,Z(`happy`,`统一基准评测完成！`),X(`统一验证集性能评测已完成 ✨`,`ok`)}catch(e){rt=!1;let t=e instanceof Error?e.message:String(e);it=`评测出错：${t}`,Z(`err`,`评测遇到小问题`),X(t,`err`)}if(p===`run`&&j===`eval`){let e=q.querySelector(`.rm-body`),t=b?.summary??d.find(e=>e.runId===y);e&&t&&zn(e,t)}})}function Bn(e){e.innerHTML=`
		<div class="ys-grid-2">
			<section class="ys-card">
				<h3 class="sub-h">📄 data.yaml</h3>
				<pre class="code-box">${T(b?.dataYaml||`（训练初始化后生成）`)}</pre>
			</section>
			<section class="ys-card">
				<h3 class="sub-h">🧾 job.json</h3>
				<pre class="code-box">${T(JSON.stringify(b?.job??{},null,2))}</pre>
			</section>
		</div>`}function $(){let e=U.scan,t=Object.entries(U.classNames).sort((e,t)=>Number(e[0])-Number(t[0]));q.innerHTML=`
		<div class="ys-nodes-page">
			<div class="ys-hero-bar">
				<div>
					<h2 class="ys-page-title">⚙️ 资源与环境配置</h2>
					<p class="ys-page-sub">统一管理常用数据集、远程训练节点与本地预训练权重库；配置好后，新建训练页里点下拉框直接切换。</p>
				</div>
				<button type="button" class="ys-btn primary sm" data-act="back-compose">← 返回新建训练</button>
			</div>

			<div class="res-tabs" role="tablist">
				<button type="button" class="res-tab ${N===`datasets`?`active`:``}" data-res-tab="datasets">📁 数据集管理 <i>${c.dataSources.length}</i></button>
				<button type="button" class="res-tab ${N===`nodes`?`active`:``}" data-res-tab="nodes">🖥️ 计算节点 <i>${c.profiles.length}</i></button>
				<button type="button" class="res-tab ${N===`hub`?`active`:``}" data-res-tab="hub">📦 模型权重库 <i>${l.length}</i></button>
			</div>

			${N===`datasets`?`<div class="res-radar-bar">
							<div class="rrb-info">
								<span class="step-badge">🛰️</span>
								<div class="rrb-txt">
									<b>项目母文件夹 · 智能探测雷达</b>
									<span>${c.projectRoot?.path?`${T(c.projectRoot.host)} · <code>${T(n(c.projectRoot.path,/^\/[A-Za-z]:/.test(c.projectRoot.path)))}</code> · 已探测 ${c.projectRoot.totalProjects??c.projectRoot.projects.length} 个项目 / ${c.projectRoot.totalDatasets??0} 个数据集${c.projectRoot.scannedAt?`（${O(c.projectRoot.scannedAt)}）`:``}`:`指定存放所有 YOLO 项目的母文件夹（如 D:\\SundayLearning），一键扫描并智能推荐最新项目、任务类型与类名`}</span>
								</div>
							</div>
							<div class="rrb-acts">
								${c.projectRoot?.path?`<button type="button" class="ys-btn soft xs" data-act="rescan-root">🔄 重新探测</button>`:``}
								<button type="button" class="ys-btn neon sm" data-act="open-radar">🛰️ 打开项目雷达</button>
							</div>
						</div>
						<div class="ys-grid-2">
							<section class="ys-card">
								<header class="ys-card-head">
									<span class="step-badge">📁</span>
									<div>
										<h3>已保存的数据集（${c.dataSources.length}）</h3>
										<p class="card-sub">永久记住在本地，刷新不丢失；点右上角可一步选目录添加</p>
									</div>
									<button type="button" class="ys-btn primary xs" data-act="quick-add-ds">📂 选文件夹添加</button>
								</header>
								${c.dataSources.length?`<div class="saved-nodes-list">
												${c.dataSources.map(e=>{let t=L.get(`${e.host}::${e.path}`);return`<div class="sn-item ${ft===e.id?`editing`:``}">
															<div class="sn-main">
																<div class="sn-top">
																	<b>${T(e.name)}</b>
																	<span class="pill">${T(e.host)}</span>
																	${t?`<span class="pill pill-task-${t.detectedTask===`mixed`||t.detectedTask===`unknown`?`hbb`:t.detectedTask}">${t.detectedTask.toUpperCase()}</span>`:``}
																</div>
																<div class="sn-py mono">${T(e.path)}</div>
																${t?`<div class="npc-tags"><span class="mini-tag ok">${t.totalImages} 图（${t.labeledImages} 已标）</span><span class="mini-tag">${E(t.totalBytes)}</span><span class="mini-tag">${Object.keys(t.classNames).length} 类</span></div>`:``}
															</div>
															<div class="sn-acts">
																<button type="button" class="ys-btn primary xs" data-ds-use="${T(e.id)}">🚀 去训练</button>
																<button type="button" class="ys-btn soft xs" data-ds-edit="${T(e.id)}">编辑</button>
																<button type="button" class="ys-btn ghost xs" data-ds-del="${T(e.id)}">删</button>
															</div>
														</div>`}).join(``)}
											</div>`:`<div class="ds-placeholder">还没有添加数据集，在右侧选择 SSH 主机与 labels 目录保存即可，支持图片和 .txt 放在一起。</div>`}
							</section>

							<section class="ys-card">
								<header class="ys-card-head">
									<span class="step-badge">✏️</span>
									<div>
										<h3>${ft?`编辑数据集`:`添加数据集`}</h3>
										<p class="card-sub">支持浏览目录、体检统计与 Canvas 标注抽查</p>
									</div>
									${ft?`<button type="button" class="ys-btn ghost xs" data-act="cancel-ds-edit">取消编辑</button>`:``}
								</header>
								<div class="nf-stack">
									<div class="ys-form-row">
										<label class="ys-field grow">
											<span>数据所在 SSH 主机</span>
											<select class="ys-input" data-df="host">
												<option value="">选择主机…</option>
												${s.map(e=>`<option value="${T(e.name)}" ${e.name===U.host?`selected`:``}>${T(e.name)}${e.hostname?` (${T(e.hostname)})`:``}</option>`).join(``)}
											</select>
										</label>
										<label class="ys-field grow">
											<span>数据集别名</span>
											<input class="ys-input" data-df="name" value="${T(U.name)}" placeholder="如 PCB 缺陷检测" />
										</label>
									</div>

									<label class="ys-field">
										<span>labels 目录路径（图片和 .txt 可混放）</span>
										<div class="ys-input-group">
											<input class="ys-input mono" data-df="path" value="${T(U.path)}" placeholder="/data/labels/my_dataset" spellcheck="false" />
											<button type="button" class="ys-btn soft sm" data-act="browse-df">📂 浏览</button>
											<button type="button" class="ys-btn soft sm" data-act="scan-df">🔍 体检</button>
										</div>
									</label>

									${e?`<div class="ds-report">
													<div class="ds-metrics">
														<div class="dm-pill"><b>${e.totalImages}</b><span>总图片</span></div>
														<div class="dm-pill ok"><b>${e.labeledImages}</b><span>已标注</span></div>
														<div class="dm-pill"><b>${e.backgroundImages}</b><span>背景图</span></div>
														<div class="dm-pill"><b>${E(e.totalBytes)}</b><span>总大小</span></div>
														<div class="dm-pill accent"><b>${e.detectedTask.toUpperCase()}</b><span>任务</span></div>
													</div>
													${e.warnings.length?`<div class="ds-warns">${e.warnings.map(e=>`<span>⚠️ ${T(e)}</span>`).join(``)}</div>`:``}
													<div class="ds-classes-head">
														<span>类别（${t.length} 类，可改名 / 增删，保存后生效）</span>
														<div class="ys-chip-row">
															${t.some(([t])=>(e.classCounts[t]??0)===0)&&t.some(([t])=>(e.classCounts[t]??0)>0)?`<button type="button" class="ys-btn soft xs" data-act="df-prune-cls">🧹 清除 0 样本</button>`:``}
															<button type="button" class="ys-btn soft xs" data-act="df-add-cls">＋ 添加类别</button>
															<button type="button" class="ys-btn soft xs" data-act="preview-df" ${e.samples.length?``:`disabled`}>🖼️ 抽查标注 (${e.samples.length})</button>
														</div>
													</div>
													<div class="ds-classes">
														${t.map(([n,r])=>{let i=e.classCounts[n]??0;return`<span class="cls-pill ${i===0?`is-zero`:``}" style="--cc:${f(Number(n))}">
																	<i class="cls-dot"></i>
																	<span class="cls-id">${n}</span>
																	<input class="cls-edit" data-df-cls-id="${n}" value="${T(r)}" />
																	<span class="cls-cnt ${i===0?`zero`:``}">${i}</span>
																	${t.length>1?`<button type="button" class="cls-del" data-df-del-cls="${n}" title="删除类别 ${n}">×</button>`:``}
																</span>`}).join(``)}
													</div>
												</div>`:``}

									<div class="nf-actions">
										<button type="button" class="ys-btn primary sm" data-act="save-df">💾 ${ft?`保存修改`:`添加数据集`}</button>
									</div>
								</div>
							</section>
						</div>`:N===`nodes`?`<div class="ys-grid-2">
								<section class="ys-card">
									<header class="ys-card-head">
										<span class="step-badge">🖥️</span>
										<div>
											<h3>已配置的计算节点（${c.profiles.length}）</h3>
											<p class="card-sub">一台主机可添加多个虚拟环境，也支持一键接入 Google Colab 云端超速 GPU</p>
										</div>
										<div class="ys-chip-row">
											${c.profiles.some(e=>e.runtime===`colab`)?``:`<button type="button" class="ys-btn neon xs" data-act="quick-add-colab" title="一键添加 Google Colab 超速训练节点（支持 T4 / A100 / H100）">⚡ +Colab 超速</button>`}
											<button type="button" class="ys-btn soft xs" data-act="new-node">+ 新增</button>
										</div>
									</header>

									${c.profiles.length?`<div class="saved-nodes-list">
													${c.profiles.map(e=>{let t=e.probe?.gpus?.[0],n=e.runtime===`colab`;return`<div class="sn-item ${pt===e.id?`editing`:``}">
																<div class="sn-main">
																	<div class="sn-top">
																		<b>${T(e.name)}</b>
																		<span class="pill pill-rt-${e.runtime}">${n?`⚡ COLAB · ${T(e.colabGpu||`A100`)}`:e.runtime===`wsl`?`WSL · ${T(e.wslDistro||`Ubuntu`)}`:e.runtime.toUpperCase()}</span>
																		${n?B?.balance==null?``:`<span class="colab-cu-badge">💎 ${B.balance.toFixed(1)} CU</span>`:`<span class="pill">${T(e.host)}</span>`}
																	</div>
																	<div class="sn-py mono">${n?`云端弹性算力（T4 / A100 / H100 三档切换 · 训完自动拉回 Mac 本地并停机）`:T(e.python)}</div>
																	${n?`<div class="npc-tags"><span class="mini-tag ok">📦 本地归档 ~/.config/remotedesk/colab_runs</span><span class="mini-tag ok">🛡️ 自动释放 VM</span></div>`:`<div class="npc-tags">
																					${t?`<span class="mini-tag gpu">🎮 ${T(t.name)} · ${(t.totalMemMB/1024).toFixed(0)}G</span>`:``}
																					${e.probe?.torchVersion?`<span class="mini-tag">PyTorch ${T(e.probe.torchVersion)}</span>`:``}
																					${e.probe?.ultralyticsVersion?`<span class="mini-tag">ultralytics ${T(e.probe.ultralyticsVersion)}</span>`:``}
																					${e.probe?.supportsYolo26?`<span class="mini-tag ok">YOLO26 ✓</span>`:``}
																				</div>
																				${tn(e.probe?.storage,e.workspace)}`}
																</div>
																<div class="sn-acts">
																	${n?``:`<button type="button" class="ys-btn soft xs" data-node-probe="${T(e.id)}">🩺 体检</button>`}
																	<button type="button" class="ys-btn soft xs" data-node-edit="${T(e.id)}">编辑</button>
																	<button type="button" class="ys-btn ghost xs" data-node-del="${T(e.id)}">删</button>
																</div>
															</div>`}).join(``)}
												</div>`:`<div class="ds-placeholder">还没有训练节点，在右侧选一台 SSH 主机（如 <code>weng</code>）点「自动发现」，或直接点上方「⚡ +Colab 超速」接入云端 A100/H100！</div>`}
								</section>

								<section class="ys-card">
									<header class="ys-card-head">
										<span class="step-badge">✏️</span>
										<div>
											<h3>${pt?`编辑训练节点`:`添加训练节点`}</h3>
											<p class="card-sub">自动扫描 Conda / venv，或切换「⚡ Colab 超速」直连 Google 云端显卡</p>
										</div>
										${pt?`<button type="button" class="ys-btn ghost xs" data-act="cancel-edit">取消编辑</button>`:``}
									</header>

									<div class="nf-stack">
										<div class="ys-field">
											<span>运行环境类型</span>
											<div class="ys-chip-row">
												<button type="button" class="opt-chip ${W.runtime===`linux`?`active`:``}" data-nf-rt="linux">🐧 原生 Linux</button>
												<button type="button" class="opt-chip ${W.runtime===`windows`?`active`:``}" data-nf-rt="windows">🪟 原生 Windows</button>
												<button type="button" class="opt-chip ${W.runtime===`wsl`?`active`:``}" data-nf-rt="wsl">🧩 Windows 里的 WSL</button>
												<button type="button" class="opt-chip ${W.runtime===`colab`?`active`:``}" data-nf-rt="colab">⚡ Colab 超速</button>
												${W.runtime===`colab`?``:`<button type="button" class="ys-btn primary xs" data-act="discover-env">🔍 自动发现 WSL & Python</button>`}
											</div>
										</div>

										${W.runtime===`colab`?`<label class="ys-field">
														<span>节点别名</span>
														<input class="ys-input" data-nf="name" value="${T(W.name)}" placeholder="如 Google Colab 超速训练" />
													</label>
													<div class="colab-panel">
														<div class="colab-balance-bar">
															<div class="colab-balance-main">
																<b>⚡ Google Colab 云端超速</b>
																${B?B.authenticated?`<span class="colab-cu-badge">💎 余额 ${B.balance?.toFixed(2)??`—`} CU</span>
																			   <span class="mini-tag ${B.activeAssignments>0?`busy`:`ok`}">活跃实例 ${B.activeAssignments}</span>`:`<span class="mini-tag warn">⚠️ ${T(B.error||`未登录 colab CLI`)}</span>`:`<span class="mini-tag">点击右侧检测额度</span>`}
															</div>
															<div class="ys-chip-row">
																<button type="button" class="ys-btn soft xs" data-act="refresh-colab">🔄 查额度</button>
																${B&&(B.activeAssignments>0||B.sessions.length>0)?`<button type="button" class="ys-btn danger xs" data-act="stop-all-colab" title="立即关闭账号下所有活跃 Colab VM 防止空烧额度">🛑 释放全部实例</button>`:``}
															</div>
														</div>
														<div class="ys-label-sm"><span>默认显卡档位（开训前也可在新建训练页随时一键切换）：</span></div>
														<div class="colab-tier-grid">
															${re.map(e=>{let t=!!B?.ineligibleGpus?.includes(e.gpu);return`<button type="button" class="colab-tier-card ${W.colabGpu===e.gpu?`active`:``} ${t?`ineligible`:``}" data-nf-colab-gpu="${e.gpu}">
																	<div class="ct-top"><b>${e.icon} ${e.gpu}</b><span class="ct-cu">${t?`账号未开通`:e.cu}</span></div>
																	<div class="ct-sub">${e.name} · ${e.vram}</div>
																	<div class="ct-desc">${e.desc}</div>
																</button>`}).join(``)}
														</div>
														<div class="colab-safe-note">🛡️ <b>Google Drive 中转 & 额度安全保障</b>：数据集先 0 额度上传备份至 <code>MyDrive/yolo/datasets/</code>（不占 Mac 盘、同数据秒复用），再申请 GPU 走 Google 内网秒级流式解压开训；训完自动备份到 <code>MyDrive/yolo/runs/</code> + 拉回 Mac 本地归档并<b>立刻关机释放 VM</b>。</div>
														<div class="drive-panel">
															<div class="drive-head">
																<div class="drive-title">
																	<b>☁️ Google Drive 空间管理（MyDrive/yolo/）</b>
																	${V?V.configured?`<span class="mini-tag ok">已连接 (${T(V.remote||`gdrive`)})</span>
																				   <span class="mini-tag">yolo/ 占用 ${E(V.yoloBytes)}</span>
																				   ${V.freeBytes==null?``:`<span class="mini-tag">可用 ${E(V.freeBytes)}</span>`}`:`<span class="mini-tag warn">${T(V.error||`未连接 Google Drive`)}</span>`:`<span class="mini-tag">点右侧加载 Drive 空间与项目清单</span>`}
																</div>
																<button type="button" class="ys-btn soft xs" data-act="refresh-drive">${tt?`⏳ 刷新中…`:`🔄 刷新空间`}</button>
															</div>
															${V?.configured?`<div class="drive-groups">
																			<div class="drive-grp-lbl">📦 数据集缓存 (${V.datasets.length})</div>
																			${V.datasets.length?`<div class="drive-item-list">${V.datasets.map(e=>`<div class="drive-item-row">
																									<span class="di-name" title="${T(e.drivePath)}">${T(e.name)}</span>
																									<span class="di-meta">${E(e.sizeBytes)}</span>
																									<button type="button" class="ys-btn ghost xs" data-drive-del="${T(e.relPath)}" title="删除该云端数据集缓存释放空间">🗑️</button>
																								</div>`).join(``)}</div>`:`<div class="di-empty">暂无已上传的数据集（首次用 Colab 开训后会自动归类到此处）</div>`}
																			<div class="drive-grp-lbl">🗂️ 训练模型备份 (${V.runs.length})</div>
																			${V.runs.length?`<div class="drive-item-list">${V.runs.map(e=>`<div class="drive-item-row">
																									<span class="di-name" title="${T(e.drivePath)}">${T(e.name)}</span>
																									<span class="di-meta">${E(e.sizeBytes)} · ${e.files??0} 文件</span>
																									<button type="button" class="ys-btn ghost xs" data-drive-del="${T(e.relPath)}" title="删除该云端模型备份释放空间">🗑️</button>
																								</div>`).join(``)}</div>`:`<div class="di-empty">暂无云端模型备份（Colab 训完会自动备份 best.pt / 曲线 / 日志到此）</div>`}
																			${V.weights.length?`<div class="drive-grp-lbl">⚖️ 自定义权重缓存 (${V.weights.length})</div>
																					   <div class="drive-item-list">${V.weights.map(e=>`<div class="drive-item-row">
																									<span class="di-name" title="${T(e.drivePath)}">${T(e.name)}</span>
																									<span class="di-meta">${E(e.sizeBytes)}</span>
																									<button type="button" class="ys-btn ghost xs" data-drive-del="${T(e.relPath)}" title="删除该云端权重缓存">🗑️</button>
																								</div>`).join(``)}</div>`:``}
																		</div>`:``}
														</div>
													</div>
													<div class="nf-actions">
														<button type="button" class="ys-btn primary sm" data-act="save-node">💾 ${pt?`保存修改`:`添加 Colab 超速节点`}</button>
													</div>`:`<div class="ys-form-row">
														<label class="ys-field grow">
															<span>SSH 主机</span>
															<select class="ys-input" data-nf="host">
																<option value="">选择主机…</option>
																${s.map(e=>`<option value="${T(e.name)}" ${e.name===W.host?`selected`:``}>${T(e.name)}${e.hostname?` (${T(e.hostname)})`:``}</option>`).join(``)}
															</select>
														</label>
														<label class="ys-field grow">
															<span>节点别名</span>
															<input class="ys-input" data-nf="name" value="${T(W.name)}" placeholder="如 weng · WSL · yolo" />
														</label>
													</div>

													${W.runtime===`wsl`?`<label class="ys-field">
																	<span>WSL 发行版名称</span>
																	<div class="ys-chip-row">
																		<input class="ys-input sm mono" data-nf="wslDistro" value="${T(W.wslDistro)}" placeholder="Ubuntu" />
																		${W.discoveredDistros.map(e=>`<button type="button" class="opt-chip ${W.wslDistro===e?`active`:``}" data-pick-distro="${T(e)}">${T(e)}</button>`).join(``)}
																	</div>
																</label>`:``}

													<label class="ys-field">
														<span>Python 解释器路径（自定义虚拟环境）</span>
														<div class="ys-input-group">
															<input class="ys-input mono" data-nf="python" value="${T(W.python)}" placeholder="${W.runtime===`windows`?`D:\\anaconda3\\envs\\yolo\\python.exe`:`/home/user/miniconda3/envs/yolo/bin/python`}" spellcheck="false" />
															${W.runtime===`wsl`?``:`<button type="button" class="ys-btn soft sm fp-inline-btn" data-act="browse-nf-py" title="浏览远程文件选择 Python 解释器">📂</button>`}
														</div>
													</label>
													${W.discoveredPythons.length?`<div class="ys-chip-row">
																	${W.discoveredPythons.map(e=>`<button type="button" class="opt-chip mono-chip ${W.python===e?`active`:``}" data-pick-py="${T(e)}">🐍 ${T(e)}</button>`).join(``)}
																</div>`:``}

													<label class="ys-field">
														<span>远程工作区目录（存放 runs / 日志 / 缓存，不存在自动创建）</span>
														<div class="ys-input-group">
															<input class="ys-input mono" data-nf="workspace" value="${T(W.workspace)}" placeholder="${W.runtime===`windows`?`D:\\remote`:`~/.yolo-studio`}" spellcheck="false" />
															${W.runtime===`wsl`?``:`<button type="button" class="ys-btn soft sm fp-inline-btn" data-act="browse-nf-ws" title="浏览远程目录选择工作区文件夹">📂</button>`}
														</div>
													</label>

													${W.probe?`<div class="probe-card">
																	<div class="npc-tags">
																		<span class="mini-tag ok">Python ${T(W.probe.pythonVersion)}</span>
																		${W.probe.torchVersion?`<span class="mini-tag">PyTorch ${T(W.probe.torchVersion)}</span>`:``}
																		${W.probe.cudaAvailable?`<span class="mini-tag ok">CUDA ${T(W.probe.cudaVersion??``)} ✓</span>`:`<span class="mini-tag warn">仅 CPU</span>`}
																		${W.probe.gpus.map(e=>`<span class="mini-tag gpu">🎮 ${T(e.name)} (${(e.totalMemMB/1024).toFixed(1)} GB)</span>`).join(``)}
																		${W.probe.ultralyticsVersion?`<span class="mini-tag ok">ultralytics ${T(W.probe.ultralyticsVersion)}</span>`:`<span class="mini-tag warn">未安装 ultralytics</span>`}
																		${W.probe.supportsYolo26?`<span class="mini-tag ok">YOLO26 ✓</span>`:``}
																		${W.probe.supportsYolo11?`<span class="mini-tag ok">YOLO11 ✓</span>`:``}
																	</div>
																	${tn(W.probe.storage,W.workspace)}
																	${W.probe.errors.length?`<div class="ds-warns">${W.probe.errors.map(e=>`<span>⚠️ ${T(e)}</span>`).join(``)}</div>`:``}
																</div>`:``}

													<div class="nf-actions">
														<button type="button" class="ys-btn soft sm" data-act="probe-form">🩺 测试这个 Python 环境</button>
														<button type="button" class="ys-btn primary sm" data-act="save-node">💾 ${pt?`保存修改`:`添加节点`}</button>
													</div>`}
									</div>
								</section>
							</div>`:`<section class="ys-card">
								<header class="ys-card-head">
									<span class="step-badge">📦</span>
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
											${s.map(e=>`<option value="${T(e.name)}" ${e.name===c.modelHub.host?`selected`:``}>${T(e.name)}</option>`).join(``)}
										</select>
									</label>
									<label class="ys-field grow">
										<span>权重存放目录</span>
										<div class="ys-input-group">
											<input class="ys-input mono" data-hub="path" value="${T(c.modelHub.path)}" placeholder="/data/weights" spellcheck="false" />
											<button type="button" class="ys-btn soft sm" data-act="browse-hub">📂 浏览</button>
											<button type="button" class="ys-btn primary sm" data-act="save-scan-hub">${l.length?`🔄 重新扫描`:`🔍 保存并扫描`}</button>
										</div>
									</label>
								</div>

								${l.length?`<div class="hub-matrix">
												<div class="ys-label-sm">
													<span>官方权重自动匹配矩阵（共命中 ${l.filter(e=>!e.custom).length} 个官方权重）</span>
													<span class="sub-note">✅ 已本地记住${c.modelHub.scannedAt?` · 上次扫描 ${D(c.modelHub.scannedAt)}`:``}（增删权重后再点重新扫描即可）</span>
												</div>
												<div class="ys-grid-2">
													${[`yolo26`,`yolo11`].map(e=>`<div class="hm-family">
																<span class="pill ${e===`yolo26`?`pill-y26`:`pill-y11`}">${e.toUpperCase()}</span>
																<div class="hm-grid">
																	${ne.map(t=>`<div class="hm-row">
																			<span class="hm-task">${t.short}</span>
																			${te.map(n=>{let r=dn(e,n.id,t.id);return`<span class="hm-cell ${r?`hit`:``}" title="${r?`${r.name} (${E(r.size)})`:`${A(e,n.id,t.id)} 未找到`}">${n.id.toUpperCase()}</span>`}).join(``)}
																		</div>`).join(``)}
																</div>
															</div>`).join(``)}
												</div>
												${l.some(e=>e.custom)?`<div class="ys-label-sm" style="margin-top:0.85rem">自定义权重（.pt / .yaml）</div>
															<div class="ys-chip-row">
																${l.filter(e=>e.custom).map(e=>`<span class="mini-tag">🎯 ${T(e.name)} (${E(e.size)})</span>`).join(``)}
															</div>`:``}
											</div>`:`<div class="ds-placeholder">配置好目录后点 <b>保存并扫描</b>，所有 <code>yolo11*.pt</code>、<code>yolo26*.pt</code> 与自定义权重都会自动识别归类！</div>`}
							</section>`}
		</div>`,Vn()}function Vn(){q.querySelector(`[data-act="back-compose"]`)?.addEventListener(`click`,()=>ln(`compose`)),q.querySelectorAll(`[data-res-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{N=e.dataset.resTab,$()})}),q.querySelector(`[data-act="open-radar"]`)?.addEventListener(`click`,()=>Wn()),q.querySelector(`[data-act="rescan-root"]`)?.addEventListener(`click`,async()=>{let e=c.projectRoot;if(!e?.host||!e?.path)return Wn();Z(`busy`,`正在重新探测母文件夹…`),X(`正在扫描 ${e.host}:${n(e.path,/^\/[A-Za-z]:/.test(e.path))}…`,`info`);try{let t=await Hn(e.host,e.path);Z(`happy`,`探测完成：${t.totalProjects} 个项目 · ${t.totalDatasets} 个数据集`),X(`探测完成（${(t.elapsedMs/1e3).toFixed(1)}s）：发现 ${t.totalProjects} 个项目 / ${t.totalDatasets} 个数据集`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="quick-add-ds"]`)?.addEventListener(`click`,()=>{let e=U.host||Pe();Gn({title:`📂 选择数据集文件夹（自动保存记住）`,host:e,initialPath:R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:async(e,t)=>{let n=await Ie(e,t);U={name:n.name,host:n.host,path:n.path,scan:L.get(`${n.host}::${n.path}`)??null,classNames:{}},X(`已添加并记住数据集「${n.name}」`,`ok`),$()}})}),q.querySelector(`[data-act="cancel-ds-edit"]`)?.addEventListener(`click`,()=>{ft=null,$()}),q.querySelectorAll(`[data-df]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.df;U[t]=e.value.trim(),t===`host`&&(R.datasetHost=U.host,Ne(!0)),(t===`host`||t===`path`)&&(U.scan=null)})}),q.querySelector(`[data-act="browse-df"]`)?.addEventListener(`click`,()=>{let e=U.host||Pe();Gn({title:`📂 选择数据集目录`,host:e,initialPath:U.path?i(U.path):R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:(e,t)=>{U.host=e,U.path=t,U.name||(U.name=t.replace(/\/+$/,``).split(`/`).pop()||`dataset`),U.scan=null,$()}})}),q.querySelector(`[data-act="scan-df"]`)?.addEventListener(`click`,async()=>{if(!U.host||!U.path)return X(`请先选择主机和目录`,`err`);Z(`busy`,`正在体检数据集…`),X(`正在扫描图片与 .txt 标签…`,`info`);try{let e=await o.scanDataset(U.host,U.path);L.set(`${U.host}::${e.path}`,e),L.set(`${U.host}::${U.path}`,e),U.path=e.path,U.scan=e,U.classNames={...e.classNames},U.name||(U.name=e.path.replace(/\/+$/,``).split(`/`).pop()||`dataset`),ft=(await Ie(U.host,e.path,U.name,e)).id,Z(`happy`,`扫描完成 · ${e.totalImages} 张图`),X(`体检完成并已自动保存记住：${e.totalImages} 张图 · ${e.detectedTask.toUpperCase()}`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelectorAll(`[data-df-cls-id]`).forEach(e=>{e.addEventListener(`input`,()=>{U.classNames[e.dataset.dfClsId]=e.value}),e.addEventListener(`change`,()=>{let t=e.dataset.dfClsId,n=e.value.trim()||`class_${t}`;U.classNames[t]=n,e.value=n})}),q.querySelectorAll(`[data-df-del-cls]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.dfDelCls;if(Object.keys(U.classNames).length<=1)return X(`至少保留 1 个类别`,`err`);delete U.classNames[t],$()})}),q.querySelector(`[data-act="df-prune-cls"]`)?.addEventListener(`click`,()=>{let e=U.scan?.classCounts??{},t=Object.entries(U.classNames).filter(([t])=>(e[t]??0)>0);if(!t.length)return X(`至少保留 1 个类别`,`err`);U.classNames=Object.fromEntries(t),$()}),q.querySelector(`[data-act="df-add-cls"]`)?.addEventListener(`click`,()=>{let e=new Set(Object.keys(U.classNames).map(e=>Number(e)).filter(Number.isFinite)),t=0;for(;e.has(t);)t++;let n=String(t);U.classNames[n]=`class_${t}`,$();let r=q.querySelector(`[data-df-cls-id="${n}"]`);r&&(r.focus(),r.select())}),q.querySelector(`[data-act="preview-df"]`)?.addEventListener(`click`,()=>{U.scan&&Jn(U.scan,U.classNames)}),q.querySelector(`[data-act="save-df"]`)?.addEventListener(`click`,async()=>{if(!U.host||!U.path)return X(`主机和目录路径为必填项`,`err`);let e=ft??`ds-${Date.now()}`,t=Object.fromEntries(Object.entries(U.classNames).map(([e,t])=>[e,t.trim()||`class_${e}`])),n=U.scan?{...U.scan,classNames:t}:null;n&&(U.scan=n,L.set(`${U.host}::${U.path}`,n));let r={id:e,name:U.name||U.path.replace(/\/+$/,``).split(`/`).pop()||`dataset`,host:U.host,path:U.path,lastScan:n?S(n):c.dataSources.find(t=>t.id===e)?.lastScan??null};ft?c.dataSources=c.dataSources.map(t=>t.id===e?r:t):c.dataSources.unshift(r),R.datasetHost=r.host,R.lastPaths[r.host]=i(r.path)||r.path,c.browser={datasetHost:R.datasetHost,lastPaths:{...R.lastPaths},bookmarks:[...R.bookmarks]},x.set(R),(!G.datasetPath||G.datasetHost===r.host&&G.datasetPath===r.path)&&(G.datasetHost=r.host,G.datasetPath=r.path,n&&(G.datasetScan=n,G.classNames={...t})),await o.saveConfig(c),ft=null,X(`已保存数据集「${r.name}」`,`ok`),Xt(),$()}),q.querySelectorAll(`[data-ds-use]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.dataSources.find(t=>t.id===e.dataset.dsUse);t&&(p=`compose`,Xt(),cn(),hn(t.host,t.path,!0))})}),q.querySelectorAll(`[data-ds-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.dataSources.find(t=>t.id===e.dataset.dsEdit);if(!t)return;ft=t.id;let n=L.get(`${t.host}::${t.path}`)??null;U={name:t.name,host:t.host,path:t.path,scan:n,classNames:n?{...n.classNames}:{}},$()})}),q.querySelectorAll(`[data-ds-del]`).forEach(e=>{e.addEventListener(`click`,async()=>{confirm(`确认删除这条数据集记录？（不会删远程任何图片和标签）`)&&(c.dataSources=c.dataSources.filter(t=>t.id!==e.dataset.dsDel),await o.saveConfig(c),Xt(),$())})}),q.querySelector(`[data-act="new-node"]`)?.addEventListener(`click`,()=>{pt=null,W={name:``,host:s[0]?.name??``,runtime:`wsl`,wslDistro:``,colabGpu:`A100`,python:``,workspace:`~/.yolo-studio`,weightsDir:``,discoveredDistros:[],discoveredPythons:[],probe:null},$()}),q.querySelector(`[data-act="quick-add-colab"]`)?.addEventListener(`click`,()=>{pt=null,W={name:`Google Colab 超速训练`,host:`colab`,runtime:`colab`,wslDistro:``,colabGpu:`A100`,python:`colab-managed`,workspace:`~/.config/remotedesk/colab_runs`,weightsDir:``,discoveredDistros:[],discoveredPythons:[],probe:null},$(),qt(!0)}),q.querySelector(`[data-act="cancel-edit"]`)?.addEventListener(`click`,()=>{pt=null,$()}),q.querySelectorAll(`[data-nf]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.nf;W[t]=e.value.trim(),t===`host`&&!pt&&(W.discoveredDistros=[],W.discoveredPythons=[],W.probe=null)})}),q.querySelectorAll(`[data-nf-rt]`).forEach(e=>{e.addEventListener(`click`,()=>{W.runtime=e.dataset.nfRt,W.runtime===`colab`?(W.name||(W.name=`Google Colab 超速训练`),B||qt(!0),V||Kt(!0)):W.runtime===`windows`&&(!W.workspace||W.workspace===`~/.yolo-studio`||W.workspace.startsWith(`/`))?W.workspace=`D:\\remote`:W.runtime!==`windows`&&(W.workspace.includes(`\\`)||/^[A-Za-z]:/.test(W.workspace))&&(W.workspace=`~/.yolo-studio`),$()})}),q.querySelectorAll(`[data-nf-colab-gpu]`).forEach(e=>{e.addEventListener(`click`,()=>{W.colabGpu=e.dataset.nfColabGpu,$()})}),q.querySelector(`[data-act="refresh-colab"]`)?.addEventListener(`click`,async()=>{X(`正在查询 Google Colab 账号余额与会话状态…`,`info`);let e=await qt(!1);e?.authenticated&&X(`Colab 就绪 · 当前余额 ${e.balance?.toFixed(2)} CU`,`ok`)}),q.querySelector(`[data-act="refresh-drive"]`)?.addEventListener(`click`,async()=>{X(`正在读取 Google Drive (MyDrive/yolo/) 空间与项目列表…`,`info`);let e=await Kt(!1);e?.configured&&X(`Drive 已刷新 · yolo/ 占用 ${E(e.yoloBytes)}`,`ok`)}),q.querySelectorAll(`[data-drive-del]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.dataset.driveDel;if(confirm(`确认删除 Google Drive 中的 yolo/${t} 以释放空间？`))try{e.disabled=!0,await o.driveDeleteItem(t),X(`已从 Google Drive 删除 yolo/${t}`,`ok`),await Kt(!0)}catch(t){e.disabled=!1,X(t instanceof Error?t.message:String(t),`err`)}})}),q.querySelector(`[data-act="stop-all-colab"]`)?.addEventListener(`click`,async()=>{if(confirm(`确认立即关闭 Google Colab 账号下所有活跃实例？`))try{let e=await o.colabStopAll();B=e.status,X(`已释放 ${e.stopped.length} 个 Colab 实例，当前余额 ${e.status.balance?.toFixed(2)??`—`} CU`,`ok`),d=await o.listRuns(!1),cn(),$()}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="browse-nf-py"]`)?.addEventListener(`click`,()=>{if(!W.host)return X(`请先选择 SSH 主机`,`err`);let t=W.runtime===`windows`,n=W.python?i(e(W.python,t)):t?`/D:/`:``;Gn({title:`🐍 选择远程 Python 解释器文件`,host:W.host,initialPath:n,allowHostSwitch:!1,mode:`file`,fileFilter:/^python(\d+(\.\d+)*)?(\.exe)?$/i,nativePathResult:t,onSelect:(e,t)=>{if(W.python=t,!W.name&&W.host){let e=t.match(/envs[\\/]([^\\/]+)/)?.[1]??`py`;W.name=`${W.host} · ${W.runtime} · ${e}`}$()}})}),q.querySelector(`[data-act="browse-nf-ws"]`)?.addEventListener(`click`,()=>{if(!W.host)return X(`请先选择 SSH 主机`,`err`);let t=W.runtime===`windows`,n=W.workspace&&W.workspace!==`~/.yolo-studio`?e(W.workspace,t):t?`/D:/`:``;Gn({title:`📂 选择远程工作区目录（存放 runs / 缓存）`,host:W.host,initialPath:n,allowHostSwitch:!1,mode:`dir`,nativePathResult:t,onSelect:(e,t)=>{W.workspace=t,$()}})}),q.querySelectorAll(`[data-pick-distro]`).forEach(e=>{e.addEventListener(`click`,()=>{W.wslDistro=e.dataset.pickDistro,$()})}),q.querySelectorAll(`[data-pick-py]`).forEach(e=>{e.addEventListener(`click`,()=>{if(W.python=e.dataset.pickPy,!W.name&&W.host){let e=W.python.match(/envs[\\/]([^\\/]+)/)?.[1]??`py`;W.name=`${W.host} · ${W.runtime===`wsl`?`WSL ${W.wslDistro||``}`.trim():W.runtime} · ${e}`}$()})}),q.querySelector(`[data-act="discover-env"]`)?.addEventListener(`click`,async()=>{if(!W.host)return X(`请先选择 SSH 主机`,`err`);Z(`busy`,`正在扫描 ${W.host} 的环境…`),X(`正在扫描 ${W.host} 上的虚拟环境…`,`info`);try{let e=await o.discover(W.host,W.runtime,W.wslDistro);if(W.discoveredDistros=e.distros,W.discoveredPythons=e.pythons,W.runtime===`wsl`&&!W.wslDistro&&e.distros.length&&(W.wslDistro=e.distros[0]),e.defaultWorkspace){let t=W.workspace.trim();(!t||t===`~/.yolo-studio`||t===`C:\\Users\\Public\\.yolo-studio`||t===`D:\\remote`||/[\\/]\.yolo-studio$/.test(t))&&(W.workspace=e.defaultWorkspace)}if(!W.python&&e.pythons.length&&(W.python=e.pythons.find(e=>/yolo/i.test(e))??e.pythons[0]),!W.name&&W.python){let e=W.python.match(/envs[\\/]([^\\/]+)/)?.[1]??`python`;W.name=`${W.host} · ${W.runtime===`wsl`?`WSL ${W.wslDistro||``}`.trim():W.runtime} · ${e}`}Z(`happy`,`发现了 ${e.pythons.length} 个 Python 环境！`),X(`发现 ${e.pythons.length} 个 Python${e.distros.length?` · ${e.distros.length} 个 WSL 发行版`:``}`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="probe-form"]`)?.addEventListener(`click`,async()=>{if(!W.host||!W.python)return X(`请先填写主机和 Python 路径`,`err`);Z(`busy`,`正在检测 PyTorch / GPU / Ultralytics…`);try{let e=await o.probe(W.host,W.runtime,W.python,W.wslDistro,pt??``,W.workspace);W.probe=e,Z(`happy`,e.ultralyticsVersion?`体检通过 · ultralytics ${e.ultralyticsVersion}`:`体检完成`),X(`环境体检完成`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}}),q.querySelector(`[data-act="save-node"]`)?.addEventListener(`click`,async()=>{let e=W.runtime===`colab`;if(!e&&(!W.host||!W.python))return X(`主机和 Python 路径为必填项`,`err`);let t=pt??`node-${Date.now()}`,n=e?{id:t,name:W.name||`Google Colab · ${W.colabGpu}`,host:`colab`,runtime:`colab`,wslDistro:``,colabGpu:W.colabGpu||`A100`,python:`colab-managed`,workspace:`~/.config/remotedesk/colab_runs`,probe:null}:{id:t,name:W.name||`${W.host} · ${W.runtime}`,host:W.host,runtime:W.runtime,wslDistro:W.runtime===`wsl`?W.wslDistro||`Ubuntu`:``,python:W.python,workspace:W.workspace||(W.runtime===`windows`?`D:\\remote`:`~/.yolo-studio`),probe:W.probe};pt?c.profiles=c.profiles.map(e=>e.id===t?n:e):c.profiles.push(n),G.profileId||=t,await o.saveConfig(c),pt=null,X(`已保存计算节点「${n.name}」`,`ok`),Xt(),$()}),q.querySelectorAll(`[data-node-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.profiles.find(t=>t.id===e.dataset.nodeEdit);t&&(pt=t.id,W={name:t.name,host:t.host,runtime:t.runtime,wslDistro:t.wslDistro??``,colabGpu:t.colabGpu??`A100`,python:t.python,workspace:t.workspace,weightsDir:t.weightsDir??``,discoveredDistros:t.wslDistro?[t.wslDistro]:[],discoveredPythons:t.runtime===`colab`?[]:[t.python],probe:t.probe??null},t.runtime===`colab`&&!B&&qt(!0),t.runtime===`colab`&&!V&&Kt(!0),$())})}),q.querySelectorAll(`[data-node-probe]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=c.profiles.find(t=>t.id===e.dataset.nodeProbe);if(t){X(`正在体检 ${t.name}…`,`info`);try{t.probe=await o.probe(t.host,t.runtime,t.python,t.wslDistro,t.id,t.workspace),X(`${t.name} 体检完成！`,`ok`),$()}catch(e){X(e instanceof Error?e.message:String(e),`err`)}}})}),q.querySelectorAll(`[data-node-del]`).forEach(e=>{e.addEventListener(`click`,async()=>{confirm(`确认删除这个计算节点配置？（不会删远程机器任何文件）`)&&(c.profiles=c.profiles.filter(t=>t.id!==e.dataset.nodeDel),await o.saveConfig(c),Xt(),$())})}),q.querySelectorAll(`[data-hub]`).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.hub;c.modelHub[t]=e.value.trim(),c.modelHub.weights=[],c.modelHub.scannedAt=null,l=[],$()})}),q.querySelector(`[data-act="browse-hub"]`)?.addEventListener(`click`,()=>{let e=c.modelHub.host||Pe();Gn({title:`📦 选择预训练权重目录`,host:e,initialPath:c.modelHub.path||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!1,onSelect:(e,t)=>{c.modelHub.host=e,c.modelHub.path=t,c.modelHub.weights=[],c.modelHub.scannedAt=null,l=[],$()}})}),q.querySelector(`[data-act="save-scan-hub"]`)?.addEventListener(`click`,async()=>{if(!c.modelHub.host||!c.modelHub.path)return X(`请先选权重库主机和目录`,`err`);Z(`busy`,`正在扫描预训练权重库…`);try{await o.saveConfig(c),l=await o.scanWeights(c.modelHub.host,c.modelHub.path),c.modelHub.weights=l,c.modelHub.scannedAt=Date.now()/1e3,await o.saveConfig(c),Xt(),Z(`happy`,`已记住 ${l.length} 个权重，下次打开无需重扫！`),X(`扫描完成并已本地记住（${l.length} 个权重）`,`ok`),$()}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}})}async function Hn(e,t){let n=await o.discoverWorkspace(e,t,!0),r={host:n.host,path:n.rootPath,scannedAt:n.scannedAt,elapsedMs:n.elapsedMs,totalProjects:n.totalProjects,totalDatasets:n.totalDatasets,projects:n.projects,recommendations:n.recommendations};return c.projectRoot=r,n}async function Un(e,t){let n=mt(G.datasetHost,G.datasetPath)!==mt(e,t.path),r=++dt,i=t.projectName===t.folderLabel?t.folderLabel:`${t.projectName} / ${t.folderLabel}`,a=t.projectName===t.folderLabel?t.folderLabel:`${t.projectName}-${t.folderLabel}`;G.datasetHost=e,G.datasetPath=t.path,n&&(G.customValRels=null,G.splitPresetId=null,G.splitPresetName=``),(t.detectedTask===`hbb`||t.detectedTask===`obb`||t.detectedTask===`seg`||t.detectedTask===`pose`)&&(G.task=t.detectedTask),t.poseKpts&&(G.poseKpts=[t.poseKpts[0],t.poseKpts[1]]),G.classNames={...t.classNames||{}},!G.iterateFrom&&(!G.name||G.name===pe)&&(pe=a,G.name=a);let s=`${e}::${t.path}`,c=L.get(s),l=c&&c.samples.length>0?c:k(e,t);G.datasetScan=l,c||L.set(s,l),p=`compose`,Xt(),cn(),Q();let u=Object.values(t.classNames||{}),d=u.length?`${u.length} 类 (${u.slice(0,3).join(`, `)}${u.length>3?`…`:``})`:`未匹配类名`,f=t.classNamesSource?` · ${t.classNamesSource}`:``;X(`✨ 已智能匹配：${i} · ${t.detectedTask.toUpperCase()} · ${d}${f}`,`ok`),Z(`happy`,`智能匹配 ${i} (${t.detectedTask.toUpperCase()}) ✨`),Ie(e,t.path,i,l).catch(()=>{}),(!c||!c.samples.length)&&o.scanDataset(e,t.path).then(n=>{L.set(`${e}::${n.path}`,n),L.set(s,n),Ie(e,n.path,i,n).catch(()=>{}),r===dt&&G.datasetHost===e&&(G.datasetPath===t.path||G.datasetPath===n.path)&&(G.datasetScan=n,G.datasetPath=n.path,Object.keys(n.classNames).length>=Object.keys(G.classNames).length&&(G.classNames={...n.classNames}),p===`compose`&&Q())}).catch(()=>{})}function Wn(){let e=At.querySelector(`.rd-sub`),t=At.querySelector(`.rd-host-sel`),r=At.querySelector(`.rd-path-inp`),i=At.querySelector(`.rd-browse`),a=At.querySelector(`.rd-scan-btn`),o=At.querySelector(`.rd-search`),l=Array.from(At.querySelectorAll(`[data-rd-task]`)),u=At.querySelector(`.rd-body`),d=At.querySelector(`.rd-close`),f=At.querySelector(`.rd-cancel`),m=c.projectRoot,h=new Set(s.map(e=>e.name)),g=(m?.host&&h.has(m.host)?m.host:``)||Pe()||s[0]?.name||``;t.innerHTML=s.map(e=>`<option value="${T(e.name)}">${T(e.name)}${e.hostname?` (${T(e.hostname)})`:``}</option>`).join(``),t.value=g;let _=!!(m?.path&&/^\/[A-Za-z]:/.test(m.path));r.value=m?.path?n(m.path,_):``,o.value=``;let v=`all`,y=new Set,b=!1;function x(e){b=e,At.dataset.loading=e?`1`:`0`,a.disabled=e,a.textContent=e?`🛰️ 探测中…`:`🛰️ 立即探测`}function S(e,t){if(v!==`all`&&e.detectedTask!==v)return!1;if(!t)return!0;let n=Object.values(e.classNames||{}).join(` `).toLowerCase();return e.projectKey.toLowerCase().includes(t)||e.folderLabel.toLowerCase().includes(t)||e.relPath.toLowerCase().includes(t)||n.includes(t)||e.detectedTask.toLowerCase().includes(t)}function ee(e){let t=Object.values(e.classNames||{}),n=t.slice(0,5).map(e=>`<span class="rd-cls-tag">${T(e)}</span>`).join(``),r=t.length>5?`<span class="rd-cls-tag">+${t.length-5}</span>`:``,i=e.classNamesSource?`<span class="rd-cls-src" title="自动匹配的类名文件">📄 ${T(e.classNamesSource)}</span>`:``;return`<div class="rd-cls-list">${n||`<span class="rd-cls-tag">未命名</span>`}${r}${i}</div>`}function C(){let t=c.projectRoot;if(t?.path&&t.projects.length){let r=/^\/[A-Za-z]:/.test(t.path),i=t.elapsedMs?` · 耗时 ${(t.elapsedMs/1e3).toFixed(1)}s`:``,a=t.scannedAt?` · 上次探测 ${O(t.scannedAt)}`:``;e.textContent=`${t.host} · ${n(t.path,r)} · ${t.totalProjects??t.projects.length} 项目 / ${t.totalDatasets??0} 数据集${i}${a}`}else e.textContent=`指定存放所有 YOLO 项目的母文件夹，一键探测最新标注目录、任务类型与类名`;if(l.forEach(e=>e.classList.toggle(`active`,e.dataset.rdTask===v)),!t||!t.projects.length){u.innerHTML=`<div class="rd-empty">
					<h4>🛰️ 还没有探测过项目母文件夹</h4>
					<p>在上方选择数据所在主机（如 <code>Shenggu_PC</code>），点击 <b>📂 选目录</b> 指定母文件夹（例如 <code>D:\\SundayLearning</code>），再点 <b>🛰️ 立即探测</b>。</p>
					<p>雷达会自动跳过空模板夹与非数据目录，按最新标注时间排序，并智能匹配 <code>class.txt</code> / <code>classes.txt</code> / 同名 <code>.txt</code> 类名文件与 HBB / OBB / Seg / Pose 任务类型。</p>
				</div>`;return}let r=o.value.trim().toLowerCase(),i=new Map,a=(t.recommendations||[]).filter(e=>S(e,r)),s=[];for(let e of t.projects){let t=e.datasets.filter(e=>S(e,r));if(t.length){s.push({...e,datasets:t});for(let e of t)i.set(e.path,e)}}for(let e of a)i.set(e.path,e);if(!s.length){u.innerHTML=`<div class="rd-empty">
					<h4>🔍 没有匹配 “${T(o.value.trim()||v.toUpperCase())}” 的数据集</h4>
					<p>试试清空关键词或切换回「全部」任务类型，也可以点击上方 <b>🛰️ 立即探测</b> 刷新最新文件夹。</p>
				</div>`;return}let d=a.length?`<section>
						<div class="rd-sec-head">
							<h4>🔥 最新活跃推荐</h4>
							<span>按最近标注时间智能排序 · 点击即填入</span>
						</div>
						<div class="rd-rec-grid">
							${a.slice(0,6).map(e=>{let n=G.datasetHost===t.host&&G.datasetPath===e.path,r=e.detectedTask===`mixed`||e.detectedTask===`unknown`?`hbb`:e.detectedTask;return`<button type="button" class="rd-rec-card ${n?`current`:``}" data-rd-pick="${T(e.path)}">
										<div class="rd-rc-top">
											<span class="rd-rc-proj" title="${T(e.relPath)}">${T(e.projectKey)}</span>
											<span class="rd-rc-fresh">🕒 ${O(e.latestMtime)}</span>
										</div>
										<div class="rd-rc-main">
											<span class="rd-rc-folder">📁 ${T(e.folderLabel)}</span>
											<span class="pill pill-task-${r}">${T(e.detectedTask.toUpperCase())}</span>
										</div>
										<div class="rd-rc-stats">
											<span>🖼️ <b>${e.totalImages}</b> 图（<b>${e.labeledImages}</b> 已标）</span>
											<span>${E(e.totalBytes)}</span>
										</div>
										${ee(e)}
									</button>`}).join(``)}
						</div>
					</section>`:``,f=`<section>
				<div class="rd-sec-head">
					<h4>🗂️ 全部探测到的项目（${s.length} 个项目 · ${s.reduce((e,t)=>e+t.datasets.length,0)} 个标注目录）</h4>
					<span>已自动跳过空模板目录，项目内按最新文件倒序</span>
				</div>
				<div class="rd-proj-list">
					${s.map(e=>{let n=r||y.has(e.projectKey)||e.datasets.length<=4?e.datasets:e.datasets.slice(0,4),i=e.datasets.length-n.length;return`<div class="rd-proj-group">
								<div class="rd-pg-head">
									<div class="rd-pg-title"><span>📦 ${T(e.projectKey)}</span></div>
									<div class="rd-pg-meta">
										<span>${e.datasets.length} 个目录 · ${e.totalImages} 图</span>
										<span>最新 ${O(e.latestMtime)}</span>
									</div>
								</div>
								<div class="rd-ds-rows">
									${n.map(e=>{let n=G.datasetHost===t.host&&G.datasetPath===e.path,r=e.detectedTask===`mixed`||e.detectedTask===`unknown`?`hbb`:e.detectedTask;return`<div class="rd-ds-row ${n?`current`:``}" role="button" tabindex="0" data-rd-pick="${T(e.path)}">
												<div class="rd-ds-left">
													<div class="rd-ds-line1">
														<b>📁 ${T(e.folderLabel)}</b>
														<span class="pill pill-task-${r}">${T(e.detectedTask.toUpperCase())}</span>
														<span class="rd-ds-rel" title="${T(e.relPath)}">${T(e.relPath)}</span>
													</div>
													<div class="rd-ds-line2">
														<span>🖼️ ${e.totalImages} 图（${e.labeledImages} 已标 · ${E(e.totalBytes)}）</span>
														${ee(e)}
													</div>
												</div>
												<div class="rd-ds-right">
													<span class="rd-rc-fresh">${O(e.latestMtime)}</span>
													<button type="button" class="ys-btn ${n?`soft`:`primary`} xs" data-rd-pick="${T(e.path)}">${n?`✓ 当前`:`选用`}</button>
												</div>
											</div>`}).join(``)}
								</div>
								${i>0?`<button type="button" class="rd-pg-more" data-rd-expand="${T(e.projectKey)}">展开其余 ${i} 个标注目录 ▼</button>`:``}
							</div>`}).join(``)}
				</div>
			</section>`;u.innerHTML=d+f,u.querySelectorAll(`[data-rd-pick]`).forEach(e=>{e.addEventListener(`click`,n=>{n.stopPropagation();let r=i.get(e.dataset.rdPick);r&&(At.close(),Un(t.host,r))})}),u.querySelectorAll(`[data-rd-expand]`).forEach(e=>{e.addEventListener(`click`,()=>{y.add(e.dataset.rdExpand),C()})})}async function te(){let e=t.value.trim(),i=r.value.trim();if(!e)return X(`请先选择母文件夹所在的 SSH 主机`,`err`);if(!i)return X(`请先填写或选择母文件夹路径`,`err`);if(!b){x(!0),Z(`busy`,`正在高速扫描 ${e} 母文件夹…`);try{let t=await Hn(e,i),a=/^\/[A-Za-z]:/.test(t.rootPath);r.value=n(t.rootPath,a),y.clear(),C(),p===`compose`?Q():p===`nodes`&&$(),Z(`happy`,`扫描完成！发现 ${t.totalProjects} 个项目 · ${t.totalDatasets} 个标注目录`),X(`🛰️ 探测完成（${(t.elapsedMs/1e3).toFixed(1)}s）：${t.totalProjects} 个项目 / ${t.totalDatasets} 个数据集`,`ok`)}catch(e){Z(`err`,`项目雷达扫描失败`),X(e instanceof Error?e.message:String(e),`err`)}finally{x(!1)}}}i.onclick=()=>{let e=t.value||Pe();Gn({title:`🛰️ 选择项目母文件夹（存放多个 YOLO 项目的根目录）`,host:e,initialPath:r.value.trim()||R.lastPaths[e]||``,allowHostSwitch:!0,asDatasetHost:!0,onSelect:(e,i)=>{t.value=e;let a=/^\/[A-Za-z]:/.test(i);r.value=n(i,a),te()}})},a.onclick=()=>te(),r.onkeydown=e=>{e.key===`Enter`&&(e.preventDefault(),te())},o.oninput=()=>C(),l.forEach(e=>{e.onclick=()=>{v=e.dataset.rdTask||`all`,C()}}),d.onclick=()=>At.close(),f.onclick=()=>At.close(),x(!1),C(),At.showModal()}async function Gn(r){let a=r.mode===`file`,c=J.querySelector(`.fp-title`),l=J.querySelector(`.fp-host-sel`),u=J.querySelector(`.fp-back`),d=J.querySelector(`.fp-fwd`),f=J.querySelector(`.fp-up`),p=J.querySelector(`.fp-refresh`),m=J.querySelector(`.fp-star`),h=J.querySelector(`.fp-close`),g=J.querySelector(`.fp-cancel`),_=J.querySelector(`.fp-ok`),v=J.querySelector(`.fp-bookmarks`),y=J.querySelector(`.fp-places`),b=J.querySelector(`.fp-recent`),S=J.querySelector(`.fp-crumbs`),ee=J.querySelector(`.fp-path-form`),C=J.querySelector(`.fp-path`),te=J.querySelector(`.fp-path-cancel`),ne=J.querySelector(`.fp-edit-path`),re=J.querySelector(`.fp-filter`),w=J.querySelector(`.fp-list`),ie=J.querySelector(`.fp-dir-meta`),ae=J.querySelector(`.fp-sel-path`);c.textContent=r.title,re.placeholder=a?`🔍 筛选目录或文件…`:`🔍 筛选文件夹…`,l.innerHTML=s.map(e=>`<option value="${T(e.name)}">${T(e.name)}${e.hostname?` (${T(e.hostname)})`:``}</option>`).join(``);let D=r.host||Pe()||s[0]?.name||``;l.value=D,l.disabled=r.allowHostSwitch===!1;let O=!1,k=`/`,A=``,j=[],M=null,oe=!1,se=!r.fileFilter,ce=[],N=-1,le=0,P=/\.(jpg|jpeg|png|bmp|webp|tif|tiff)$/i;function ue(e){J.dataset.loading=e?`1`:`0`}function F(){return a?oe&&M?M:``:M||A}function de(){let e=F();ae.textContent=e?`${D} · ${n(e,O)}`:a?`请先点选一个目标文件`:`—`,_.textContent=a?`✓ 选用此文件`:M?`✓ 选用选中文件夹`:`✓ 选用当前目录`,_.disabled=!e,u.disabled=N<=0,d.disabled=N<0||N>=ce.length-1;let t=!!(A&&R.bookmarks.some(e=>e.host===D&&e.path===A));m.classList.toggle(`starred`,t),m.textContent=t?`★ 已收藏`:`☆ 收藏`}function I(){R.bookmarks.length?(v.innerHTML=R.bookmarks.map((e,t)=>`<div class="fp-side-row ${e.host===D&&e.path===A?`active`:``}">
							<button type="button" class="fp-side-btn" data-bm="${t}" title="${T(e.host)} · ${T(e.path)}">
								<i>⭐</i><span>${T(e.label)}</span><small>${T(e.host)}</small>
							</button>
							<button type="button" class="fp-side-del" data-bm-del="${t}" title="取消收藏">×</button>
						</div>`).join(``),v.querySelectorAll(`[data-bm]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=R.bookmarks[Number(e.dataset.bm)];t&&(t.host===D?L(t.path,!0):me(t.host,t.path))})}),v.querySelectorAll(`[data-bm-del]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),R.bookmarks.splice(Number(e.dataset.bmDel),1),Ne(!0),I(),de()})})):v.innerHTML=`<div class="fp-side-empty">点右上「☆ 收藏」钉住常用目录</div>`;let e=[{icon:`🏠`,label:`家目录`,path:k}];if(O)for(let t of[`C`,`D`,`E`,`F`])e.push({icon:`💽`,label:`${t}: 盘`,path:`/${t}:/`});else e.push({icon:`🗂️`,label:`根目录 /`,path:`/`});y.innerHTML=e.map(e=>`<div class="fp-side-row ${A.replace(/\/+$/,``)===e.path.replace(/\/+$/,``)?`active`:``}">
						<button type="button" class="fp-side-btn" data-place="${T(e.path)}"><i>${e.icon}</i><span>${T(e.label)}</span></button>
					</div>`).join(``),y.querySelectorAll(`[data-place]`).forEach(e=>{e.addEventListener(`click`,()=>L(e.dataset.place,!0))});let t=Object.entries(R.lastPaths).filter(([,e])=>!!e).slice(0,6);t.length?(b.innerHTML=t.map(([e,t])=>{let n=t.replace(/\/+$/,``).split(`/`).pop()||t;return`<div class="fp-side-row ${e===D&&t===A?`active`:``}">
							<button type="button" class="fp-side-btn" data-rec-h="${T(e)}" data-rec-p="${T(t)}" title="${T(e)} · ${T(t)}">
								<i>🕒</i><span>${T(n)}</span><small>${T(e)}</small>
							</button>
						</div>`}).join(``),b.querySelectorAll(`[data-rec-h]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.recH,n=e.dataset.recP;t===D?L(n,!0):me(t,n)})})):b.innerHTML=`<div class="fp-side-empty">浏览后自动记住</div>`}function fe(){let e=A.replace(/\/+$/,``),t=[];if(O&&/^\/[A-Za-z]:/.test(A)){let n=e.split(`/`).filter(Boolean),r=``;for(let e=0;e<n.length;e++)r+=`/`+n[e],t.push({label:e===0?`${n[e]}\\`:n[e],path:e===0?`${r}/`:r})}else{t.push({label:`/`,path:`/`});let n=e.split(`/`).filter(Boolean),r=``;for(let e of n)r+=`/`+e,t.push({label:e,path:r})}S.innerHTML=t.map((e,n)=>`${n>0?`<span class="fp-crumb-sep">›</span>`:``}<button type="button" class="fp-crumb ${n===t.length-1?`last`:``}" data-cp="${T(e.path)}">${T(e.label)}</button>`).join(``),S.scrollLeft=S.scrollWidth,S.querySelectorAll(`.fp-crumb`).forEach(e=>{e.addEventListener(`click`,()=>L(e.dataset.cp,!0))})}function pe(){let e=re.value.trim().toLowerCase(),n=j.filter(t=>(t.type===`dir`||t.type===`dir-link`)&&(!e||t.name.toLowerCase().includes(e))),i=j.filter(e=>e.type===`dir`||e.type===`dir-link`),o=j.filter(e=>e.type!==`dir`&&e.type!==`dir-link`),s=a?o.filter(t=>e&&!t.name.toLowerCase().includes(e)?!1:!se&&r.fileFilter&&!e?r.fileFilter.test(t.name):!0):[],c=a&&!se&&r.fileFilter&&!e?Math.max(0,o.length-s.length):0,l=o.filter(e=>P.test(e.name)).length,u=o.filter(e=>/\.txt$/i.test(e.name)).length;if(!n.length&&!s.length)w.innerHTML=`<div class="fp-empty">${e?`没有名称包含 “${T(e)}” 的项目`:a?c?`当前目录没有匹配筛选的文件（另有 <b>${c}</b> 个其它文件，可点下方「显示全部」）`:`此目录下没有子文件夹或可选文件`:l||u?`这里已是底层数据目录（含 <b>${l}</b> 张图片、<b>${u}</b> 个 .txt）<br/>直接点右下角 <b>✓ 选用当前目录</b> 即可！`:`此目录下没有子文件夹`}</div>`;else{let e=n.map((e,n)=>{let r=t(A,e.name),i=!oe&&M===r?`selected`:``;return`<div class="fp-item ${i}" style="--i:${Math.min(n,16)}" role="option" aria-selected="${i?`true`:`false`}" data-full="${T(r)}" data-kind="dir">
							<div class="fp-item-name"><i>📁</i><span>${T(e.name)}</span></div>
							<div class="fp-item-acts">
								<button type="button" class="ys-btn soft xs" data-fp-open="${T(r)}">进入</button>
								${a?``:`<button type="button" class="ys-btn primary xs" data-fp-pick="${T(r)}">✓ 选用</button>`}
							</div>
						</div>`}).join(``),r=s.map((e,r)=>{let i=t(A,e.name),a=oe&&M===i?`selected`:``,o=/python/i.test(e.name)?`🐍`:/\.(pt|onnx|engine)$/i.test(e.name)?`📦`:`📄`;return`<div class="fp-item is-file ${a}" style="--i:${Math.min(n.length+r,20)}" role="option" aria-selected="${a?`true`:`false`}" data-full="${T(i)}" data-kind="file">
							<div class="fp-item-name"><i>${o}</i><span class="mono">${T(e.name)}</span>${e.size?`<small class="fp-fsize">${E(e.size)}</small>`:``}</div>
							<div class="fp-item-acts">
								<button type="button" class="ys-btn primary xs" data-fp-pick="${T(i)}">✓ 选用</button>
							</div>
						</div>`}).join(``);w.innerHTML=e+r,w.querySelectorAll(`.fp-item`).forEach(e=>{let t=e.dataset.full,n=e.dataset.kind===`file`;e.addEventListener(`click`,e=>{e.target.closest(`button`)||(M===t&&oe===n?(M=null,oe=!1):(M=t,oe=n),w.querySelectorAll(`.fp-item`).forEach(e=>{let t=e.dataset.full===M&&e.dataset.kind===`file`===oe;e.classList.toggle(`selected`,t),e.setAttribute(`aria-selected`,t?`true`:`false`)}),de())}),e.addEventListener(`dblclick`,()=>{n?he(t):L(t,!0)})}),w.querySelectorAll(`[data-fp-open]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),L(e.dataset.fpOpen,!0)})}),w.querySelectorAll(`[data-fp-pick]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),he(e.dataset.fpPick)})})}let d=a&&r.fileFilter?`<button type="button" class="fp-meta-toggle">${se?`仅看匹配文件`:`显示全部文件 (${o.length})`}</button>`:``;ie.innerHTML=`<span>本层：<b>${i.length}</b> 个文件夹${l?` · <b>${l}</b> 张图片`:``}${u?` · <b>${u}</b> 个 .txt`:``}${o.length&&!l&&!u?` · <b>${o.length}</b> 个文件`:``} ${d}</span><span>${a?`双击文件夹进入 · 双击文件选用`:`单击高亮 · 双击进入`}</span>`,ie.querySelector(`.fp-meta-toggle`)?.addEventListener(`click`,()=>{se=!se,pe()})}async function L(e,t,n=!1,i=!1){let a=++le,s=`${D}::${e}`;ue(!0);try{let i=!n&&ge.has(s)?ge.get(s):await o.listDir(D,e);if(a!==le)return!1;if(ge.set(s,i),ge.size>40){let e=ge.keys().next().value;e&&ge.delete(e)}return A=e,j=i,M=null,oe=!1,re.value=``,ee.hidden=!0,S.hidden=!1,t&&(ce=ce.slice(0,N+1),ce[ce.length-1]!==e&&(ce.push(e),N=ce.length-1)),R.lastPaths[D]=e,r.asDatasetHost&&(R.datasetHost=D),x.set(R),fe(),pe(),I(),de(),w.scrollTop=0,!0}catch(e){return a===le&&(i||(X(e instanceof Error?e.message:String(e),`err`),A||(w.innerHTML=`<div class="fp-err">${T(e instanceof Error?e.message:String(e))}</div>`))),!1}finally{a===le&&ue(!1)}}async function me(t,n){D=t,l.value=t,ce=[],N=-1,M=null,oe=!1,ue(!0);try{let r=_e.get(t);r||(r=await o.connect(t),_e.set(t,r)),O=r.windows,k=r.home;let a=n?e(n,O):R.lastPaths[t]?e(R.lastPaths[t],O):k,s=await L(a,!0,!1,a!==k);if(!s&&a!==k){let e=i(a);e&&e!==a&&(s=await L(e,!0,!1,e!==k))}!s&&a!==k&&await L(k,!0)}catch(e){ue(!1),w.innerHTML=`<div class="fp-err">无法连接 ${T(t)}：${T(e instanceof Error?e.message:String(e))}</div>`}}function he(e){if(!e)return;Fe(D,i(e)||e,!!r.asDatasetHost),J.close();let t=r.nativePathResult?n(e,O):e;r.onSelect(D,t)}l.onchange=()=>me(l.value),u.onclick=()=>{N>0&&(N--,L(ce[N],!1))},d.onclick=()=>{N<ce.length-1&&(N++,L(ce[N],!1))},f.onclick=()=>A&&L(i(A),!0),p.onclick=()=>A&&L(A,!1,!0),m.onclick=()=>{if(!A)return;let e=R.bookmarks.findIndex(e=>e.host===D&&e.path===A);if(e>=0)R.bookmarks.splice(e,1),X(`已取消收藏该目录`,`info`);else{let e=A.replace(/\/+$/,``).split(`/`).pop()||A;R.bookmarks.unshift({host:D,path:A,label:e}),X(`已收藏目录「${e}」到左侧快捷栏`,`ok`)}Ne(!0),I(),de()},ne.onclick=()=>{C.value=n(A,O),S.hidden=!0,ee.hidden=!1,C.focus(),C.select()},te.onclick=()=>{ee.hidden=!0,S.hidden=!1},ee.onsubmit=t=>{t.preventDefault();let n=C.value.trim();n&&L(e(n,O),!0)},re.oninput=()=>pe(),_.onclick=()=>he(F()),h.onclick=()=>J.close(),g.onclick=()=>J.close();let ve=e=>{J.open&&document.activeElement!==C&&document.activeElement!==re&&(e.key===`Enter`&&M?(e.preventDefault(),oe?he(M):L(M,!0)):e.key===`Backspace`&&A&&(e.preventDefault(),L(i(A),!0)))};window.addEventListener(`keydown`,ve),J.onclose=()=>{window.removeEventListener(`keydown`,ve),Ne(!0)},w.innerHTML=`<div class="fp-empty">正在读取 ${T(D||`远程主机`)} 目录…</div>`,ie.innerHTML=``,ae.textContent=`—`,J.showModal(),I(),D?me(D,r.initialPath):w.innerHTML=`<div class="fp-err">请先在上方选择一台 SSH 主机</div>`}async function Kn(e,t){let n=`${e}::${t}`,r=he.get(n);if(r)return r;let{url:i,revoke:a}=await o.rawImageUrl(e,t);try{let e=await new Promise((e,t)=>{let n=new Image;n.onload=()=>{let t=Math.min(1,260/Math.max(n.naturalWidth||1,n.naturalHeight||1)),r=Math.max(1,Math.round((n.naturalWidth||1)*t)),a=Math.max(1,Math.round((n.naturalHeight||1)*t)),o=document.createElement(`canvas`);o.width=r,o.height=a;let s=o.getContext(`2d`);s?(s.drawImage(n,0,0,r,a),e(o.toDataURL(`image/jpeg`,.72))):e(i)},n.onerror=()=>t(Error(`decode failed`)),n.src=i});if(he.size>240){let e=he.keys().next().value;e&&he.delete(e)}return he.set(n,e),e}finally{a()}}async function qn(e){let t=e.mode===`train_split`,n=Y.querySelector(`.sp-title`),r=Y.querySelector(`.sp-ds-meta`),i=Y.querySelector(`.sp-saved-sel`),a=Y.querySelector(`.sp-del-saved`),s=Y.querySelector(`.sp-close`),l=Y.querySelector(`.sp-search`),u=Y.querySelector(`.sp-cls-filter`),d=Y.querySelector(`.sp-diff-filter`),f=Y.querySelector(`.sp-sort-sel`),p=Array.from(Y.querySelectorAll(`[data-sp-bucket]`)),m=Array.from(Y.querySelectorAll(`[data-sp-view]`)),h=Y.querySelector(`.sp-prefill-diff`),g=Y.querySelector(`.sp-prefill-random`),_=Y.querySelector(`.sp-sel-filtered`),v=Y.querySelector(`.sp-unsel-filtered`),y=Y.querySelector(`.sp-clear-val`),b=Y.querySelector(`.sp-summary-txt`),x=Y.querySelector(`.sp-cls-breakdown`),S=Y.querySelector(`.sp-grid`),ee=Y.querySelector(`.sp-prev-page`),C=Y.querySelector(`.sp-next-page`),te=Y.querySelector(`.sp-page-info`),ne=Y.querySelector(`.sp-name-inp`),re=Y.querySelector(`.sp-note-inp`),w=Y.querySelector(`.sp-save-btn`),ie=Y.querySelector(`.sp-cancel`),E=Y.querySelector(`.sp-apply-btn`),ae=`${Math.round((e.trainRatio??.8)*100)}/${Math.round((1-(e.trainRatio??.8))*100)}`;n.textContent=t?`🎯 自定义训练 / 验证集划分`:`🖼️ 选择统一评测验证集图片`,r.textContent=`${e.host}:${e.path}`,h.textContent=t?`🧠 ${ae} 三档均衡预填`:`🧠 三档均衡抽 30 张`,g.textContent=t?`🎲 ${ae} 随机预填`:`🎲 随机抽 30 张`,_.textContent=t?`✅ 当前筛选→验证`:`✅ 全选当前筛选`,v.textContent=t?`↩️ 当前筛选→训练`:`↩️ 取消当前筛选`,p.forEach(e=>{e.dataset.spBucket===`val`&&(e.textContent=t?`🎯 验证集`:`✅ 已选评测`),e.dataset.spBucket===`train`&&(e.textContent=t?`🏋️ 训练集`:`未选图片`)});let D=[],O={...e.classNames||{}},k=new Set(e.initialValRels||[]),A=e.initialSplitId??null,j=``,M=`all`,oe=`grid`,se=`all`,ce=`all`,N=`name`,le=``,P=1,ue=-1,F=0;l.value=``,d.value=`all`,f.value=`name`,ne.value=``,re.value=``;let de=e=>e===`hard`?{icon:`🔴`,label:`困难`,cls:`hard`}:e===`medium`?{icon:`🟡`,label:`中等`,cls:`medium`}:{icon:`🟢`,label:`简单`,cls:`easy`},I=()=>{let t=ht(e.host,e.path);i.innerHTML=`<option value="">📌 已保存划分（${t.length} 份）…</option>`+t.map(e=>`<option value="${T(e.id)}" ${e.id===A?`selected`:``}>${T(e.name)}（${e.valCount} 张）</option>`).join(``);let n=t.find(e=>e.id===A);a.hidden=!n,n&&(j=n.name,ne.value.trim()||(ne.value=n.name),!re.value.trim()&&n.note&&(re.value=n.note))},fe=()=>{let e=le.trim().toLowerCase(),t=D.filter(t=>{let n=k.has(t.rel);if(M===`val`&&!n||M===`train`&&n||ce!==`all`&&(t.difficulty||`easy`)!==ce)return!1;if(se===`bg`){if(t.classes.length>0)return!1}else if(se!==`all`){let e=Number(se);if(!t.classes.includes(e))return!1}return!(e&&!t.rel.toLowerCase().includes(e)&&!t.name.toLowerCase().includes(e))});return N===`hard_first`?t.sort((e,t)=>(t.difficultyScore??0)-(e.difficultyScore??0)||t.objects-e.objects):N===`easy_first`?t.sort((e,t)=>(e.difficultyScore??0)-(t.difficultyScore??0)||e.objects-t.objects):N===`objects_desc`?t.sort((e,t)=>t.objects-e.objects||(t.difficultyScore??0)-(e.difficultyScore??0)):N===`overlap_desc`&&t.sort((e,t)=>(t.overlapRatio??0)-(e.overlapRatio??0)||(t.maxIou??0)-(e.maxIou??0)),t},pe=()=>{let e=D.length,n=D.reduce((e,t)=>e+ +!!k.has(t.rel),0),r=e-n,i=e?(r/e*100).toFixed(1):`0.0`,a=e?(n/e*100).toFixed(1):`0.0`;t?(b.innerHTML=`<span>共 <b>${e}</b> 张</span><span>🏋️ 训练集 <b>${r}</b> (${i}%)</span><span style="color:var(--ys-pink);">🎯 验证集 <b>${n}</b> (${a}%)</span>`,E.textContent=n>0?`✅ 应用自定义划分 (${n} 验 / ${r} 训)`:`↩️ 切回默认随机划分`):(b.innerHTML=`<span>共 <b>${e}</b> 张</span><span style="color:var(--ys-pink);">✅ 已选评测验证图 <b>${n}</b> 张 (${a}%)</span>`,E.textContent=`✅ 使用已选 ${n} 张图评测`);let o={easy:[0,0],medium:[0,0],hard:[0,0]},s=new Map,c=0,l=0;for(let e of D){let t=k.has(e.rel),n=e.difficulty||`easy`;if(t?o[n][1]++:o[n][0]++,!e.classes.length)t?l++:c++;else for(let n of e.classes){let e=s.get(n)??[0,0];t?e[1]++:e[0]++,s.set(n,e)}}let u=[];if(D.some(e=>typeof e.difficultyScore==`number`))for(let e of[`easy`,`medium`,`hard`]){let[n,r]=o[e];if(n+r===0)continue;let i=de(e);u.push(`<span class="sp-cls-pill tier-${i.cls}" title="${i.label}档样本分布">${i.icon} ${i.label}: ${t?`${n}训/${r}验`:`${r}/${n+r}`}</span>`)}for(let e of Array.from(s.keys()).sort((e,t)=>e-t)){let[r,i]=s.get(e),a=O[String(e)]||`class_${e}`,o=t?n>0&&(r===0||i===0):!1;u.push(`<span class="sp-cls-pill ${o?`warn`:``}" title="${o?`该类别在训练集或验证集中为 0 张`:``}">${T(a)}: ${t?`${r}训/${i}验`:`${i}/${r+i}`}</span>`)}c+l>0&&u.push(`<span class="sp-cls-pill">背景图: ${t?`${c}训/${l}验`:`${l}/${c+l}`}</span>`),x.innerHTML=u.slice(0,12).join(``),p.forEach(i=>{i.classList.toggle(`active`,i.dataset.spBucket===M),i.dataset.spBucket===`all`&&(i.textContent=`全部 (${e})`),i.dataset.spBucket===`val`&&(i.textContent=`${t?`🎯 验证集`:`✅ 已选`} (${n})`),i.dataset.spBucket===`train`&&(i.textContent=`${t?`🏋️ 训练集`:`未选`} (${r})`)})},L=()=>{F++;let n=F,r=fe(),i=Math.max(1,Math.ceil(r.length/36));P>i&&(P=i),P<1&&(P=1);let a=(P-1)*36,o=r.slice(a,a+36);if(te.textContent=`${P} / ${i}（${r.length} 张）`,ee.disabled=P<=1,C.disabled=P>=i,S.classList.toggle(`list-mode`,oe===`list`),!o.length)S.innerHTML=`<div class="ds-placeholder" style="grid-column:1/-1;">当前筛选条件下没有匹配的图片</div>`;else if(S.innerHTML=o.map((n,r)=>{let i=k.has(n.rel),o=a+r,s=n.classes.length?n.classes.slice(0,2).map(e=>O[String(e)]||`#${e}`).join(`, `)+(n.classes.length>2?`…`:``):`背景图`,c=t?i?`🎯 验证`:`🏋️ 训练`:i?`✅ 已选`:`未选`,l=he.get(`${e.host}::${n.imagePath}`),u=de(n.difficulty),d=typeof n.difficultyScore==`number`?` ${Math.round(n.difficultyScore)}`:``,f=n.difficultyReason?`${u.label} (${n.difficultyScore??0}分)：${n.difficultyReason}`:u.label,p=n.difficultyReason||`${n.objects} 框${n.origSplit?` · 原${n.origSplit}`:``}`;return`<div class="sp-card ${i?`is-val`:``}" data-sp-rel="${T(n.rel)}" data-sp-idx="${o}" title="${T(f)}">
						${oe===`grid`?`<div class="sp-thumb-wrap" data-sp-thumb="${T(n.imagePath)}">
										${l?`<img src="${l}" alt="${T(n.name)}" />`:`<span class="sp-thumb-ph">加载中…</span>`}
										<span class="sp-role-badge">${c}</span>
										<span class="sp-diff-badge ${u.cls}">${u.icon}${u.label}${d}</span>
										<button type="button" class="sp-zoom-btn" data-sp-zoom="${T(n.rel)}" title="大图 + 标注框预览">🔍</button>
									</div>`:`<span class="sp-list-badge">${c}</span><span class="sp-diff-badge inline ${u.cls}">${u.icon}${u.label}${d}</span>`}
						<div class="sp-card-meta">
							<div class="sp-card-name" title="${T(n.rel)}">${T(n.rel)}</div>
							<div class="sp-card-sub">
								<span>${T(s)}</span>
								<span title="${T(p)}">${T(p)}</span>
							</div>
						</div>
						${oe===`list`?`<button type="button" class="sp-list-zoom" data-sp-zoom="${T(n.rel)}" title="大图 + 标注框预览">🔍</button>`:``}
					</div>`}).join(``),S.querySelectorAll(`.sp-card`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target.closest(`[data-sp-zoom]`))return;let n=e.dataset.spRel,i=Number(e.dataset.spIdx),a=!k.has(n);if(t.shiftKey&&ue>=0&&ue<r.length){let e=Math.min(ue,i),t=Math.max(ue,i);for(let n=e;n<=t;n++)a?k.add(r[n].rel):k.delete(r[n].rel)}else a?k.add(n):k.delete(n);ue=i,A=null,I(),pe(),L()})}),S.querySelectorAll(`[data-sp-zoom]`).forEach(t=>{t.addEventListener(`click`,n=>{n.stopPropagation();let r=t.dataset.spZoom,i=D.find(e=>e.rel===r);i&&Jn({host:e.host,path:e.path,windows:!1,layout:`flat`,totalImages:1,labeledImages:+!!i.labelPath,backgroundImages:+!i.labelPath,emptyLabelFiles:0,orphanLabels:0,totalBytes:i.size,detectedTask:e.task,colHist:{},poseKpts:e.poseKpts??null,classCounts:{},classNames:O,classNamesSource:``,warnings:[],samples:[{name:i.rel,imagePath:i.imagePath,labelPath:i.labelPath,size:i.size,objects:i.objects,classes:i.classes}]},O)})}),oe===`grid`){let t=o.filter(t=>!he.has(`${e.host}::${t.imagePath}`)),r=0,i=async()=>{for(;r<t.length;){if(n!==F||!Y.open)return;let i=t[r++];try{let t=await Kn(e.host,i.imagePath);if(n!==F||!Y.open)return;let r=S.querySelector(`.sp-thumb-wrap[data-sp-thumb="${CSS.escape(i.imagePath)}"]`);if(r){let e=r.querySelector(`.sp-thumb-ph`);if(e){let n=document.createElement(`img`);n.src=t,n.alt=i.name,e.replaceWith(n)}}}catch{if(n!==F)return;let e=S.querySelector(`.sp-thumb-wrap[data-sp-thumb="${CSS.escape(i.imagePath)}"]`)?.querySelector(`.sp-thumb-ph`);e&&(e.textContent=`预览失败`)}}};for(let e=0;e<Math.min(4,t.length);e++)i()}};i.onchange=()=>{let t=i.value;if(!t){A=null,j=``,a.hidden=!0;return}let n=ht(e.host,e.path).find(e=>e.id===t);n&&(A=n.id,j=n.name,k=new Set(n.valRels),ne.value=n.name,re.value=n.note||``,a.hidden=!1,pe(),L(),X(`已载入划分「${n.name}」（${n.valRels.length} 张验证集）`,`ok`))},a.onclick=async()=>{if(!A)return;let t=ht(e.host,e.path).find(e=>e.id===A);if(t&&confirm(`确定删除已保存的划分「${t.name}」？`))try{await o.deleteDatasetSplit(t.id),c.datasetSplits=(c.datasetSplits||[]).filter(e=>e.id!==t.id),A=null,j=``,I(),X(`已删除划分「${t.name}」`,`info`)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}},l.oninput=()=>{le=l.value,P=1,ue=-1,L()},u.onchange=()=>{se=u.value,P=1,ue=-1,L()},d.onchange=()=>{ce=d.value,P=1,ue=-1,L()},f.onchange=()=>{N=f.value,P=1,ue=-1,L()},p.forEach(e=>{e.onclick=()=>{M=e.dataset.spBucket,P=1,ue=-1,pe(),L()}}),m.forEach(e=>{e.onclick=()=>{oe=e.dataset.spView,m.forEach(e=>e.classList.toggle(`active`,e.dataset.spView===oe)),L()}}),h.onclick=()=>{if(!D.length)return;let n=t?Math.max(.02,Math.min(.5,1-(e.trainRatio??.8))):Math.min(1,30/Math.max(1,D.length)),r=new Set,i=new Map;for(let e of D){let t=e.objects<=0?`bg`:e.difficulty||`easy`,n=i.get(t)??[];n.push(e),i.set(t,n)}for(let e of[`hard`,`medium`,`easy`,`bg`]){let a=i.get(e);if(!a||!a.length)continue;let o=a.length===1?+!t:Math.max(1,Math.min(a.length-+!!t,Math.round(a.length*n))),s=new Map;for(let e of a){let t=e.classes.length?Math.min(...e.classes):-1,n=s.get(t)??[];n.push(e),s.set(t,n)}let c=[];for(let e of s.values()){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}c.push(t)}c.sort((e,t)=>e.length-t.length);let l=0,u=0;for(;l<o&&u<a.length;){let e=!1;for(let t of c){if(l>=o)break;let n=t.pop();n&&(r.add(n.rel),l++,e=!0)}if(!e)break;u++}}t&&r.size>=D.length&&D.length>1&&r.delete(D[0].rel),k=r,A=null,I(),pe(),L(),X(`已按简单/中等/困难三档严格均衡预填 ${k.size} 张验证图 ✨`,`ok`)},g.onclick=()=>{if(!D.length)return;let n=new Map;for(let e of D){let t=e.classes.length?Math.min(...e.classes):-1,r=n.get(t)??[];r.push(e),n.set(t,r)}let r=new Set,i=t?Math.max(.02,Math.min(.5,1-(e.trainRatio??.8))):Math.min(1,30/Math.max(1,D.length));for(let e of n.values()){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}let n=Math.max(+(e.length>=2),Math.round(e.length*i));for(let e=0;e<Math.min(n,t.length);e++)r.add(t[e].rel)}t&&r.size>=D.length&&D.length>1&&r.delete(D[0].rel),k=r,A=null,I(),pe(),L(),X(`已分层随机预填 ${k.size} 张验证图，现在可自由增删微调 ✨`,`ok`)},_.onclick=()=>{for(let e of fe())k.add(e.rel);A=null,I(),pe(),L()},v.onclick=()=>{for(let e of fe())k.delete(e.rel);A=null,I(),pe(),L()},y.onclick=()=>{k.clear(),A=null,I(),pe(),L()},ee.onclick=()=>{P>1&&(P--,L())},C.onclick=()=>{P++,L()},w.onclick=async()=>{let t=D.filter(e=>k.has(e.rel)).map(e=>e.rel);if(!t.length)return X(`请至少选择 1 张图片作为验证集再保存`,`err`);let n=ne.value.trim();if(!n)return ne.focus(),X(`请先填写划分名称（如「核心难例验证集」）`,`err`);let r=ht(e.host,e.path).find(e=>e.id===A&&e.name===n);w.disabled=!0;try{let i=await o.saveDatasetSplit({id:r?.id,name:n,note:re.value.trim(),datasetHost:e.host,datasetPath:e.path,valRels:t,totalImages:D.length}),a=(c.datasetSplits||[]).filter(e=>e.id!==i.id);c.datasetSplits=[i,...a],A=i.id,j=i.name,I(),X(`已保存划分「${i.name}」（${i.valCount} 张验证集），训练与统一评测均可直接选用 ✓`,`ok`)}catch(e){X(e instanceof Error?e.message:String(e),`err`)}finally{w.disabled=!1}};let ge=()=>{F++,Y.close()};s.onclick=ge,ie.onclick=ge,E.onclick=()=>{let n=D.filter(e=>k.has(e.rel)).map(e=>e.rel);if(t&&n.length>0&&n.length>=D.length)return X(`不能把全部图片都分给验证集，请至少保留 1 张训练集图片`,`err`);if(!t&&!n.length)return X(`请至少勾选 1 张评测验证图片`,`err`);let r=j||ne.value.trim();ge(),e.onApply({valRels:n,splitId:A,splitName:r})},S.innerHTML=`<div class="ds-placeholder" style="grid-column:1/-1;">⏳ 正在读取 ${T(e.host)}:${T(e.path)} 下的全部图片列表…</div>`,b.textContent=`正在加载数据集图片列表…`,x.innerHTML=``,I(),Y.showModal();try{let t=`${mt(e.host,e.path)}::${e.task||``}`,n=me.get(t),[r,i]=await Promise.all([n?Promise.resolve(n):o.listDatasetImages(e.host,e.path,e.task),o.listDatasetSplits().catch(()=>c.datasetSplits||[])]);if(n=r,me.set(t,n),me.size>6){let e=me.keys().next().value;e&&me.delete(e)}c.datasetSplits=i,D=n.items||[],O={...n.classNames||{},...e.classNames||{}};let a=n.difficultySummary,s=a?.easy??D.filter(e=>(e.difficulty||`easy`)===`easy`).length,l=a?.medium??D.filter(e=>e.difficulty===`medium`).length,f=a?.hard??D.filter(e=>e.difficulty===`hard`).length;d.innerHTML=`<option value="all">🧠 全部难度 (${D.length})</option><option value="hard">🔴 困难 (${f})</option><option value="medium">🟡 中等 (${l})</option><option value="easy">🟢 简单 (${s})</option>`;let p=new Set;for(let e of D)for(let t of e.classes)p.add(t);let m=Array.from(p).sort((e,t)=>e-t);u.innerHTML=`<option value="all">🏷️ 全部类别 (${D.length})</option><option value="bg">仅无标注背景图</option>`+m.map(e=>`<option value="${e}">${e}: ${T(O[String(e)]||`class_${e}`)}</option>`).join(``),I(),pe(),L()}catch(e){S.innerHTML=`<div class="ds-placeholder" style="grid-column:1/-1;color:var(--ys-err);">读取数据集图片失败：${T(e instanceof Error?e.message:String(e))}</div>`}}function Jn(e,t){let n=e??G.datasetScan,r=t??G.classNames;if(!n||!n.samples.length)return;let i=0,a=null,s=n.detectedTask===`hbb`||n.detectedTask===`obb`||n.detectedTask===`seg`||n.detectedTask===`pose`?n.detectedTask:G.task,c=jt.querySelector(`.pv-canvas`),l=jt.querySelector(`.pv-info`),u=jt.querySelector(`.pv-prev`),d=jt.querySelector(`.pv-next`),f=jt.querySelector(`.pv-filter`);f.innerHTML=`<option value="all">全部样本 (${n.samples.length})</option>`+Object.entries(r).sort((e,t)=>Number(e[0])-Number(t[0])).map(([e,t])=>`<option value="${e}">仅含类别 ${e}: ${T(t)}</option>`).join(``);let p=()=>{let e=f.value;if(e===`all`)return n.samples;let t=Number(e);return n.samples.filter(e=>e.classes.includes(t))};async function h(){let e=p();if(!e.length){l.textContent=`该筛选下没有样本`;return}i=(i%e.length+e.length)%e.length;let t=e[i];l.textContent=`[${i+1}/${e.length}] ${t.name} · 加载中…`,a?.(),a=null;try{let[{url:u,revoke:d},f]=await Promise.all([o.rawImageUrl(n.host,t.imagePath),t.labelPath?o.readText(n.host,t.labelPath).catch(()=>``):Promise.resolve(``)]);a=d;let p=new Image;p.onload=()=>{let a=m(c,p,f,s,r,n.poseKpts??G.poseKpts);l.textContent=`[${i+1}/${e.length}] ${t.name} · ${p.naturalWidth}×${p.naturalHeight} · ${a} 个目标 (${s.toUpperCase()})`},p.src=u}catch(e){l.textContent=`加载失败：${e instanceof Error?e.message:String(e)}`}}u.onclick=()=>{i--,h()},d.onclick=()=>{i++,h()},f.onchange=()=>{i=0,h()};let g=e=>{jt.open&&(e.key===`ArrowLeft`?(i--,h()):e.key===`ArrowRight`&&(i++,h()))};window.addEventListener(`keydown`,g),jt.onclose=()=>{window.removeEventListener(`keydown`,g),a?.()},jt.showModal(),h()}function Yn(e,t){let n=Mt.querySelector(`img`),r=Mt.querySelector(`.lb-cap`);n.src=e,r.textContent=t,Mt.showModal()}Mt.addEventListener(`click`,e=>{e.target===Mt&&Mt.close()}),r.querySelector(`[data-nav="compose"]`)?.addEventListener(`click`,()=>ln(`compose`)),r.querySelector(`[data-nav="nodes"]`)?.addEventListener(`click`,()=>ln(`nodes`)),r.querySelectorAll(`.ys-filter-btn`).forEach(e=>{e.addEventListener(`click`,()=>{_=e.dataset.filter,cn()})}),r.querySelector(`[data-act="refresh-runs"]`)?.addEventListener(`click`,async()=>{Z(`busy`,`正在刷新远程任务状态…`);try{d=await o.listRuns(!0),cn(),p===`run`&&y&&await On(!0),X(`已同步所有节点任务状态`,`ok`),Z(`happy`,`状态已同步 ✨`)}catch(e){Z(`err`),X(e instanceof Error?e.message:String(e),`err`)}});let Xn=kt.querySelector(`.cd-url`),Zn=kt.querySelector(`.cd-token`),Qn=kt.querySelector(`.cd-error`);function $n(e){let t=e.match(/#?.*server=([^&\s]+)&token=([^&\s]+)/)??e.match(/token=([^&\s]+)/);return t?t.length>=3?(Xn.value=decodeURIComponent(t[1]),Zn.value=decodeURIComponent(t[2]),!0):(Zn.value=decodeURIComponent(t[1]),!0):!1}Xn.addEventListener(`input`,()=>$n(Xn.value.trim())),Zn.addEventListener(`input`,()=>$n(Zn.value.trim())),bt.addEventListener(`click`,()=>{let e=C.get();Xn.value=e?.url??`http://127.0.0.1:8765`,Zn.value=e?.token??``,Qn.textContent=``,kt.showModal()}),kt.querySelector(`form`)?.addEventListener(`submit`,async e=>{if(e.submitter?.value===`cancel`)return;e.preventDefault(),$n(Xn.value.trim()),$n(Zn.value.trim());let t=Xn.value.trim(),n=Zn.value.trim();if(!t){Qn.textContent=`请填写服务地址（如 http://127.0.0.1:8765）`;return}if(!n){Qn.textContent=`请填写访问令牌 Token（或直接把菜单栏 Copy Link 的整条链接粘贴进来）`;return}Qn.textContent=`正在连接…`;let r=await Wt(t,n,!1);r?Qn.textContent=r:kt.close()}),xt.addEventListener(`click`,()=>{C.set(null),Ut(new u)}),(async()=>{let e=It();if(e&&!await Wt(e.url,e.token,!1))return;let t=C.get();(!t||await Wt(t.url,t.token,!0))&&await Ut(new u)})()}var I=document.querySelector(`.yolo-studio`);I&&de(I);