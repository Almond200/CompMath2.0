// Deterministic coverage for ratings, canonical history and offline backup merges.
const assert = require('node:assert/strict');
const A = require('../js/arena');
const catalog = require('../js/problem-catalog');
global.ProblemCatalog = catalog;
global.MATH_PROBLEM_CATALOG = { aliases: { 'amc12-twin': 'amc10-original' } };
const state = A.merge(null, null);
A.start(state, 'geo', 'stretch', 3);
const session = state.session.id;
assert.deepEqual([state.session.focus, state.session.pace, state.session.length], ['mixed','matched',A.PLACEMENT_SIZE]);
assert.equal(A.PLACEMENT_SIZE, 15, 'placement has fifteen problems (owner, 2026-12-11)');
state.session.length = 6; // A saved session from the sequential placement flow.
const problem = (slug, elo = 1500, subjects = ['geo']) => ({ slug, identity: A.canonical(slug), elo, subjects });
function attempt(p, outcome, subjects = p.subjects) {
  state.session.slot = { slug: p.slug, identity: p.identity, draft: '' };
  return A.finishProblem(state, session, p, subjects, outcome, outcome === 'seen' ? '' : 'A');
}
attempt(problem('amc12-twin'), 'seen');
assert.equal(A.remaining(state), 6);
assert.equal(A.ratings(state.events).overall.count, 0);
assert.equal(attempt(problem('amc10-original'), 'correct'), false);
for (let i = 0; i < 6; i++) attempt(problem('math-' + i, 1500 + i * 100), i % 2 ? 'incorrect' : 'correct', ['geo','nt','geo']);
const stats = A.ratings(state.events);
assert.equal(stats.overall.wins, 3);
assert.equal(stats.subjects.get('geo').count, 6);
assert.equal(stats.subjects.get('nt').count, 6);
assert.equal(stats.subjects.has('alg'), false);
assert.equal(A.remaining(state), 0);
assert.equal(A.finishProblem(state, session, problem('math-5'), ['geo'], 'correct','A'), false);
const gain = (elo, outcome) => A.ratings([...state.events, { outcome, subjects:['alg'], elo }]).points.at(-1).delta;
assert(gain(2200,'correct') > gain(1200,'correct'));
assert(gain(1200,'incorrect') < gain(2200,'incorrect'));
for (const outcome of ['correct','incorrect']) {
  const r = A.ratings(state.events.slice(1).map(e => ({ ...e, outcome }))).overall.rating;
  assert(Number.isFinite(r) && (outcome === 'correct' ? r > 1800 : r < 1500));
}
const placed = A.merge(state, null);
placed.events.push(...Array.from({length:6},(_,i) => ({
  ...state.events[i+1], slug:'extension-'+i, identity:'extension-'+i, session:'placement-set', at:state.events.at(-1).at+i+1,
  elo:1200+i*200, placement:true
})));
// These answers were saved before placement grew to fifteen, so they carry no placement size.
placed.events = placed.events.map(({placementSize, ...event}) => event);
assert.equal(stats.baseline, null, 'an old six-question placement does not set the new baseline');
const calibrated = A.ratings(placed.events);
assert(calibrated.baseline);
assert.equal(calibrated.baseline.event,placed.events.at(-1),'completed twelve-question placements retain their full baseline');
const split = placed.events.map((event,i) => ({...event, session:i <= 10 ? 'earlier-placement' : 'last-placement'}));
assert.equal(A.ratings(split).baseline.event,split.at(-1),'older placement submissions remain part of one baseline');
assert.deepEqual([...calibrated.subjects].sort().map(([id,track]) => [id,track.rating,track.wins]),
  ['alg','cp','geo','nt'].map(id => [id,calibrated.baseline.rating,0]));
