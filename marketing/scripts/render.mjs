import {execFileSync} from 'node:child_process';
import {existsSync,copyFileSync,mkdirSync} from 'node:fs';
import {clips} from '../src/data.ts';
const env=Object.fromEntries(['PATH','HOME','TMPDIR'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));
for(const [id,clip] of Object.entries(clips)){
 const audio=`narration/${id}.mp3`;
 if(!existsSync(audio))throw Error(`Record narration first: ${audio}`);
 for(const i of clip.beats.keys())if(!(id==='P5'&&i===2)&&!existsSync(`public/footage/${id}-${i}.mp4`))throw Error(`Missing real capture: ${id}-${i}.mp4`);
 const narrationSeconds=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',audio],{encoding:'utf8',env}));
 const seconds=Math.ceil((narrationSeconds+2)*30)/30;
 if(!Number.isFinite(seconds)||seconds<=0||seconds>=30)throw Error(`${id} narration must be under 30 seconds`);
 mkdirSync('public',{recursive:true});copyFileSync(audio,`public/${id}.mp3`);mkdirSync('out',{recursive:true});
 execFileSync('npx',['remotion','render','src/index.tsx',id,`out/${id}.mp4`,'--props',JSON.stringify({id,seconds}),'--concurrency=1','--x264-threads=1'],{stdio:'inherit',env});
}
