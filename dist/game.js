const $ = (selector) => document.querySelector(selector);
const canvas = $('#world-canvas');
const ctx = canvas.getContext('2d');
const palette = ['#aa8cff','#63d9c2','#ffbc69','#ff87ae','#63bce8'];
const islands = [
  {name:'Structure Studio', short:'STRUCTURE', icon:'🏛️', tint:'#eee8ff', kind:'structure', color:'#957af5', tagline:'Build a clear explanation'},
  {name:'Evidence Observatory', short:'EVIDENCE', icon:'🔭', tint:'#e1f8f0', kind:'evidence', color:'#39bd91', tagline:'Separate facts from guesses'},
  {name:'Claim Arena', short:'CLAIMS', icon:'⚖️', tint:'#fff2db', kind:'claims', color:'#edae4e', tagline:'Test every argument'},
  {name:'Audience Portal', short:'AUDIENCE', icon:'🌀', tint:'#ffe8ef', kind:'audience', color:'#ef779c', tagline:'Know who is listening'},
  {name:'Synthesis Summit', short:'SYNTHESIS', icon:'🏔️', tint:'#e1f2ff', kind:'synthesis', color:'#56aee3', tagline:'Connect ideas. Make meaning.'}
];
const questions = [
  [
    {source:'A student report begins: “City trees cool neighborhoods. First, their shade blocks sunlight. In addition, leaves release water vapor. For these reasons, planting trees can lower summer temperatures.”', label:'READING DESK · WRITTEN TEXT', q:'Which feature most clearly helps readers follow the explanation?', options:['The transition words show how each reason connects to the main idea.','The writer uses a personal story instead of evidence.','The report hides its main point until the last word.'], answer:0, why:'“First,” “In addition,” and “For these reasons” guide the reader from reasons to conclusion. Transitions make the structure and meaning clearer.'},
    {source:'A one-minute video shows a thermometer beside a shady tree (28°C) and one on a sunny sidewalk (34°C). A narrator says, “Shade can make a big difference.”', label:'MEDIA LAB · MULTIMEDIA', q:'Which choice best evaluates this multimedia explanation?', options:['The visuals and narration work together to make the comparison clear.','The video proves trees cool every city by exactly six degrees.','The narrator’s voice makes the thermometer readings unnecessary.'], answer:0, why:'The visual gives a concrete comparison, and the narration interprets it. One pair of readings illustrates a difference; it cannot prove the same result in every city.'},
    {source:'“Because shade blocks direct sunlight, the shaded bench stays cooler.”', label:'SENTENCE WORKSHOP · FUNCTION', q:'What job does the opening “Because…” clause do?', options:['It gives a reason for the result in the main clause.','It introduces a counterclaim about benches.','It lists steps in a procedure.'], answer:0, why:'“Because shade blocks direct sunlight” is a dependent clause explaining why the bench stays cooler. Sentence structure can show cause and effect.'},
    {source:'Choose the clearest sentence for a grade 7 science report.', label:'STYLE STUDIO · DICTION', q:'Which sentence uses precise, appropriately academic diction?', options:['Trees are super cool and do a bunch of stuff for places.','Urban trees provide shade and can reduce surface temperatures.','Trees, like, totally fix the hotness situation.'], answer:1, why:'“Provide shade” and “reduce surface temperatures” are specific, concise terms. Clear academic style is precise without being needlessly complicated.'}
  ],
  [
    {source:'A research note says: “In a sample of 120 students, 78 said they walked to school at least once last week. That is 65% of the students surveyed.”', label:'FIELD NOTES · STATISTICAL INFERENCE', q:'What is the strongest conclusion supported by this data?', options:['All students in the city walk to school every day.','In this sample, about 65% walked to school at least once last week.','Walking is the best way for every student to travel.'], answer:1, why:'The data describes 120 surveyed students and one week. A careful conclusion stays within the sample and what was actually measured.'},
    {source:'“Photosynthesis is the process by which plants use light energy to make sugars from water and carbon dioxide.”', label:'WORD LAB · EXPANDED DEFINITION', q:'Why is this a useful expanded definition of photosynthesis?', options:['It explains the process and names its inputs and result.','It repeats the word without explaining it.','It gives a personal opinion about plants.'], answer:0, why:'An expanded definition explains more than a synonym: it describes the process and identifies light, water, carbon dioxide, and sugars.'},
    {source:'“The room’s average sound level fell from 72 decibels to 58 decibels after felt pads were added to chair legs.”', label:'OBSERVATION LOG · FACTUAL KNOWLEDGE', q:'Which statement is a factual detail from the note?', options:['Felt pads make every classroom peaceful.','The average sound level fell by 14 decibels.','Students probably like quiet rooms best.'], answer:1, why:'72 − 58 = 14 decibels. That is a calculation from the recorded measurements. The other statements go beyond the evidence.'},
    {source:'A science article uses “erosion” to mean the gradual movement of rock or soil by water, wind, or ice.', label:'WORD LAB · TECHNICAL TERM', q:'Why use the discipline-specific word “erosion” here?', options:['It names a specific earth-science process precisely.','It makes the idea sound mysterious to every reader.','It replaces evidence with the writer’s feeling.'], answer:0, why:'Technical terms are useful when they communicate a precise concept. Writers can define them so readers new to the subject can follow along.'}
  ],
  [
    {source:'Claim: “Our school should add more shaded outdoor seating.” Evidence: “On a 30°C day, the shaded table measured 25°C; the table in direct sun measured 31°C.”', label:'ARGUMENT ARENA · CLAIM OF POLICY', q:'What kind of claim is the author making?', options:['A claim of fact: shaded tables exist.','A claim of value: shade is beautiful.','A claim of policy: the school should take an action.'], answer:2, why:'“Should add” asks an organization to act, so this is a policy claim. Fact claims can be checked; value claims express a judgment.'},
    {source:'“The library recorded 840 visits in September, up from 620 in August. Therefore, the new after-school hours may be helping more students visit.”', label:'EVIDENCE CHECK · INFERENCE', q:'How should a reader judge the conclusion?', options:['It is a reasonable possibility, but the numbers alone do not prove the new hours caused the increase.','It is proven that every extra visit happened because of the new hours.','It is a personal testimony from a student.'], answer:0, why:'The counts support an increase, but other factors could explain it. “May be helping” is a cautious inference, not proof of cause.'},
    {source:'A student argues for longer library hours. Counterclaim: “Keeping the library open later costs money.” Response: “A four-week pilot could track visits and staffing costs before a permanent decision.”', label:'ARGUMENT ARENA · COUNTERCLAIM', q:'Why is the response a useful answer to the counterclaim?', options:['It ignores the cost concern and repeats the claim.','It proposes a test that gathers evidence about benefits and costs.','It proves that the library has unlimited money.'], answer:1, why:'A pilot directly addresses the concern by collecting information about visits and staffing costs. A good response engages with the counterclaim.'},
    {source:'Research finding: “Three of four surveyed classes had less litter after adding labeled recycling bins.”', label:'EVIDENCE TOOLKIT · REPRESENT THE SOURCE', q:'Which paraphrase best uses this evidence?', options:['The study proves recycling bins always eliminate litter.','Most classes in the survey had less litter after labeled bins were added.','“Three of four surveyed classes had less litter after adding labeled recycling bins.”'], answer:1, why:'A paraphrase restates the idea in new words while keeping its meaning and limits. The first overstates; the third copies the exact wording (a quotation).'}
  ],
  [
    {source:'A report says: “For the 46 families who completed our survey, 39 wanted a safer crossing near the school.” The report will be presented at a city council meeting.', label:'AUDIENCE PORTAL · REAL AUDIENCE', q:'Which description best fits the report’s audience?', options:['A real audience: city council members who can consider a crossing proposal.','A hypothetical audience: imaginary characters in a made-up story.','An audience of earth-science experts only.'], answer:0, why:'The council is a real group who may act on the proposal. The report should explain the survey clearly and connect its findings to a practical decision.'},
    {source:'A guide for new gardeners explains “germination” as “the moment a seed begins to grow,” then gives a photo sequence of a bean sprouting.', label:'AUDIENCE PORTAL · EXPERTS VS. LAYPEOPLE', q:'Why explain the technical word and show photos?', options:['The guide is likely for laypeople; definition and visuals make the idea accessible.','The guide is written only for botanists who already know the term.','Photos turn an explanation into an unsupported claim.'], answer:0, why:'A lay audience may be unfamiliar with “germination.” A definition and visuals explain the specialized idea in accessible ways.'},
    {source:'A safety memo tells warehouse supervisors: “Move the marked first-aid kits to every work zone by Friday. Confirm placement with your team lead.”', label:'AUDIENCE PORTAL · ROLE & PURPOSE', q:'Who is the most likely target audience?', options:['Managerial staff, who can organize placement across work zones.','Rank-and-file staff being asked to write a research essay.','A hypothetical audience of future scientists.'], answer:0, why:'The memo assigns coordination and confirmation duties to supervisors. Audience roles shape what information and actions a text includes.'},
    {source:'A public health poster shows a hand-washing diagram, the line “Scrub for 20 seconds,” and a QR code linking to a demonstration video.', label:'MEDIA LAB · PURPOSE & FUNCTION', q:'Which evaluation best explains how the poster works?', options:['The direct instruction and diagram support a real-world action; the video adds a demonstration.','The QR code means the poster has no purpose of its own.','The poster is mainly a fictional story for entertainment.'], answer:0, why:'The poster aims to guide behavior. A short instruction, visual steps, and linked video serve complementary functions for a broad public audience.'}
  ],
  [
    {source:'Source A (school survey): 68 of 100 students said they would use a quiet study room. Source B (principal’s note): The unused art room is available after 3 p.m.', label:'SYNTHESIS SUMMIT · COMBINE SOURCES', q:'Which conclusion synthesizes both sources without claiming too much?', options:['A quiet study room may be feasible: many surveyed students want one, and a room is available after 3 p.m.','Every student will use the art room every day.','The survey proves that the principal should cancel art classes.'], answer:0, why:'The synthesis connects student interest with a possible space while using cautious language. Neither source proves everyone will attend or that art classes should end.'},
    {source:'“A pilot study of 40 gardens found that beds with compost held more water after a dry week. The authors recommend repeating the test in different soils.”', label:'SYNTHESIS SUMMIT · PURPOSE & JUDGMENT', q:'What is the authors’ purpose, and what is a sound judgment?', options:['To explain a pilot finding; the small study is promising, but more testing would strengthen the conclusion.','To entertain readers with a fictional garden; the result is certainly universal.','To prove compost should be required in every garden immediately.'], answer:0, why:'The report informs and cautiously recommends more testing. Noticing the sample size and the authors’ limitation helps form a sound, evidence-based judgment.'},
    {source:'Source: “A 2024 park survey found that 7 in 10 visitors wanted more water fountains.” You write: Parks should add fountains because most surveyed visitors wanted them.', label:'EVIDENCE TOOLKIT · QUOTE, PARAPHRASE, SUMMARY', q:'Which option is a summary of the source?', options:['“A 2024 park survey found that 7 in 10 visitors wanted more water fountains.”','A recent park survey found that most respondents wanted additional fountains.','The source uses the number 7 and the word fountains.'], answer:1, why:'A summary briefly captures the source’s main point in your own words. Option A is a direct quotation; option C is a minor detail, not the main idea.'},
    {source:'A writer says, “The article is biased because it quotes only two bicycle commuters.” The article also includes a city traffic count and a quoted transportation researcher.', label:'SYNTHESIS SUMMIT · VALIDATE A CLAIM', q:'Which response best evaluates the writer’s assertion?', options:['The concern about limited commuter voices may matter, but the traffic count and researcher are also evidence; inspect the full source before deciding.','The writer must be right because the word “biased” is used.','The article is fully unbiased because it has a statistic.'], answer:0, why:'Evaluate the claim against all relevant evidence. Two voices may be a limitation, but one statistic does not automatically eliminate bias; inspect context and source quality.'}
  ]
];
const skills = [
  ['🏗️','Text structure','Purpose · transitions'],['🔬','Evidence detective','Facts · data · testimony'],['⚖️','Claim evaluator','Fact · value · policy'],['🗣️','Audience awareness','Purpose · voice · style'],['🧩','Synthesis & citations','Quote · paraphrase · summarize']
];
const defaultSave = {completed:[], xp:0, gems:0, answers:{}, daily:false};
let save = loadSave();
let currentIsland = 0, questionIndex = 0, correctThisRun = 0, answered = false, soundOn = false;
let player = {x:.12, y:.75, tx:.12, ty:.75, walk:0};
let canvasW = 0, canvasH = 0, lastFrame = 0, toastTimer;
const nodePositions = [[.17,.66],[.36,.40],[.55,.66],[.74,.40],[.89,.65]];
function loadSave(){try{return {...defaultSave,...JSON.parse(localStorage.getItem('wordquest-save')||'{}')}}catch{return {...defaultSave}}}
function persist(){localStorage.setItem('wordquest-save',JSON.stringify(save)); updateUI()}
function unlocked(index){return index===0||save.completed.includes(index-1)}
function showToast(message){const el=$('#toast-pop');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
function updateUI(){
  $('#gems').textContent=save.gems;$('#streak').textContent=save.completed.length?`${save.completed.length}×`:0;
  const level=1+Math.floor(save.xp/300);$('#level-num').textContent=String(level).padStart(2,'0');
  $('#level-name').textContent=['ROOKIE READER','CLUE COLLECTOR','EVIDENCE ACE','WORD WIZARD','MASTER EXPOSITOR'][Math.min(level-1,4)];
  $('#xp-fill').style.width=`${Math.min(100,save.xp%300/3)}%`;$('#xp-text').textContent=`${save.xp%300} / 300 XP`;
  $('#quest-progress').style.width=`${save.completed.length*20}%`;$('#quest-progress-label').textContent=`${save.completed.length} OF 5 ISLANDS`;
  const next=islands.findIndex((_,i)=>!save.completed.includes(i));
  $('#next-quest').textContent=next<0?'You mastered every island!':`Visit the ${islands[next].name}`;
  $('#quest-go').innerHTML=next<0?'PLAY AGAIN <span>↻</span>':'LET’S GO <span>→</span>';
  $('#badge-lock').textContent=save.completed.length===5?'✨':'🔒';
  $('#island-list').innerHTML=islands.map((isle,i)=>`<button class="island-row ${unlocked(i)?'unlocked':''} ${i===currentIsland?'active':''}" data-island="${i}" style="--island-tint:${isle.tint}"><span class="island-emoji">${isle.icon}</span><span class="island-meta"><strong>${isle.name}</strong><small>${save.completed.includes(i)?'Island cleared!':isle.tagline}</small></span><span class="island-state">${save.completed.includes(i)?'✓':unlocked(i)?'→':'🔒'}</span></button>`).join('');
  $('#skill-list').innerHTML=skills.map((s,i)=>`<div class="skill-row"><span class="skill-icon" style="--skill-bg:${['#eeeaff','#e7f8f1','#fff4df','#ffeaf0','#e8f4ff'][i]}">${s[0]}</span><span><strong>${s[1]}</strong><small>${s[2]}</small></span></div>`).join('');
  $('#island-list').querySelectorAll('[data-island]').forEach(el=>el.addEventListener('click',()=>selectIsland(+el.dataset.island)));
}
function selectIsland(i){currentIsland=i;updateUI();if(!unlocked(i)){showToast('🔒 Clear the previous island to unlock this one!');return}player.tx=nodePositions[i][0];player.ty=nodePositions[i][1]+.15;openMission(i)}
function openMission(i){
  if(save.completed.includes(i)){currentIsland=i;renderReplay(i);return}
  if(!unlocked(i)){showToast('🔒 Complete the earlier island first!');return}
  currentIsland=i;questionIndex=0;correctThisRun=0;answered=false;renderQuestion();
}
function renderQuestion(){
  const q=questions[currentIsland][questionIndex], count=questions[currentIsland].length;
  const modal=$('#modal');
  modal.innerHTML=`<div class="modal-head"><button class="modal-close" aria-label="Close">×</button><span class="modal-kicker">ISLAND ${String(currentIsland+1).padStart(2,'0')} · ${islands[currentIsland].short} CHALLENGE</span><h2 id="modal-title">${islands[currentIsland].icon} ${islands[currentIsland].name}</h2><p class="modal-sub">${islands[currentIsland].tagline} · earn gems for correct answers</p></div><div class="modal-body"><div class="challenge-count"><span>CLUE ${questionIndex+1} OF ${count}</span><strong>✦ ${correctThisRun} CORRECT</strong></div><div class="challenge-track"><span style="width:${(questionIndex/count)*100}%"></span></div><div class="source-card"><span class="source-label">${q.label}</span>${q.source}</div><p class="question-text">${q.q}</p><div class="options">${q.options.map((option,i)=>`<button class="option" data-answer="${i}"><span class="option-key">${String.fromCharCode(65+i)}</span><span>${option}</span></button>`).join('')}</div><div class="feedback" id="feedback" hidden></div><div class="modal-actions"><small>✦ THINK IT THROUGH, EXPLORER!</small><button class="primary-button" id="answer-next" disabled>CHECK ANSWER</button></div></div>`;
  $('#modal-backdrop').hidden=false;
  modal.querySelector('.modal-close').addEventListener('click',closeModal);
  modal.querySelectorAll('.option').forEach(el=>el.addEventListener('click',()=>{
    if(answered)return;answered=true;const choice=+el.dataset.answer,correct=choice===q.answer;
    modal.querySelectorAll('.option').forEach((button,index)=>{button.disabled=true;if(index===q.answer)button.classList.add('correct');else if(index===choice)button.classList.add('incorrect')});
    const fb=$('#feedback');fb.hidden=false;fb.className=`feedback ${correct?'good':'try'}`;fb.innerHTML=`<strong>${correct?'✦ Exactly right! +20 XP +10 gems':'↗ Good thinking—here’s the clue.'}</strong>${q.why}`;
    $('#answer-next').disabled=false;$('#answer-next').textContent=questionIndex===count-1?'FINISH ISLAND':'NEXT CLUE →';
    if(correct){correctThisRun++;save.xp+=20;save.gems+=10;sfx(660)}else sfx(220);
    persist();
  }));
  $('#answer-next').addEventListener('click',()=>{if(!answered)return;if(questionIndex<questions[currentIsland].length-1){questionIndex++;answered=false;renderQuestion()}else finishMission()});
}
function finishMission(){
  const i=currentIsland;const firstClear=!save.completed.includes(i);if(firstClear){save.completed.push(i);save.xp+=100;save.gems+=25}
  persist();$('#modal').innerHTML=`<div class="completion"><div class="trophy">${firstClear?'🏆':'🌟'}</div><span class="modal-kicker">${firstClear?'ISLAND CLEARED!':'MISSION COMPLETE'}</span><h2 id="modal-title">${firstClear?islands[i].name+' mastered!':'Nice exploring!'}</h2><p>You got <b>${correctThisRun} of ${questions[i].length}</b> clues right. ${islands[i].tagline}. ${i<4?'The next island is now ready to explore!':'You’ve reached the summit. You are a Master Expositor!'}</p><div class="reward-row"><span class="reward-chip">✦ ${firstClear?100:0} BONUS XP</span><span class="reward-chip">◆ ${firstClear?25:0} BONUS GEMS</span><span class="reward-chip">✧ ${correctThisRun}/${questions[i].length} CLUES</span></div><div class="completion-buttons"><button class="secondary-button" id="review-button">REPLAY ISLAND</button><button class="primary-button" id="continue-button">${i<4?'NEXT ISLAND →':'BACK TO WORLD'}</button></div><div class="tip-card">${firstClear?'Keep asking what the evidence can—and cannot—tell you. That’s the explorer’s edge.':'Try again to discover anything you missed.'}</div></div>`;
  $('#review-button').addEventListener('click',()=>openMission(i));
  $('#continue-button').addEventListener('click',()=>{closeModal();if(i<4){currentIsland=i+1;player.tx=nodePositions[i+1][0];player.ty=nodePositions[i+1][1]+.15;updateUI();showToast(`🗺️ ${islands[i+1].name} unlocked!`)}else showToast('🎉 You’re a Master Expositor!')});
  sfx(790);
}
function renderReplay(i){
  $('#modal-backdrop').hidden=false;$('#modal').innerHTML=`<div class="modal-head"><button class="modal-close" aria-label="Close">×</button><span class="modal-kicker">ISLAND CLEARED · REPLAY MODE</span><h2 id="modal-title">${islands[i].icon} ${islands[i].name}</h2><p class="modal-sub">Practice makes a powerful reader. No extra rewards on replay.</p></div><div class="modal-body"><div class="source-card">You’ve already completed this learning island. Replay its four clues to practice—or head to the next unlocked island.</div><div class="modal-actions"><button class="secondary-button" id="replay-close">BACK TO WORLD</button><button class="primary-button" id="replay-start">REPLAY ISLAND →</button></div></div>`;
  $('#modal').querySelector('.modal-close').addEventListener('click',closeModal);$('#replay-close').addEventListener('click',closeModal);$('#replay-start').addEventListener('click',()=>openMission(i));
}
function closeModal(){$('#modal-backdrop').hidden=true}
function showWelcome(){
  $('#modal-backdrop').hidden=false;$('#modal').innerHTML=`<div class="welcome-content"><div class="welcome-art"><span>🏝️</span><i class="welcome-spark one">✦</i><i class="welcome-spark two">✧</i></div><span class="modal-kicker">YOUR NEXT ADVENTURE STARTS HERE</span><h2 id="modal-title">Welcome to <em>WordQuest!</em></h2><p>Five floating islands. Twenty clues. One curious explorer. Learn to spot strong evidence, unpack an author’s purpose, and build your own clear explanations.</p><div class="welcome-tags"><span>🏗️ Text structure</span><span>🔬 Evidence & claims</span><span>🧩 Synthesis</span></div><button class="primary-button" id="start-exploring">START EXPLORING &nbsp; →</button></div>`;
  $('#start-exploring').addEventListener('click',()=>{closeModal();if(!localStorage.getItem('wordquest-started')){localStorage.setItem('wordquest-started','1');setTimeout(()=>openMission(0),350)}});
}
function showHelp(){
  $('#modal-backdrop').hidden=false;$('#modal').innerHTML=`<div class="modal-head"><button class="modal-close" aria-label="Close">×</button><span class="modal-kicker">QUICK FIELD GUIDE</span><h2 id="modal-title">How to play</h2><p class="modal-sub">Explore, think critically, and collect your knowledge gems.</p></div><div class="modal-body"><div class="help-list"><div class="help-item"><span class="help-number">01</span><div><b>Pick an island</b>Click a glowing island marker, choose a stop in your field guide, or use LET’S GO to head to your next quest.</div></div><div class="help-item"><span class="help-number">02</span><div><b>Read the clue carefully</b>Study the source, then select the strongest answer. You’ll get an explanation whether you’re right or still learning.</div></div><div class="help-item"><span class="help-number">03</span><div><b>Earn rewards & unlock the map</b>Answer correctly for 20 XP and 10 gems. Clear an island for bonus rewards and unlock the next one.</div></div><div class="help-item"><span class="help-number">04</span><div><b>Move your explorer</b>Use W A S D or arrow keys, or tap an open spot on the map. Press E near an island to explore it.</div></div></div><div class="tip-card">Your progress saves on this device. There is no penalty for a wrong answer—every explanation is a new clue!</div><div class="modal-actions"><small>GRADE 7 · INFORMATIONAL TEXT</small><button class="primary-button" id="got-it">GOT IT!</button></div></div>`;
  $('#modal').querySelector('.modal-close').addEventListener('click',closeModal);$('#got-it').addEventListener('click',closeModal);
}
const dailyQuestion={source:'“Across five trials, the class measured an average of 3°C cooler soil beneath the leaf-covered plot than beneath bare soil.”',label:'DAILY FIELD CHALLENGE · CHECK THE EVIDENCE',q:'Which statement is best supported by this result?',options:['Leaf cover was associated with cooler soil in these five trials.','Leaf cover always cools every soil by exactly 3°C.','The class prefers leaves to bare ground.'],answer:0,why:'The result supports a careful statement about these five trials. It does not prove an effect in every soil or reveal the class’s preferences.'};
function openDaily(){
  if(save.daily){showToast('✨ Daily challenge complete! Come back tomorrow for a new clue.');return}
  $('#modal-backdrop').hidden=false;let chosen=false;
  $('#modal').innerHTML=`<div class="modal-head"><button class="modal-close" aria-label="Close">×</button><span class="modal-kicker">⚡ DAILY FIELD CHALLENGE</span><h2 id="modal-title">One clue. A sharper reader.</h2><p class="modal-sub">Find the strongest claim the evidence can support.</p></div><div class="modal-body"><div class="source-card"><span class="source-label">${dailyQuestion.label}</span>${dailyQuestion.source}</div><p class="question-text">${dailyQuestion.q}</p><div class="options">${dailyQuestion.options.map((x,i)=>`<button class="option" data-answer="${i}"><span class="option-key">${String.fromCharCode(65+i)}</span><span>${x}</span></button>`).join('')}</div><div class="feedback" id="feedback" hidden></div><div class="modal-actions"><small>DAILY REWARD · 30 XP + 15 GEMS</small><button class="primary-button" id="daily-close" disabled>CLAIM REWARD</button></div></div>`;
  $('#modal').querySelector('.modal-close').addEventListener('click',closeModal);
  $('#modal').querySelectorAll('.option').forEach(el=>el.addEventListener('click',()=>{
    if(chosen)return;chosen=true;const choice=+el.dataset.answer,correct=choice===dailyQuestion.answer;
    $('#modal').querySelectorAll('.option').forEach((button,index)=>{button.disabled=true;if(index===dailyQuestion.answer)button.classList.add('correct');else if(index===choice)button.classList.add('incorrect')});
    const fb=$('#feedback');fb.hidden=false;fb.className=`feedback ${correct?'good':'try'}`;fb.innerHTML=`<strong>${correct?'Excellent evidence check!':'Let’s tighten that conclusion.'}</strong>${dailyQuestion.why}`;
    if(correct){save.xp+=30;save.gems+=15;save.daily=true;persist();sfx(700);$('#daily-close').textContent='REWARD CLAIMED ✓';showToast('⚡ +30 XP and +15 gems!')}
    else{$('#daily-close').disabled=false;$('#daily-close').textContent='CLOSE CHALLENGE'}
  }));$('#daily-close').addEventListener('click',closeModal);
}
function sfx(frequency){if(!soundOn)return;try{const audio=new AudioContext(),osc=audio.createOscillator(),gain=audio.createGain();osc.connect(gain);gain.connect(audio.destination);osc.frequency.value=frequency;gain.gain.setValueAtTime(.08,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.15);osc.start();osc.stop(audio.currentTime+.15);osc.onended=()=>audio.close()}catch{}}
function resizeCanvas(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvasW=rect.width;canvasH=rect.height;canvas.width=Math.round(canvasW*dpr);canvas.height=Math.round(canvasH*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function drawCloud(x,y,s){ctx.fillStyle='#ffffff';ctx.globalAlpha=.7;ctx.beginPath();ctx.ellipse(x,y,s*1.7,s*.52,0,0,Math.PI*2);ctx.ellipse(x-s*.5,y-s*.13,s*.72,s*.58,0,0,Math.PI*2);ctx.ellipse(x+s*.31,y-s*.29,s*.82,s*.78,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}
function drawPine(x,y,size,color){ctx.fillStyle='#466b72';ctx.fillRect(x-size*.1,y-size*.14,size*.2,size*.47);ctx.fillStyle=color;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x,y-size*(1.12-i*.3));ctx.lineTo(x-size*(.42-i*.08),y-size*(.22-i*.2));ctx.lineTo(x+size*(.42-i*.08),y-size*(.22-i*.2));ctx.closePath();ctx.fill()}}
function drawBuilding(x,y,size,color,kind){
  ctx.fillStyle='#d9c7a8';ctx.fillRect(x-size*.42,y-size*.1,size*.84,size*.54);
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x-size*.52,y-size*.1);ctx.lineTo(x,y-size*.57);ctx.lineTo(x+size*.52,y-size*.1);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff0c7';ctx.fillRect(x-size*.1,y+size*.12,size*.2,size*.32);
  ctx.fillStyle='#8ad2e5';ctx.fillRect(x-size*.31,y+size*.05,size*.13,size*.14);ctx.fillRect(x+size*.18,y+size*.05,size*.13,size*.14);
  if(kind==='structure'){ctx.fillStyle='#f1bd61';ctx.beginPath();ctx.arc(x,y-size*.53,size*.1,0,Math.PI*2);ctx.fill()}
}
function drawPlatform(i){
  const [nx,ny]=nodePositions[i],x=nx*canvasW,y=ny*canvasH,rx=Math.max(71,canvasW*.112),ry=Math.max(37,canvasH*.084),isle=islands[i];
  ctx.save();ctx.fillStyle='#344e7260';ctx.beginPath();ctx.ellipse(x+4,y+ry*.86,rx*.96,ry*.55,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=['#a67885','#729c8b','#b29472','#a4778b','#7793a4'][i];ctx.beginPath();ctx.moveTo(x-rx,y);ctx.bezierCurveTo(x-rx*.92,y+ry*.88,x-rx*.38,y+ry*1.5,x,y+ry*1.26);ctx.bezierCurveTo(x+rx*.54,y+ry*1.45,x+rx*.95,y+ry*.78,x+rx,y);ctx.closePath();ctx.fill();
  ctx.fillStyle=['#82d2a7','#9adba9','#e6ca86','#8dd9be','#b7d8e8'][i];ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffffff28';ctx.beginPath();ctx.ellipse(x-rx*.14,y-ry*.15,rx*.77,ry*.68,-.1,Math.PI,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#fff9';ctx.lineWidth=2;ctx.setLineDash([2,8]);ctx.lineCap='round';ctx.beginPath();ctx.ellipse(x,y,rx*.83,ry*.79,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  for(let n=0;n<4;n++){const px=x+Math.sin((i+1)*15+n*4)*rx*.73,py=y+Math.cos(n*5+i)*ry*.48;ctx.fillStyle=n%2?'#fff7dc':'#ffe89b';ctx.beginPath();ctx.arc(px,py,2.4,0,Math.PI*2);ctx.fill()}
  drawPine(x-rx*.56,y-ry*.09,Math.min(27,rx*.24),i===1?'#388b71':'#448e70');drawPine(x+rx*.63,y-ry*.1,Math.min(22,rx*.2),'#3b866f');
  drawBuilding(x-rx*.1,y-ry*.1,Math.min(34,rx*.3),isle.color,isle.kind);
  if(i===1){ctx.fillStyle='#516381';ctx.fillRect(x+rx*.34,y-ry*.58,3,ry*.48);ctx.strokeStyle='#fff2bd';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x+rx*.34,y-ry*.62,8,0,Math.PI*2);ctx.stroke()}
  if(i===2){ctx.fillStyle='#fff0bc';ctx.beginPath();ctx.arc(x+rx*.3,y-ry*.48,8,Math.PI,Math.PI*2);ctx.lineTo(x+rx*.3+8,y-ry*.48);ctx.fill()}
  if(i===3){ctx.globalAlpha=.45;ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x+rx*.34,y-ry*.12,13,ry*.72,0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
  if(i===4){ctx.fillStyle='#edf8ff';ctx.beginPath();ctx.moveTo(x+rx*.16,y-ry*.13);ctx.lineTo(x+rx*.37,y-ry*.78);ctx.lineTo(x+rx*.6,y-ry*.1);ctx.closePath();ctx.fill()}
  ctx.restore();
  const completed=save.completed.includes(i),available=unlocked(i),markX=x,markY=y-ry*.88;
  ctx.save();ctx.shadowColor=completed?'#38b78b':'#263d6740';ctx.shadowBlur=available?13:4;
  ctx.fillStyle=available?(completed?'#40bf91':'#fff'):'#ffffffc9';ctx.beginPath();ctx.arc(markX,markY,16,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  if(available){ctx.strokeStyle=completed?'#c8ffe4':isle.color;ctx.lineWidth=2;ctx.beginPath();ctx.arc(markX,markY,16,0,Math.PI*2);ctx.stroke();ctx.font='14px "Nunito",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(completed?'✓':isle.icon,markX,markY+.5);if(!completed)ctx.fillText(isle.icon,markX,markY+.5)}else{ctx.font='13px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🔒',markX,markY)}
  if(available){const label=isle.short;ctx.font='800 8px "DM Mono",monospace';const tw=ctx.measureText(label).width+13;roundedRect(markX-tw/2,markY-34,tw,14,5);ctx.fillStyle='#ffffffde';ctx.fill();ctx.fillStyle='#59677e';ctx.fillText(label,markX,markY-27)}
  ctx.restore();
}
function drawAvatar(x,y,t){
  const bob=Math.sin(t/140)*2;ctx.save();ctx.translate(x,y+bob);ctx.fillStyle='#24375335';ctx.beginPath();ctx.ellipse(0,13,10,4,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#526a8e';roundedRect(-7,-4,14,15,5);ctx.fill();ctx.fillStyle='#ffcf9e';ctx.beginPath();ctx.arc(0,-10,7.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#45385c';ctx.beginPath();ctx.arc(0,-13,7.8,Math.PI,Math.PI*2);ctx.quadraticCurveTo(8,-11,5,-10);ctx.lineTo(3,-12);ctx.lineTo(-5,-10);ctx.closePath();ctx.fill();
  ctx.fillStyle='#9ae7e0';ctx.beginPath();ctx.ellipse(0,-9,4.6,3.4,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#354f66';ctx.beginPath();ctx.arc(-1.5,-9,1,0,Math.PI*2);ctx.arc(2,-9,1,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#526a8e';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-5,1);ctx.lineTo(-7,8+(Math.sin(t/95)*2));ctx.moveTo(5,1);ctx.lineTo(7,8-(Math.sin(t/95)*2));ctx.stroke();
  ctx.strokeStyle='#e48e78';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-3,-6);ctx.lineTo(3,-6);ctx.stroke();ctx.restore();
}
function drawFrame(now){
  const dt=Math.min((now-lastFrame)/1000||0,.06);lastFrame=now;if(!canvasW||!canvasH)return;
  ctx.clearRect(0,0,canvasW,canvasH);
  // distant clouds drift gently through the bright sky
  for(let i=0;i<7;i++){const x=((i*.213*canvasW+now*.004*(i%2?1:-.6))%(canvasW+150))-65;drawCloud(x,canvasH*(.12+(i%4)*.09),18+(i%3)*8)}
  ctx.fillStyle='#fff7b7';ctx.globalAlpha=.76;ctx.beginPath();ctx.arc(canvasW*.85,canvasH*.16,25,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  // Curving stepping-stone route between the floating islands
  ctx.save();ctx.strokeStyle='#fffbd6';ctx.lineWidth=5;ctx.setLineDash([2,9]);ctx.lineCap='round';ctx.beginPath();nodePositions.forEach(([nx,ny],i)=>{const x=nx*canvasW,y=ny*canvasH+Math.max(35,canvasH*.084);if(!i)ctx.moveTo(x,y);else{const [px,py]=nodePositions[i-1];ctx.quadraticCurveTo((px+nx)*canvasW/2,(py+ny)*canvasH/2+Math.sin(i)*42,x,y)}});ctx.stroke();ctx.restore();
  const order=nodePositions.map((_,i)=>i).sort((a,b)=>nodePositions[a][1]-nodePositions[b][1]);order.forEach(drawPlatform);
  // Butterflies and small twinkles add life to the map.
  for(let i=0;i<4;i++){const x=(canvasW*(.11+i*.239)+Math.sin(now/700+i*3)*12),y=canvasH*(.24+(i%2)*.26)+Math.cos(now/800+i)*8;ctx.fillStyle=['#ffd265','#ff90a9','#8f80ff','#5abeb0'][i];ctx.beginPath();ctx.arc(x,y,2.7+Math.sin(now/130+i)*1.2,0,Math.PI*2);ctx.fill()}
  const targetX=player.tx*canvasW,targetY=player.ty*canvasH;const dx=targetX-player.x*canvasW,dy=targetY-player.y*canvasH,dist=Math.hypot(dx,dy);if(dist>2){const step=Math.min(dist,dt*canvasW*.39);player.x+=dx/canvasW*step/dist;player.y+=dy/canvasH*step/dist;player.walk+=dt*10}
  drawAvatar(player.x*canvasW,player.y*canvasH,now);
  if(dist<28){const nearby=nodePositions.findIndex(([x,y])=>Math.hypot((x-player.x)*canvasW,(y+.1-player.y)*canvasH)<48);if(nearby>=0&&unlocked(nearby)){ctx.fillStyle='#ffffffeb';roundedRect(player.x*canvasW-38,player.y*canvasH-38,76,20,6);ctx.fill();ctx.font='800 9px "DM Mono",monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#59677e';ctx.fillText('PRESS E',player.x*canvasW,player.y*canvasH-28)}}
  requestAnimationFrame(drawFrameWithInput);
}
const held=new Set();
window.addEventListener('keydown',event=>{
  const key=event.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(key))event.preventDefault();
  if(key==='e'){const i=nodePositions.findIndex(([x,y])=>Math.hypot((x-player.x)*canvasW,(y-.01-player.y)*canvasH)<58);if(i>=0)selectIsland(i);return}
  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key))held.add(key);
  if(key==='escape')closeModal();
});
window.addEventListener('keyup',event=>held.delete(event.key.toLowerCase()));window.addEventListener('blur',()=>held.clear());
function moveFromKeyboard(){const up=held.has('w')||held.has('arrowup'),down=held.has('s')||held.has('arrowdown'),left=held.has('a')||held.has('arrowleft'),right=held.has('d')||held.has('arrowright');if(!up&&!down&&!left&&!right)return;const dx=(right?1:0)-(left?1:0),dy=(down?1:0)-(up?1:0),len=Math.hypot(dx,dy)||1;player.tx=Math.max(.035,Math.min(.965,player.tx+dx/len*.0038));player.ty=Math.max(.12,Math.min(.89,player.ty+dy/len*.0038))}
// Let keyboard movement remain continuous and independent from the render's transition easing.
const baseDrawFrame=drawFrame;
function drawFrameWithInput(now){moveFromKeyboard();baseDrawFrame(now)}
canvas.addEventListener('pointerdown',event=>{
  const rect=canvas.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;
  const node=nodePositions.findIndex(([nx,ny])=>Math.hypot((nx-x)*canvasW,(ny-.09-y)*canvasH)<31);
  if(node>=0){selectIsland(node);return}
  player.tx=Math.max(.04,Math.min(.96,x));player.ty=Math.max(.17,Math.min(.88,y));
});
$('#quest-go').addEventListener('click',()=>{const i=islands.findIndex((_,index)=>!save.completed.includes(index));if(i<0){currentIsland=0;renderReplay(0)}else selectIsland(i)});
$('#help-button').addEventListener('click',showHelp);$('#daily-button').addEventListener('click',openDaily);
$('#sound-toggle').addEventListener('click',()=>{soundOn=!soundOn;$('#sound-toggle').textContent=soundOn?'♫':'♪';showToast(soundOn?'♫ Sound effects on':'♪ Sound effects off')});
$('#guide-toggle').addEventListener('click',showHelp);
$('.mobile-nav').addEventListener('click',event=>{const item=event.target.closest('span');if(!item)return;if(item.textContent.includes('WORLD'))window.scrollTo({top:0,behavior:'smooth'});else if(item.textContent.includes('GUIDE'))showHelp();else showToast(save.completed.length===5?'🏆 MASTER EXPOSITOR badge earned!':`${save.completed.length}/5 island badges earned so far.`)});
$('#modal-backdrop').addEventListener('click',event=>{if(event.target.id==='modal-backdrop')closeModal()});
window.addEventListener('resize',resizeCanvas);
updateUI();resizeCanvas();requestAnimationFrame(drawFrameWithInput);
if(!localStorage.getItem('wordquest-started'))showWelcome();