const newAnswer = {...placed.events.at(-1), outcome:'correct', subjects:['geo'], session:'rated-set', placement:false};
const updated = A.ratings([...placed.events, newAnswer]);
assert.equal(updated.subjects.get('geo').wins,1);
assert(updated.subjects.get('geo').rating > calibrated.baseline.rating);
assert.equal(updated.subjects.get('alg').rating,calibrated.baseline.rating);
assert.equal(updated.overall.rating,calibrated.baseline.rating,'one strong subject cannot lift overall Elo alone');
const weaker = A.ratings([...placed.events, {...newAnswer, outcome:'incorrect'}]);
assert.equal(weaker.overall.rating, Math.round((2*calibrated.baseline.rating + weaker.subjects.get('geo').rating)/3));
const noParticipation = placed.events.slice(-6).map(e => ({...e, outcome:'unanswered', answer:''}));
assert.equal(A.ratings([...state.events,...noParticipation]).baseline,null);
placed.session.closed = true;
A.start(placed, 'geo','stretch',3);
assert.equal(placed.session.placement, false);
const target = A.targetRating(calibrated,'geo','stretch');
const pool = [problem('near',target,['alg']), problem('far',target-300), problem('amc12-twin',target), problem('fit',target+2)];
const pick = (seen, s = placed.session) => A.choose(pool, new Set(seen), calibrated, s, p => p.subjects, () => 0);
assert.equal(pick(['amc10-original']).slug,'fit');
assert.equal(pick(pool.map(p=>p.identity)),null);
const lowRating = {overall:{rating:350}, subjects:new Map()};
assert.deepEqual(['warmup','matched','stretch'].map(pace => A.targetRating(lowRating,'mixed',pace)),[150,400,550]);
const balanced = {focus:'mixed',pace:'matched',placement:false,length:2};
const range = [problem('lower',320),problem('higher',480),problem('middle',400),problem('outside',505)];
assert.equal(A.choose(range,new Set(['lower']),lowRating,balanced,p=>p.subjects,()=>0,[range[0]]).slug,'higher');
assert.equal(A.choose(range,new Set(['lower','higher','middle']),lowRating,balanced,p=>p.subjects,()=>0).slug,'outside');
const topicPool = [
  {...problem('usual',400), tree:['geo.other']},
  {...problem('weak',455), tree:['geo.weak']},
  {...problem('weak-outside',501), tree:['geo.weak']},
  {...problem('known-twin',400), identity:'amc12-twin', tree:['geo.weak']},
  {...problem('another-subject',400,['alg']), tree:['geo.weak']}
];
const chooseTopic = (seen, weakTopics, placement = false) => A.choose(topicPool, new Set(seen), lowRating,
  {...balanced, focus:'geo', placement}, p=>p.subjects, ()=>0, [], weakTopics)?.slug;
const weakTopics = new Set(['geo.weak']);
assert.equal(chooseTopic(['amc10-original']), 'usual', 'ordinary slots use the closest difficulty');
assert.equal(chooseTopic(['amc10-original'], weakTopics), 'weak', 'a targeted slot favors a fresh in-range problem');
assert.equal(chooseTopic(['amc10-original','weak'], weakTopics), 'usual', 'exhausted in-range topics fall back to the usual draw');
assert.equal(chooseTopic(['amc10-original'], weakTopics, true), 'usual', 'placement uses the regular adaptive draw');
assert.equal(A.merge(state,state).events.length,7);
const twin = {...state.events[0], identity:'amc10-original',slug:'amc10-original', outcome:'correct', answer:'B'};
const other = {version:1, session:null, events:[twin]};
assert.deepEqual(A.merge(other,state).events,A.merge(state,other).events);
assert.equal(A.merge(state,other).events.filter(e=>e.slug.includes('amc')).length,1);
assert.equal(A.merge(state,other).events.find(e=>e.slug.includes('amc')).outcome,'correct');
// Two problems answered in one placement and linked as one question later: merging keeps both, so the placement stays complete.
const linkedLater = { version:1, session:null, events: ['amc10-original','amc12-copy',...Array.from({length:13},(_,i)=>'old-'+i)].map((slug,i) =>
  ({session:'old-placement', identity:slug, slug, elo:1500, subjects:['alg'], outcome:i%2?'correct':'incorrect', answer:'A', at:1000+i, placement:true, placementSize:15})) };
