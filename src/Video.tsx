import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const Paper: React.FC<React.PropsWithChildren<{className?: string; style?: React.CSSProperties}>> = ({children, className='', style={}}) => <div className={`paper ${className}`} style={style}>{children}</div>;

const Backdrop: React.FC<{kind?: 'classroom'|'street'|'stage'}> = ({kind='classroom'}) => <AbsoluteFill className={`backdrop ${kind}`}>
  <div className="backwall"/><div className="window"><i/><i/><i/><i/></div><div className="garland">✦　✿　✦　✿　✦　✿　✦</div>
  <div className="floor"/><div className="floor-shadow"/><div className="stage-edge"/>
</AbsoluteFill>;

type CharacterExpression = 'dreamy' | 'surprised' | 'bright' | 'firm';
type CharacterHair = 'half-up' | 'neat' | 'long' | 'shoulder' | 'ponytail' | 'curly' | 'braids';
const Character: React.FC<{role:'student'|'teacher'|'member'; expression?:CharacterExpression; hair?:CharacterHair; outfit?:string}> = ({role,expression='bright',hair=role==='teacher'?'neat':role==='member'?'long':'half-up',outfit}) => {
  const student = role === 'student';
  const teacher = role === 'teacher';
  const clothes = outfit || (student ? '#f7f5e9' : teacher ? '#537d76' : '#eab56e');
  return <svg className={`character character-${role}`} viewBox="0 0 280 500" role="img" aria-label={student ? 'Nữ sinh' : teacher ? 'Giảng viên' : 'Thành viên nhóm'}>
    <defs><filter id={`paper-shadow-${role}-${hair}`} x="-25%" y="-15%" width="150%" height="145%"><feDropShadow dx="0" dy="9" stdDeviation="6" floodColor="#493522" floodOpacity=".24"/></filter></defs>
    <g filter={`url(#paper-shadow-${role}-${hair})`} stroke="#fffdf6" strokeWidth="15" strokeLinejoin="round" strokeLinecap="round">
      <path fill="#526980" d="M101 390h29v68q0 10-11 10h-8q-10 0-10-10zM151 390h29v68q0 10-11 10h-8q-10 0-10-10z"/>
      <path fill="#71513f" d="M91 458q18-12 39 0l10 18q2 8-8 8H84q-10-1-6-10zM143 458q18-12 39 0l10 18q2 8-8 8h-48q-10-1-6-10z"/>
      <path fill={clothes} d="M70 222q18-28 48-30h43q34 0 49 31l19 130q2 17-15 22-49 15-151 0-17-3-14-20z"/>
      {student && <path fill="#e98a83" d="M117 204l23 25 22-25 17 14-39 53-39-53z"/>}
      {teacher && <path fill="#f6eee0" d="M112 198h53l-15 95h-23z"/>}
      <path fill="#efc49d" d="M79 253q-19 8-23 31l-15 57q-4 15 9 18 12 2 17-12l25-60M202 255q17 5 24 25l18 52q5 14-8 19-12 3-18-11l-28-55"/>
      <path fill="#edc29c" d="M120 174h43v50q-21 22-43 0z"/>
      <path fill="#f2c9a6" d="M85 83q0-53 57-53 57 0 57 55v47q0 62-57 62-57 0-57-62z"/>
      <path fill="#49362f" d={hair==='braids'?'M84 105Q74 39 139 29q65 0 59 75l-7-20q-21 5-47-20-19 28-53 24zM86 129q-25 44-4 92l18 8-1-75zM198 129q25 44 4 92l-18 8 1-75z':hair==='ponytail'?'M82 105Q73 34 141 27q62 3 61 74l-7-18q-24 6-49-22-19 28-55 25zM198 63q35-10 43 18 4 23-21 33l-20-7z':hair==='curly'?'M83 119Q61 89 76 62q-2-31 30-37 18-24 44-11 31-8 39 22 27 12 18 44l-11 29q-21-19-48-34-28 29-65 30z':hair==='shoulder'?'M82 112Q72 39 141 29q62 2 60 77l-3 91q-3 21-27 19l-4-76q-24 8-53-21-16 27-31 24l-3 73q-24 2-27-19z':hair==='neat'?'M82 111Q73 36 141 28q62 2 60 78l-9-17q-20 9-48-20-19 27-55 24zM179 45q16-26 34-5 9 15 0 33l-17-11z':'M82 111Q72 36 141 28q62 2 60 78l-9-17q-20 9-48-20-19 27-55 24zM87 126q-18 46-3 102l22 9-2-81zM193 126q18 46 3 102l-22 9 2-81z'} />
    </g>
    {hair==='half-up' && <path d="M95 78q10-40 45-42 35 4 46 42-25-5-46-25-20 24-45 25z" fill="#60463a" stroke="#fffdf6" strokeWidth="13" strokeLinejoin="round"/>}
    {hair==='braids' && <g fill="#49362f" stroke="#fffdf6" strokeWidth="9"><path d="M95 160q-25 32-9 69l12 1 1-49M185 160q25 32 9 69l-12 1-1-49"/><circle cx="89" cy="225" r="8" fill="#e88d82"/><circle cx="191" cy="225" r="8" fill="#e88d82"/></g>}
    {teacher && <g fill="none" stroke="#3b4642" strokeWidth="5"><rect x="101" y="111" width="36" height="27" rx="10"/><rect x="151" y="111" width="36" height="27" rx="10"/><path d="M137 121h14M99 118l-9-3M189 118l9-3"/></g>}
    <g fill="#fffdf6" stroke="#49362f" strokeWidth="4">
      <ellipse cx="116" cy="120" rx="15" ry="19"/><ellipse cx="164" cy="120" rx="15" ry="19"/>
    </g>
    <g fill="#49362f"><ellipse cx={expression==='dreamy'?111:119} cy={expression==='dreamy'?124:123} rx="7" ry="10"/><ellipse cx="161" cy="123" rx="7" ry="10"/></g>
    <g fill="#fff"><circle cx="121" cy="117" r="3.5"/><circle cx="163" cy="117" r="3.5"/></g>
    <path d={expression==='dreamy'?'M101 94q13-6 24 1M155 96q11-7 22 0':expression==='surprised'?'M101 96q13 1 22 4M155 100q11-4 22-2':teacher?'M101 94q11-4 22 1M155 95q11-4 22-1':'M101 98q12 4 22-2M155 96q11 5 22-1'} fill="none" stroke="#49362f" strokeWidth="5" strokeLinecap="round"/>
    <ellipse cx="94" cy="148" rx="12" ry="7" fill="#ee9693" opacity=".7"/><ellipse cx="186" cy="148" rx="12" ry="7" fill="#ee9693" opacity=".7"/>
    <path d={expression==='surprised'?'M130 150q10-13 20 0 0 20-10 20-10 0-10-20z':expression==='dreamy'?'M128 155q12 4 24 0':'M126 150q14 22 28 0'} fill={expression==='surprised'?'#8e4e51':'none'} stroke="#8e4e51" strokeWidth="5" strokeLinecap="round"/>
    {teacher && <g stroke="#fffdf6" strokeWidth="13" strokeLinecap="round"><path d="M210 270l55-86"/><path d="M260 191l14-23" stroke="#e0aa57"/></g>}
    {student && <path d="M100 223l40 25 40-25" fill="none" stroke="#d6d0bf" strokeWidth="6"/>}
    <path d="M63 344q76 20 154 0" fill="none" stroke="#fffdf6" strokeWidth="14" strokeLinecap="round"/>
    <path d="M82 347q59 12 117 0" fill="none" stroke="#d4bc97" strokeWidth="4" strokeLinecap="round"/>
  </svg>;
};

