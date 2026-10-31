import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
const [id,...offsets]=process.argv.slice(2);
if(!['P1','P5'].includes(id)||offsets.length!==(id==='P1'?4:3))throw Error('Usage: cut-capture.mjs P1 start start start start (or P5 with three starts)');
const env=Object.fromEntries(['PATH','HOME','TMPDIR'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));
mkdirSync('public/footage',{recursive:true});
for(const [i,start] of offsets.entries()){
 if(!Number.isFinite(Number(start))||Number(start)<0)throw Error('Offsets must be seconds');
 const output=`public/footage/${id}-${i}.mp4`;
 execFileSync('ffmpeg',['-y','-v','error','-ss',start,'-i',`assets/captures/${id}-raw.mp4`,'-t','8','-an','-vf','scale=720:-2','-c:v','libx264','-threads','1','-crf','25',output],{env,stdio:'inherit'});
 const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=width,height,codec_name:format=duration,size','-of','json',output],{env,encoding:'utf8'}));
 writeFileSync(`${output}.json`,JSON.stringify(probe,null,2));
}
