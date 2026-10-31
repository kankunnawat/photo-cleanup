import React from 'react';
import {AbsoluteFill,Audio,Composition,Sequence,Loop,OffthreadVideo,registerRoot,staticFile} from 'remotion';
import {clips} from './data';
type Props={id:keyof typeof clips;seconds:number};
const Film:React.FC<Props>=({id,seconds})=><AbsoluteFill style={{background:'#101d29',color:'white',fontFamily:'Arial'}}>
{clips[id].beats.map((beat,i)=>{const from=Math.round(beat[0]/clips[id].duration*seconds*30);const end=Math.round(beat[1]/clips[id].duration*seconds*30);return <Sequence key={i} from={from} durationInFrames={end-from}>
{id==='P5'&&i===2?<AbsoluteFill style={{padding:90,justifyContent:'center',fontSize:58,lineHeight:1.3}}>Check iCloud Photos in Settings on your iPhone.<div style={{fontSize:34,marginTop:40}}>No iCloud account setting is shown in this demo.</div></AbsoluteFill>:<Loop durationInFrames={240}><OffthreadVideo src={staticFile(`footage/${id}-${i}.mp4`)} muted style={{width:'100%',height:'100%',objectFit:'contain'}}/></Loop>}
<div style={{position:'absolute',bottom:250,left:90,right:90,padding:24,background:'#101d29ee',fontSize:52,lineHeight:1.2}}>{beat[2]}</div>
</Sequence>;})}<Sequence from={30}><Audio src={staticFile(`${id}.mp3`)}/></Sequence></AbsoluteFill>;
registerRoot(()=><>{(['P1','P5'] as const).map(id=><Composition key={id} id={id} component={Film} defaultProps={{id,seconds:clips[id].duration}} width={1080} height={1920} fps={30} durationInFrames={clips[id].duration*30} calculateMetadata={({props})=>({durationInFrames:Math.ceil(props.seconds*30)})}/>)}</>);