const Person: React.FC<{role:'student'|'teacher'; x:number; style?:React.CSSProperties; expression?:CharacterExpression}> = ({role,x,style={},expression='bright'}) => <div className={`person ${role}`} style={{left:x,...style}}><Character role={role} expression={expression}/></div>;

const Bubble: React.FC<{text:string; start:number; end:number; side?:'left'|'right'}> = ({text,start,end,side='left'}) => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const visible=f>=start && f<end;
  const count=Math.min(text.length,Math.floor(interpolate(f,[start,start+Math.max(18,(end-start)*.72)],[0,text.length],clamp)));
  const scale=spring({frame:f-start,fps,config:{damping:13,stiffness:125}});
  return visible ? <div className={`speech ${side}`} style={{scale:Math.max(.01,scale),opacity:interpolate(f,[start,end-5,end],[0,1,0],clamp)}}><span>{text.slice(0,count)}</span><b>{text.length>count?'▍':''}</b></div> : null;
};

const Narration: React.FC<{text:string; file:string; start:number; end:number}> = ({text,file,start,end}) => <Sequence from={start} durationInFrames={end-start} name={`Lời dẫn · ${text.slice(0,25)}`}><Audio src={staticFile(`audio/voice/${file}.mp3`)} playbackRate={1.0} volume={1}/></Sequence>;
const Voice: React.FC<{file:string; start:number; end:number; playbackRate:number}> = ({file,start,end,playbackRate}) => <Sequence from={start} durationInFrames={end-start}><Audio src={staticFile(`audio/voice/${file}.mp3`)} playbackRate={playbackRate} volume={1}/></Sequence>;