MATH_PROBLEM_CATALOG.aliases['amc12-copy'] = 'amc10-original';
for (const again of [A.merge(null,linkedLater), A.merge(linkedLater,linkedLater), A.merge(A.merge(null,linkedLater),linkedLater)]) {
  assert.equal(again.events.length,15);
  assert.equal(A.ratings(again.events).baseline.rating, A.ratings(linkedLater.events).baseline.rating);
}
const unfinished = {...linkedLater, events:linkedLater.events.slice(0,14)};
assert.equal(A.ratings(A.merge(unfinished,unfinished).events).baseline,null,'an unfinished placement stays unfinished');
assert.throws(()=>A.merge(state,{version:2,events:[]}));
assert.throws(()=>A.merge(state,{version:1,events:[{slug:'bad'}]}));
async function checkHistory() {
  const sharedActivity = require('../js/learning-activity');
  const history = await sharedActivity.history({storage:{getItem:k=>k===A.KEY?JSON.stringify(state):null}, arena:A, canonical:A.canonical});
  assert.equal(history.filter(e=>e.type==='attempt').length,6);
  assert.equal(history.find(e=>e.outcome==='seen').canonicalId,'amc10-original');
  const recs = A.recommendations([...history,
    {kind:'problem',source:'arena',canonicalId:'math-1',item:'duplicate',at:Date.now()+1,outcome:'correct'},
    {kind:'problem',source:'arena',canonicalId:'blank',item:'blank',at:0,outcome:'unanswered',placement:true}],
    id => ({tree: [id==='duplicate' ? 'alg.rates' : 'geo.length']}));
  assert.deepEqual(recs.map(r=>[r.id,r.attempts,r.misses]),[['geo.length',5,2]]);
  const placementState = A.merge(null, null);
  A.start(placementState, 'mixed', 'matched', 5);
  const p = problem('placement-question');
  placementState.session.slot = {...p,draft:'A'};
  const id = placementState.session.id;
  A.placeAnswer(placementState, id, p, p.subjects, 'incorrect', 'A', false);
  assert.equal(placementState.session.slot.firstMiss, 'A');
  assert.equal(placementState.session.slot.draft, '');
  assert.equal(placementState.events.length, 0);
  assert.equal(A.placeAnswer(placementState, id, p, p.subjects, 'correct', 'B', false), false, 'stale first try cannot finish retry');
  A.placeAnswer(placementState, id, p, p.subjects, 'correct', 'B', true);
  assert.equal(placementState.events.length, 1);
  assert.equal(placementState.events[0].outcome, 'correct');
  assert.equal(placementState.events[0].firstMiss, 'A');

  const timed = A.merge(placed, null);
  timed.session.closed = true;
  A.start(timed, 'geo', 'stretch', 5);
  const roundId = timed.session.id, now = Date.now();
  A.openRound(timed, roundId, [problem('amc10-original'), problem('one', 980), problem('two', 1900), problem('three', 2600), problem('four', 3100)], now);
  const round = timed.session.round;
  assert.deepEqual(round.items.map(i => i.slug), ['one','two','three','four']);
  assert.equal(round.limitMs, (3 + 6 + 10 + 15) * 60000);
  assert.equal(round.deadline, now + round.limitMs);
  assert.deepEqual([1249,1250,1849,1850,2249,2250,2799,2800,3399,3400].map(A.problemMinutes),
    [3,4,4,6,6,10,10,15,15,20], 'pacing increases with difficulty only');
  const geometry = A.merge(placed, null);
  geometry.session.closed = true;
  A.start(geometry, 'geo', 'matched', 3);
  A.openRound(geometry, geometry.session.id, ['a','b','c'].map(id => problem('geometry-' + id, 2650, ['geo'])), now);
  assert.equal(geometry.session.round.deadline, now + 30 * 60000);
  A.checkRoundAnswer(timed, roundId, 'three', {outcome:'incorrect', answer:'D'}, now);
  assert.equal(round.items[2].firstMiss,'D');
  assert.equal(round.items[2].outcome,undefined);
  A.checkRoundAnswer(timed, roundId, 'three', {outcome:'correct', answer:'C'}, now,true);
  assert.equal(A.checkRoundAnswer(timed, roundId, 'three', {outcome:'incorrect', answer:'D'}, now), false);
  A.checkRoundAnswer(timed, roundId, 'one', {outcome:'seen', answer:''}, now);
  round.items[1].draft = 'B';
  assert.equal(timed.events.length, placed.events.length, 'checking an answer does not change Elo before set submission');
  assert.equal(A.checkRoundAnswer(timed, roundId, 'four', {outcome:'correct', answer:'E'}, round.deadline), false);
  A.submitRound(timed, roundId, (_,answer) => answer && {outcome:'incorrect',answer}, round.deadline);
  assert.deepEqual(timed.events.slice(-4).map(e => [e.slug,e.outcome,e.answer,e.timedOut]),
    [['one','seen','',true],['two','incorrect','B',true],['three','correct','C',true],['four','unanswered','',true]]);
  assert.equal(A.submitRound(timed, roundId, () => null), false);
  assert.deepEqual(A.merge(timed, timed), timed, 'backup restores the complete scored set once');
  const single = A.merge(null,null);
  A.start(single,'mixed','matched',5);
  const setId = single.session.id;
  const mixed = Array.from({length:A.PLACEMENT_SIZE},(_,i) => problem('mix-'+i,650+i*145,['geo']));
  assert.equal(A.openRound(single,setId,mixed.slice(0,9),now),false);
  A.openRound(single,setId,mixed.slice(0,1),now);
  const legacy = structuredClone(single);
  legacy.session.length = 12;
  assert.equal(A.placementLength(A.merge(legacy,null)),A.PLACEMENT_SIZE,'an active twelve-question placement takes the current size');
  const earlier = structuredClone(single);
  earlier.session.length = 10;
  assert.equal(A.placementLength(earlier),A.PLACEMENT_SIZE,'an active ten-question placement grows to fifteen');
  legacy.session.round.items.push(...Array.from({length:A.PLACEMENT_SIZE},(_,i) => ({...problem('legacy-'+i),draft:i === A.PLACEMENT_SIZE-1 ? 'B' : ''})));
  assert.equal(A.placementLength(legacy),A.PLACEMENT_SIZE+1,'a question already opened is kept');
  const initial = A.placementStats(single).overall.rating;
  assert.equal(A.advancePlacement(single,setId,0,mixed[1],now),false);
  A.checkRoundAnswer(single,setId,'mix-0',{outcome:'incorrect',answer:'A'},now);
  assert.equal(single.session.round.items[0].firstMiss,'A');
  assert.equal(A.checkRoundAnswer(single,setId,'mix-0',{outcome:'correct',answer:'B'},now),false);
  A.checkRoundAnswer(single,setId,'mix-0',{outcome:'correct',answer:'B'},now,true);
  assert(A.placementStats(single).overall.rating < initial, 'a retry on an easy question can lower the estimate');
  assert.equal(A.advancePlacement(single,setId,0,mixed[0],now),false);
  for (let i=1; i<mixed.length; i++) {
    A.advancePlacement(single,setId,i-1,mixed[i],now);
    assert.equal(A.placementIndex(single.session.round),i);
    assert.equal(A.checkRoundAnswer(single,setId,mixed[i-1].slug,{outcome:'correct',answer:'B'},now),false);
    A.checkRoundAnswer(single,setId,mixed[i].slug,{outcome:'incorrect',answer:''},now);
  }
  assert(A.roundComplete(single.session));
  assert.equal(A.submissionAt(single.session),now+3000);
  A.submitRound(single,setId,() => null,now);
  assert.equal(single.events[0].outcome,'correct');
  assert.equal(single.events[0].firstMiss,'A');
  assert.equal(A.ratings(single.events).baseline.event.session,setId);
  assert(single.events.every(e => e.placementSize === A.PLACEMENT_SIZE), 'new placement answers record the placement size');
  assert.equal(A.ratings(single.events.slice(0,10)).baseline,null,'ten answers do not finish a fifteen-problem placement');
  assert(A.ratings(single.events.slice(0,10).map(({placementSize,...e}) => e)).baseline,'a ten-problem placement finished earlier keeps its baseline');
  assert.equal(A.ratings(single.events.map(e => ({...e,outcome:'unanswered',answer:''}))).baseline,null);
  const partial = {version:1,session:null,events:single.events.slice(0,4).map((e,i)=>
    i === 3 ? {...e,outcome:'unanswered',answer:''} : e)};
  A.start(partial,'geo','matched',5);
  assert.equal(partial.session.length,A.PLACEMENT_SIZE-3,'only remaining placement problems are generated');
  A.openRound(partial,partial.session.id,[problem('fresh-placement')]);
  assert.equal(partial.session.length,A.PLACEMENT_SIZE-3);
  assert.equal(A.submitRound(partial,partial.session.id,()=>null),false,'unfinished placement cannot submit');
  assert.equal(partial.session.closed,false);
  assert.equal(A.ratings(partial.events).overall.count,3,'legacy blank placement problems do not supply placement evidence');
  const answeredBackup = {...single.events[1],outcome:'correct',answer:'A',at:single.events[1].at+10};
  const withBlank = {...single, events:single.events.map(e=>e.slug==='mix-1'?{...e,outcome:'unanswered'}:e)};
  assert.equal(A.merge(withBlank,{version:1,events:[answeredBackup],session:null}).events.find(e=>e.slug==='mix-1').outcome,'correct');
  // The same average Elo and score can still give different baselines when difficulty distributions differ.
  const narrow = single.events.map(e => ({...e, elo:1500}));
  const varied = single.events.map((e,i) => ({...e, elo:1500 + (i < mixed.length/2 ? -700 : 700)}));
  assert.notEqual(A.ratings(narrow).baseline.rating,A.ratings(varied).baseline.rating);
  const six = A.ratings([...placed.events, ...Array.from({length:6},(_,i) => ({...newAnswer,slug:'rated-'+i,identity:'rated-'+i}))]);
  assert.equal(six.subjects.get('geo').wins,A.SUBJECT_PROVISIONAL);
  assert.equal(six.subjects.get('alg').wins,0);
  const lowPlacement = single.events.map(event => ({...event, outcome:'incorrect', elo:550}));
  const lowBaseline = A.ratings(lowPlacement).baseline.rating;
  assert(lowBaseline < 100, 'placement can estimate a rating below 100');
  const lowRated = A.ratings([...lowPlacement,{...newAnswer, outcome:'incorrect', elo:lowBaseline, subjects:['geo']}]);
  assert(lowRated.subjects.get('geo').rating < lowBaseline, 'rated misses still lower a rating below 100');
  const floorPlacement = lowPlacement.map(event => ({...event, elo:200}));
  const miss = {...newAnswer, outcome:'incorrect', elo:200, subjects:['geo']};
  const atFloor = A.ratings([...floorPlacement, miss]);
  assert.equal(atFloor.baseline.rating, 0, 'placement is bounded at zero');
  assert.equal(atFloor.subjects.get('geo').rating, 0, 'a miss at zero cannot lower the rating');
  assert.equal(atFloor.overall.rating, 0);
  assert(atFloor.points.every(point => point.rating >= 0));
  assert.equal(A.targetRating(atFloor, 'geo', 'warmup'), 0);
  const crossedFloor = A.ratings([...lowPlacement.map(event => ({...event, elo:475})), {...miss, elo:20}]);
  assert.equal(crossedFloor.subjects.get('geo').rating, 0, 'a loss can reach zero from a positive rating');
  const recovering = A.ratings([...floorPlacement, miss, {...miss, slug:'recover', outcome:'correct'}]);
  assert(recovering.subjects.get('geo').rating > 0, 'a solve can raise the rating immediately from zero');
  const day = 86400000, nowForStudy = 120 * day;
  const subjectIds = ['alg','cp','geo','nt'];
  const practicePriority = (adjustments = {}, olderSubject) => A.suggestedSubject({
    overall: {rating:1500},
    subjects:new Map(subjectIds.map(id => [id,{rating:1500,count:10,wins:6,...adjustments[id]}])),
    points:subjectIds.map(id => ({event:{subjects:[id],outcome:'correct',at:nowForStudy - (id === olderSubject ? 14 * day : 0)}}))
  },nowForStudy);
  assert.equal(practicePriority({geo:{rating:1350}}),'geo','a lower rating guides training when coverage is similar');
  assert.equal(practicePriority({geo:{rating:1350}},'cp'),'cp','a long gap can outweigh a moderate rating difference');
  assert.equal(practicePriority({nt:{wins:3}}),'nt','a provisional subject gets a boost');
  assert.equal(practicePriority({cp:{count:7}}),'cp','fewer rated attempts make a subject a better next choice');
  // Straight after placement all four ratings are equal, so the placement answers choose.
  const placedPoints = subjectIds.map(id => ({calibration:true,
    event:{subjects:[id],outcome:id === 'cp' ? 'incorrect' : 'correct',elo:1500,answer:'1',at:nowForStudy}}));
  assert.equal(A.suggestedSubject({overall:{rating:1500},baseline:{rating:1500},points:placedPoints,
    subjects:new Map(subjectIds.map(id => [id,{rating:1500,count:0,wins:0}]))},nowForStudy),'cp','placement misses guide the first suggestion');
  const studyHistory = [
    ...Array.from({length:4},(_,i) => ({kind:'problem',source:'arena',item:'old-'+i,outcome:'incorrect',at:i*day})),
    {kind:'problem',source:'arena',item:'today',outcome:'incorrect',at:nowForStudy}
  ];
  const study = A.recommendations(studyHistory,id => ({tree:[id === 'today' ? 'geo.new' : 'geo.old']}),nowForStudy);
  assert.equal(study[0].id,'geo.new');
  assert.deepEqual(study[0].examples.map(event=>event.item),['today']);
  const half = A.ratings([...placed.events,{...newAnswer,firstMiss:'A'}]);
  assert(half.subjects.get('geo').rating > weaker.subjects.get('geo').rating);
  assert(half.subjects.get('geo').rating < updated.subjects.get('geo').rating);
  // A second-try multiple-choice solve is mostly a guess: it costs a little rating, less than a miss;
  // a typed second try earns half a win.
  const typedRetry = A.ratings([...placed.events,{...newAnswer,firstMiss:'12'}]);
  const geoOf = r => r.subjects.get('geo').rating, missGeo = geoOf(weaker), base = calibrated.baseline.rating;
  assert(geoOf(typedRetry) > base, 'a typed second try gains');
  assert(geoOf(half) < base && geoOf(half) > missGeo, 'a multiple-choice second try loses, but less than a miss');
  assert(base - geoOf(half) <= 0.5 * (base - missGeo), 'it loses well under a miss (rounded to whole Elo)');
  // With the answer keys loaded, a first-try multiple-choice solve gains less than a typed one.
  global.PracticeSessions = {officialKey: slug => slug.startsWith('mc-') ? 'B' : '7',
    choiceAnswers: slug => slug.startsWith('mc-') ? ['B'] : [], allowsMultipleChoices: () => false};
  const typedFirst = A.ratings([...placed.events,{...newAnswer,slug:'typed-1',identity:'typed-1'}]);
  const choiceFirst = A.ratings([...placed.events,{...newAnswer,slug:'mc-1',identity:'mc-1'}]);
  const choiceMiss = A.ratings([...placed.events,{...newAnswer,slug:'mc-1',identity:'mc-1',outcome:'incorrect'}]);
  const choiceRetry = A.ratings([...placed.events,{...newAnswer,slug:'mc-1',identity:'mc-1',firstMiss:'C'}]);
  assert(geoOf(choiceFirst) > base && geoOf(choiceFirst) - base < geoOf(typedFirst) - base, 'limited first-try gain');
  assert.equal(geoOf(choiceMiss), missGeo, 'a multiple-choice miss costs what any miss costs');
  assert(geoOf(choiceRetry) < base && geoOf(choiceRetry) > missGeo);
  // Selection serves a typed-answer question in the band before any multiple-choice one.
  const band = [{slug:'mc-near',identity:'mc-near',elo:base},{slug:'typed-near',identity:'typed-near',elo:base+90},
    {slug:'typed-far',identity:'typed-far',elo:base+400}];
  const pickSession = {focus:'geo',pace:'matched',placement:false,length:3};
  const statsNow = A.ratings(placed.events);
  for (let i = 0; i < 5; i++)
    assert.equal(A.choose(band,new Set(),statsNow,pickSession,() => ['geo'],Math.random).slug,'typed-near');
  assert.equal(A.choose(band.filter(p => p.slug !== 'typed-near'),new Set(),statsNow,pickSession,() => ['geo'],Math.random).slug,
    'mc-near','with no typed question in the band, a multiple-choice one in the band beats a far typed one');
  delete global.PracticeSessions;
  const retryStudy = A.recommendations([{kind:'problem',source:'arena',item:'retry',outcome:'correct',retry:true,at:nowForStudy}],
    () => ({tree:['geo.retry']}),nowForStudy);
  assert.equal(retryStudy[0].examples[0].item,'retry');
  const skippedStudy = A.recommendations([
    {kind:'problem',source:'arena',item:'skipped',outcome:'unanswered',at:nowForStudy},
    {kind:'problem',source:'arena',item:'old-placement',outcome:'unanswered',placement:true,at:nowForStudy},
    {kind:'problem',source:'arena',item:'missed',outcome:'incorrect',at:nowForStudy},
  ],id => ({tree:[id]}),nowForStudy);
  assert.deepEqual(skippedStudy.map(topic => topic.id),['missed','skipped']);
  const equallyRecent = [
    {kind:'problem',source:'arena',item:'unmarked',outcome:'incorrect',at:nowForStudy},
    {kind:'problem',source:'practice',item:'slip',outcome:'incorrect',mistakes:['carelessness'],at:nowForStudy},
    {kind:'problem',source:'arena',item:'gap',outcome:'incorrect',mistakes:['concept'],at:nowForStudy},
    {kind:'problem',source:'practice',item:'ran-out',outcome:'unanswered',mistakes:['timing'],at:nowForStudy},
  ];
  const markedStudy = A.recommendations(equallyRecent,id => ({tree:[id]}),nowForStudy);
  assert.deepEqual(markedStudy.map(r => r.id),['gap','unmarked'],'Practice mistakes do not create Arena weaknesses');
  assert.equal(markedStudy[1].recentMisses,1,'unmarked misses keep their usual weight');
  assert.equal(markedStudy[0].misses,1,'marking strengthens one result without creating another attempt');
  const afterPracticeSolve = A.recommendations([...equallyRecent,
    {...equallyRecent[2],source:'practice',outcome:'correct',at:nowForStudy+1}
  ],id => ({tree:[id]}),nowForStudy);
  assert.deepEqual(afterPracticeSolve,markedStudy,'a later Practice solve does not clear an Arena weakness');
  const firstTryOnly = A.recommendations([{...equallyRecent[2],outcome:'correct'}],id => ({tree:[id]}),nowForStudy);
  assert.equal(firstTryOnly.length,0,'an obsolete label on a first-try solve is ignored');
  const candidate = (item,outcome = 'incorrect',daysAgo = 0,mistakes) =>
    ({kind:'problem',source:'arena',item,outcome,at:nowForStudy - daysAgo * day,mistakes});
  const lookup = id => ({tree:[id], cards:id.startsWith('shared-') ? ['shared-card'] : []});
  const fresh = [candidate('new-a'),candidate('new-b'),candidate('new-c'),candidate('new-d')];
  assert.deepEqual(A.studyRecommendations([...fresh,candidate('old','incorrect',80)],lookup,nowForStudy).map(row => row.id),
    fresh.map(event => event.item), 'the ranked list includes all current recommendations');
  assert.equal(A.studyRecommendations([candidate('old','incorrect',40)],lookup,nowForStudy).length,0);
  const firstRetry = {...candidate('shared-first','correct'),retry:true};
  assert.deepEqual(A.studyRecommendations([firstRetry],lookup,nowForStudy).map(row => row.kind),['topic','card'],
    'a first retry can surface a topic and a relevant card');
  const firstSkip = {...candidate('new-skip','unanswered'),source:'practice',session:'set-1'};
  const unfinished = Array.from({length:30}, (_,i) => ({...firstSkip,item:'blank-'+i}));
  const sameTopic = () => ({tree:['shared-topic'], cards:['shared-card']});
  assert.deepEqual(A.studyRecommendations(unfinished,sameTopic,nowForStudy),[]);
  const submitted = {...firstSkip,outcome:'incorrect'};
  assert.equal(A.studyEvidence(submitted),0.05);
  assert.deepEqual(A.studyRecommendations([submitted],lookup,nowForStudy),[]);
  assert.equal(A.studyEvidence({...firstSkip,mistakes:['unsure']}),0);
  assert.equal(A.studyEvidence({...firstSkip,mistakes:['unsure'],followUps:{unsure:['shared-card']}}),0.25);
  assert.equal(A.studyRecommendations([{...firstSkip,mistakes:['starting']}],lookup,nowForStudy)[0].id,'new-skip');
  assert.equal(A.studyEvidence({...submitted,mistakes:['concept']}),1);
  assert.equal(A.studyEvidence({...firstSkip,setKind:'mock'}),0.2);
  const experienced = Array.from({length:40},(_,i) => candidate('clean-' + i,'correct'));
  assert.equal(A.studyRecommendations([...experienced.slice(0,20),candidate('new-miss')],lookup,nowForStudy)[0].id,'new-miss',
    'a single fresh miss still counts while evidence is building');
  const withSupport = [...experienced,...fresh,candidate('shared-a'),candidate('shared-b','incorrect',3,['starting','carelessness']),
    candidate('shared-c','incorrect',70)];
  const ranked = A.studyRecommendations(withSupport,lookup,nowForStudy);
  assert.deepEqual(ranked.map(row => [row.kind,row.id]),[['card','shared-card']], 'repeat evidence can promote a card across topics');
  assert(!A.studyRecommendations([...experienced,candidate('shared-a'),candidate('shared-b','incorrect',50)],lookup,nowForStudy).length,
    'one fresh mistake plus old data is insufficient with an established history');
  const seasoned = [...experienced,...Array.from({length:20},(_,i) => candidate('earlier-' + i,'correct',20))];
  assert.deepEqual(A.studyRecommendations([...seasoned,...withSupport],lookup,nowForStudy).map(row => row.id), ranked.map(row => row.id),
    'adding experience past the threshold does not tighten recommendations further');
  // A supporting card cited across many problems (weight below 1) ranks under the topics actually
  // missed, and needs more misses than they do; a fully weighted card is unchanged.
  const twoMisses = [candidate('shared-x'),candidate('shared-y')];
  const unweighted = A.studyRecommendations(twoMisses,lookup,nowForStudy);
  assert.equal(unweighted[0].id,'shared-card','without weights the shared card leads');
  A.setCardWeight(id => id === 'shared-card' ? 0.23 : 1);
  const weighted = A.studyRecommendations(twoMisses,lookup,nowForStudy);
  assert.deepEqual(weighted.map(row => row.kind),['topic','topic','card'],'a common supporting card ranks below the missed topics');
  assert(weighted[2].recentMisses < weighted[0].recentMisses / 2,'its evidence is scaled by its weight');
  A.setCardWeight(id => id === 'support' ? 0.5 : 1);
  const severalMain = A.studyTargets({tree:[],mainCards:['primary-a','primary-b'],cards:['primary-a','support']});
  assert.deepEqual(severalMain, [
    {kind:'card',id:'primary-a',weight:1},
    {kind:'card',id:'primary-b',weight:1},
    {kind:'card',id:'support',weight:0.5}
  ], 'each main card appears once and supporting cards retain their study weight');
  A.setCardWeight(null);
  assert.equal(A.studyRecommendations(twoMisses,lookup,nowForStudy)[0].id,'shared-card','clearing the weight restores full weight');
  const followUpRow = reason => A.studyRecommendations([{
    ...candidate('shared-x','incorrect',0,[reason]), followUps:{[reason]:['support']}
  }],lookup,nowForStudy)[0];
  assert.equal(followUpRow('concept').id,'support','explicitly selected skills can outrank inferred main cards');
  assert(followUpRow('concept').recentMisses > followUpRow('timing').recentMisses);
  assert.equal(followUpRow('concept').attempts,1);
  const ordinary = A.recommendations([candidate('new-a')],lookup,nowForStudy)[0].recentMisses;
  const marked = A.recommendations([candidate('new-a','incorrect',0,['starting'])],lookup,nowForStudy)[0].recentMisses;
  const combined = A.recommendations([candidate('new-a','incorrect',0,['starting','carelessness'])],lookup,nowForStudy)[0].recentMisses;
  assert(ordinary < marked && marked < combined && combined < 2);
  console.log('Arena placement, Elo, independent subjects, options, known problems, shared activity, recommendations and backup merging passed.');
}
checkHistory().catch(error => { console.error(error); process.exitCode = 1; });

