import {execFileSync} from 'node:child_process';
import {writeFileSync,mkdirSync,unlinkSync} from 'node:fs';
import {clips} from '../src/data.ts';
const run=(bin,args)=>execFileSync('/usr/bin/nice',['-n','15',bin,...args],{stdio:'inherit'});
mkdirSync('public',{recursive:true});
for(const [id,clip] of Object.entries(clips)){
 mkdirSync(`out/${id}`,{recursive:true});
 for(const [i,b] of clip.beats.entries()){
 run('/usr/bin/say',['-v','Samantha','-r','205','-o',`public/${id}-${i}.aiff`,b[2]]);
 const seconds=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`public/${id}-${i}.aiff`],{encoding:'utf8'}));
 const tempo=Math.max(1,seconds/(b[1]-b[0]-.12));
 run('ffmpeg',['-y','-v','error','-threads','1','-i',`public/${id}-${i}.aiff`,'-af',`atempo=${tempo},apad,atrim=duration=${b[1]-b[0]}`,'-ar','48000',`public/${id}-${i}.wav`]);
 }
 run('npx',['remotion','render','src/index.tsx',id,`out/${id}/${id}.mp4`,'--concurrency=1','--x264-threads=1','--codec=h264','--pixel-format=yuv420p']);
 const path=`out/${id}/${id}.mp4`;
 const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',path],{encoding:'utf8'}));
 const video=probe.streams.find(s=>s.codec_type==='video');
 if(video.width!==1080||video.height!==1920||Math.abs(Number(probe.format.duration)-clip.duration)>.1||!probe.streams.some(s=>s.codec_type==='audio'))throw Error('Probe failed');
 writeFileSync(`out/${id}/probe.json`,JSON.stringify(probe,null,2));
 run('ffmpeg',['-v','error','-threads','1','-i',path,'-f','null','-']);
 run('ffmpeg',['-y','-v','error','-threads','1','-i',path,'-vf','fps=1/4,scale=216:384,tile=7x1','-frames:v','1',`out/${id}/filmstrip.png`]);
 writeFileSync(`out/${id}/post.json`,JSON.stringify({experiment:{format:id,hook:'a',arm:`${id}-a`,status:'unpublished'},visualSource:'illustrative procedural sample art; no app captures',caption:id==='P1'?'Pick a month. Review each swipe. Free, open-source Photo Cleanup. Sideload through GitHub Releases with AltStore or SideStore. Note: Back up first. iCloud Photos deletions sync across devices. Recently Deleted retains items for 30 days. Which month needs a cleanup?':'Save this before your next cleanup. Free, open-source Photo Cleanup. Sideload through GitHub Releases with AltStore or SideStore. Note: Emptying Recently Deleted is permanent. Back up first. Did you know about Recently Deleted?',metrics48h:null},null,2));
}

for(const [id,clip] of Object.entries(clips)) for(const i of clip.beats.keys()) unlinkSync(`public/${id}-${i}.aiff`);