const SceneOne:React.FC=()=>{const f=useCurrentFrame();const {fps}=useVideoConfig();
 const bob=Math.sin(f/7)*5; const stamp=spring({frame:f-236,fps,config:{damping:8,stiffness:170}});
 return <AbsoluteFill><Backdrop/><div className="chalkboard paper"><span>VĂN HỌC & CUỘC SỐNG</span><div className="chalk-lines">✦　✎　❋　?</div></div>
  <div className="desk paper"><div className="desk-top"/><div className="desk-leg l"/><div className="desk-leg r"/></div>
  <Person role="student" x={380} style={{translate:`0px ${bob}px`}} expression={f<155?'dreamy':'surprised'}/><Person role="teacher" x={1245} style={{translate:`0px ${Math.sin(f/9)*3}px`}} expression="firm"/>
  <Paper className="exam" style={{rotate:`${-8+Math.sin(f/12)*2}deg`,translate:`0px ${interpolate(f,[10,65],[160,0],clamp)}px`}}>BÀI KIỂM TRA<br/>NGỮ VĂN<hr/>……<br/>?　✦　∿<br/><div className="stamp" style={{scale:Math.max(0,stamp),opacity:f<236?0:1}}>THOÁT LY<br/>THỰC TẾ</div></Paper>
  <div className="nonsense">{['?','✦','∿','◈','…','☁'].map((x,i)=><Paper key={i} style={{left:850+(i%3)*105,top:205+Math.floor(i/3)*118,translate:`0px ${Math.sin(f/10+i)*17}px`,rotate:`${i*7-14}deg`}}>{x}</Paper>)}</div>
  <div className="scene-label">BÀI VĂN THOÁT LY THỰC TẾ</div>
  <Bubble text="Em viết theo cảm hứng thôi ạ, cứ tưởng tượng ra tình huống thật kịch tính, vô lý một chút cũng chẳng sao!" start={100} end={210}/>
  <Bubble text="Xa rời thực tại và phi lý thế này thì bài văn rỗng tuếch rồi!" start={210} end={330} side="right"/>
  <Narration file="narration-scene1" text="Nhiều người ngỡ văn chương chỉ là cuộc dạo chơi cảm xúc, viết tùy tiện và thoát ly thực tại..." start={0} end={95}/>
 </AbsoluteFill>};

const SceneTwo:React.FC=()=>{const f=useCurrentFrame();return <AbsoluteFill><Backdrop kind="street"/><div className="city-board paper" style={{rotate:`${interpolate(f,[0,18,38],[78,8,0],clamp)}deg`,transformOrigin:'left center'}}>
  <div className="city-sky"><div className="sun paper"/><div className="building one paper">▦<small>TIỆM SÁCH</small></div><div className="building two paper">▦<small>PHỐ NHỎ</small></div><div className="building three paper">▦</div><div className="street-line"/><div className="walker w1">●</div><div className="walker w2">●</div><div className="walker w3">●</div></div></div>
  <Person role="student" x={400} style={{translate:`0px ${Math.sin(f/8)*5}px`}} expression="surprised"/><Paper className="returned">BÀI KIỂM TRA<br/>↩ ĐÃ TRẢ</Paper><div className="scene-label">NHÌN LẠI ĐỜI SỐNG THỰC TẠI</div>
  <Bubble text="Khoan đã... mọi câu chuyện đều bắt nguồn từ chính cuộc sống này mà!" start={172} end={265}/>
  <Narration file="narration-scene2" text="Nhưng khi đối diện với nhịp thở sôi động của cuộc đời ngoài kia..." start={0} end={145}/>
 </AbsoluteFill>};