{ // An easy start: the first five placement problems climb from 800 by results, then the usual draw takes over.
  const easy = A.merge(null, null);
  A.start(easy, 'mixed', 'matched', 5, true);
  assert.equal(easy.session.easy, true);
  assert.equal(A.PLACEMENT_SIZE, easy.session.length);
  const pool = Array.from({length:60}, (_, i) => ({slug:'e'+i, identity:'e'+i, elo:400+i*50, subjects:['geo'], tree:['geo'], choice:false}));
  const next = picked => A.choose(pool, new Set(picked.map(p => p.identity)), A.ratings([]), easy.session, p => p.subjects, () => 0, picked).elo;
  const at = (elo, outcome, firstMiss) => ({identity:'x'+elo, elo, outcome, firstMiss});
  assert.equal(next([]), 800);
  assert.equal(next([at(800,'correct')]), 950);
  assert.equal(next([at(800,'correct','1')]), 800);
  assert.equal(next([at(800,'incorrect')]), 650);
  assert.equal(next(Array.from({length:5}, () => at(800,'incorrect'))), 1750, 'the sixth problem is drawn as usual');
  const usual = A.merge(null, null);
  A.start(usual, 'mixed', 'matched', 5);
  assert.equal('easy' in usual.session, false);
}

// Results given seconds apart nearly tie, and the order of the suggestions stays the same as the clock moves on.
{
  let seed = 7;
  const random = n => (seed = (seed * 48271) % 2147483647) % n;
  for (let trial = 0; trial < 200; trial++) {
    const problems = {};
    let at = 1767330000000;
    const history = Array.from({length:15}, (_, i) => {
      const item = 'near-tie-' + i;
      problems[item] = {slug:item, tree:['t' + random(8)], cards:['c' + random(8)], mainCards:[], alternateCards:[]};
      return {kind:'problem', source:'arena', session:'s', reviewNumber:i + 1, item, at:at += 500 + random(700),
        outcome:random(5) ? 'incorrect' : 'correct'};
    });
    const order = now => A.studyRecommendations(history, slug => problems[slug], now).map(row => row.kind + row.id);
    assert.deepEqual(order(at + 9000), order(at + 5000), 'the order of near ties does not depend on the moment');
  }
}