const SceneThree:React.FC=()=>{const f=useCurrentFrame();const {fps}=useVideoConfig();const lit=f>=0?spring({frame:f,fps,config:{damping:9,stiffness:150}}):0;
 return <AbsoluteFill><Backdrop kind="street"/><div className="city-mini paper"><span>ĐỜI SỐNG XÃ HỘI</span><div>⌂　▥　♟　⌂</div></div>
  <div className="bulb" style={{scale:Math.max(0,lit),filter:`drop-shadow(0 0 ${25+Math.sin(f/3)*8}px #ffd94d)`}}>💡</div>
  <div className="framework"><Paper className="logic-sign">LÝ LUẬN VĂN HỌC</Paper><div className="pillar p1"/><div className="pillar p2"/><div className="beam"/><div className="base"/><Paper className="logic-card c1">XÃ HỘI</Paper><Paper className="logic-card c2">CON NGƯỜI</Paper><Paper className="logic-card c3">TÁC PHẨM</Paper></div>
  <Person role="student" x={370} style={{translate:`0px ${Math.sin(f/7)*6}px`}} expression="bright"/><Person role="teacher" x={1530} style={{scale:.8}} expression="bright"/>
  {[0,1,2,3].map(i=><Paper key={i} className="flying-page" style={{left:570+i*55,top:600-i*22,rotate:`${-22+i*12+Math.sin(f/5+i)*6}deg`,translate:`0px ${-Math.min(90,f*2)}px`}}>✎</Paper>)}
  <Bubble text="Đúng vậy! Văn học phản ánh tồn tại xã hội bằng tư duy logic!" start={92} end={180} side="right"/><Bubble text="Em hiểu rồi! Phải có khung Lý luận văn học làm nền tảng!" start={180} end={270}/>
  <Narration file="narration-scene3" text="Bởi văn chương đích thực luôn được chưng cất từ đời sống trên nền tảng tư duy logic." start={0} end={90}/>
 </AbsoluteFill>};

const SceneFour:React.FC=()=>{const f=useCurrentFrame();const {fps}=useVideoConfig();const pop=(at:number)=>spring({frame:f-at,fps,config:{damping:10,stiffness:145}});
 return <AbsoluteFill><Backdrop kind="stage"/><div className="title-curtain left-curtain" style={{translate:`${-Math.min(380,f*12)}px 0px`}}/><div className="title-curtain right-curtain" style={{translate:`${Math.min(380,f*12)}px 0px`}}/><div className="big-board paper" style={{scale:interpolate(f,[0,22],[.5,1],{...clamp,easing:Easing.bezier(.2,.9,.2,1)})}}>
  <div className="course" style={{scale:pop(13)}}>MÔN: LÝ LUẬN VĂN HỌC</div><div className="rule"/><div className="chapter" style={{scale:pop(53)}}>CHƯƠNG 3</div><div className="chapter-title"><span style={{scale:pop(72)}}>Ý THỨC XÃ HỘI</span><span style={{scale:pop(92)}}>TRONG VĂN HỌC</span></div>
 </div><Narration file="narration-scene4" text="Và đó chính là chìa khóa cho bài thuyết trình hôm nay: Môn Lý luận văn học — Chương 3: Ý thức xã hội trong văn học." start={0} end={174}/>
 </AbsoluteFill>};

const members:[string,string,CharacterHair][]=[['Nguyễn Minh Châu','#eab56e','long'],['Nguyễn Ngọc Diệu','#7dbca6','shoulder'],['Nguyễn Mai Linh','#94a9d5','ponytail'],['Vũ Thuỳ Trang','#e88e80','curly'],['Ngô Hoàng Bảo Trâm','#d6a9c8','braids']];
const SceneFive:React.FC=()=>{
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  return <AbsoluteFill>
    <Backdrop kind="stage"/>
    <div className="velvet left-curtain" style={{translate:`${-interpolate(f,[0,30],[0,550],clamp)}px 0px`}}/>
    <div className="velvet right-curtain" style={{translate:`${interpolate(f,[0,30],[0,550],clamp)}px 0px`}}/>
    <div className="member-title">NHÓM CHÚNG MÌNH</div>
    <div className="members">
      {members.map(([name,color,hair],i)=>{
        const at=32+i*35;
        const s=spring({frame:f-at,fps,config:{damping:10,stiffness:150,mass:.7}});
        return <div className="member" key={name} style={{scale:Math.max(0,s),translate:`0px ${interpolate(f,[at,at+15],[250,0],clamp)}px`}}>
          <div className="spot" style={{opacity:interpolate(f,[at,at+8],[0,.8],clamp)}}/>
          <Character role="member" hair={hair} outfit={color}/>
          <Paper className="nameplate">{name}</Paper>
        </div>;
      })}
    </div>
  <Narration file="narration-scene5" text="Đồng hành cùng các bạn là 5 mảnh ghép của nhóm chúng mình: Nguyễn Minh Châu, Nguyễn Ngọc Diệu, Nguyễn Mai Linh, Vũ Thuỳ Trang và Ngô Hoàng Bảo Trâm!" start={0} end={300}/>
 </AbsoluteFill>};

const Music:React.FC=()=>{const f=useCurrentFrame();return <><Sequence from={0} durationInFrames={600}><Audio src={staticFile('audio/music-part-1.wav')} volume={interpolate(f,[0,564,600],[.16,.16,0],clamp)}/></Sequence><Sequence from={600} durationInFrames={750}><Audio src={staticFile('audio/music-part-2.wav')} volume={interpolate(f,[600,636,1275,1350],[0,.18,.18,0],clamp)}/></Sequence></>};
const Sfx:React.FC<{at:number;file:string;duration:number;volume?:number}>=({at,file,duration,volume=.5})=><Sequence from={at} durationInFrames={duration}><Audio src={staticFile(`audio/${file}`)} volume={volume}/></Sequence>;
export const LiteratureIntro:React.FC=()=> <AbsoluteFill className="video-root">
 <Sequence from={0} durationInFrames={330} name="01 · Bài văn thoát ly thực tế"><SceneOne/></Sequence><Sequence from={330} durationInFrames={290} name="02 · Nhìn lại đời sống"><SceneTwo/></Sequence><Sequence from={600} durationInFrames={270} name="03 · Bừng tỉnh & lý luận"><SceneThree/></Sequence><Sequence from={870} durationInFrames={180} name="04 · Dẫn nhập chủ đề"><SceneFour/></Sequence><Sequence from={1050} durationInFrames={300} name="05 · Năm thành viên"><SceneFive/></Sequence>
 <Music/><Sfx at={40} file="paper-rustle.wav" duration={22}/><Sfx at={330} file="paper-rustle.wav" duration={22}/><Sfx at={238} file="stamp-thump.wav" duration={18} volume={.72}/><Sfx at={600} file="bright-ting.wav" duration={32} volume={.7}/><Sfx at={1060} file="curtain-rustle.wav" duration={35}/>{[1082,1117,1152,1187,1222].map((at,i)=><Sfx key={at} at={at} file="paper-pop.wav" duration={16} volume={.48}/>)}
  <Voice file="student-scene1" start={100} end={210} playbackRate={1.15}/><Voice file="teacher-scene1" start={210} end={330} playbackRate={0.92}/><Voice file="student-scene2" start={502} end={595} playbackRate={1.15}/><Voice file="teacher-scene3" start={692} end={780} playbackRate={0.92}/><Voice file="student-scene3" start={780} end={870} playbackRate={1.15}/>
 </AbsoluteFill>;
