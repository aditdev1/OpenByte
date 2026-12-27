import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bank, dailyRound, dayKey, matchedAnswer, nextDaily, prompts, roundScore, shareResult, submitAnswer, unlimitedRound, focusedRoster, isFocusedPrompt } from '../lib/bytedepth/game.ts';
import { buildRecognizer, normalize } from '../lib/bytedepth/recognition.ts';
import { topic } from '../lib/bytedepth/rotation.ts';
import { ranks } from '../lib/bytedepth/ranks.ts';
import { decodeProgress, freshProgress, personalStats, recordUnlimited } from '../lib/bytedepth/storage.ts';
import { migrateProgress } from '../lib/bytedepth/migrate.ts';
import { dailyRound as oldDaily } from '../lib/bytedepth/legacy/game.ts';

const perfect = ids => ({ ids, answers: ids.map(id => submitAnswer(id, bank.get(id).answers.find(a => a.rank === 5).answer)) });

test('every prompt has many explained answers across all six ranks and no internal alias collisions', () => {
  assert.equal(bank.size, prompts.length);
  assert.equal(new Set(prompts.map(prompt => prompt.title)).size, prompts.length);
  let associations = 0;
  for (const prompt of prompts) {
    assert.match(prompt.title, /^Name /);
    assert.ok(prompt.answers.length >= 8);
    assert.equal(new Set(prompt.answers.map(answer => answer.rank)).size, 6);
    assert.equal(new URL(prompt.source).protocol, 'https:');
    assert.equal(new Set(prompt.answers.map(a => a.id)).size, prompt.answers.length, prompt.id + ': duplicate historical ID');
    const terms = new Map();
    for (const item of prompt.answers) {
      assert.ok(item.explanation.length >= 30);
      if (item.source) assert.equal(new URL(item.source).protocol, 'https:');
      for (const term of [item.answer, ...item.aliases]) {
        assert.equal(submitAnswer(prompt.id, term.toUpperCase()).answerId, item.id);
        const key = normalize(term);
        assert.ok(!terms.has(key) || terms.get(key) === item.id, `${prompt.id}: ${term} is ambiguous`);
        terms.set(key, item.id);
      }
    }
    associations += terms.size;
  }
  assert.ok(prompts.length >= 100);
  assert.ok(associations >= 2700);
});

test('every prompt accepts a familiar answer for at least 10 points', () => {
  const beginnerAnswers = {
    language: 'Scratch',
    'linux-distro': 'Chrome OS',
    database: 'Google Sheets',
    kernel: 'Windows',
    'web-framework': 'HTML',
    editor: 'Scratch',
    runtime: 'Chrome',
    protocol: 'wifi',
    'cpu-architecture': 'CPU',
    sensor: 'camera',
    filesystem: 'Google Drive',
    component: 'battery',
    defense: 'password',
    sorting: 'A to Z',
    ml: 'ChatGPT',
    'data-structure': 'list',
    'graph-algorithm': 'Google Maps',
    compression: 'zip file',
  };
  for (const prompt of prompts) {
    const example = prompt.answers.find(answer => answer.rank === 0);
    assert.ok(example, prompt.id + ': missing beginner example');
    const outcome = submitAnswer(prompt.id, example.answer);
    assert.equal(outcome.mark, 'correct', prompt.id + ': example must be accepted');
    assert.equal(roundScore({ ids: [prompt.id], answers: [outcome] }), 10);
  }
  for (const [id, guess] of Object.entries(beginnerAnswers)) {
    const outcome = submitAnswer(id, guess);
    assert.equal(outcome.mark, 'correct', `${id}: ${guess}`);
    assert.equal(roundScore({ ids: [id], answers: [outcome] }), 10);
  }
});

test('different valid answers to the same prompt can award 10 or 100 points', () => {
  for (const [guess, points] of [['Python', 10], ['Mercury', 100]]) {
    const outcome = submitAnswer('language', guess);
    assert.equal(outcome.mark, 'correct');
    assert.equal(roundScore({ ids: ['language'], answers: [outcome] }), points);
  }
});

test('verified aliases, meaningful punctuation, and prompt boundaries', () => {
  assert.equal(submitAnswer('language', ' C++ ').answerId, 'C++');
  assert.equal(submitAnswer('language', ' C PLUS PLUS ').answerId, 'C++');
  assert.equal(submitAnswer('language', 'C+').mark, 'missed');
  assert.equal(submitAnswer('language', 'C#').answerId, 'C#');
  assert.equal(submitAnswer('runtime', '.nEt').answerId, '.NET');
  assert.equal(submitAnswer('runtime', 'NET').mark, 'missed');
  assert.equal(submitAnswer('number-base', 'base -2').answerId, 'Negabinary');
  assert.equal(submitAnswer('number-base', 'base 2').answerId, 'Binary');
  assert.equal(submitAnswer('database', 'C++').mark, 'missed');
  assert.equal(submitAnswer('data-structure', 'BFS').mark, 'missed');
  assert.equal(submitAnswer('filesystem', 'BFS').answerId, 'BFS for BeOS');
});

test('limited typo correction reports its result and rejects ambiguous or improbable guesses', () => {
  for (const guess of ['firewal', 'firewalll', 'ifreWall']) {
    const outcome = submitAnswer('defense', guess);
    assert.equal(outcome.mark, 'corrected');
    assert.equal(matchedAnswer('defense', outcome).answer, 'Firewall');
  }
  for (const guess of ['aaaaaa', 'x1r3wall', 'fire', 'super firewall', 'z'.repeat(121)]) {
    assert.equal(submitAnswer('defense', guess).mark, 'missed');
  }
  assert.equal(submitAnswer('protocol', 'htpt').mark, 'missed');
  const match = buildRecognizer([{ id: 'cleat', answer: 'cleat', aliases: [] }, { id: 'clear', answer: 'clear', aliases: [] }]);
  assert.equal(match('cleas'), null);
  assert.equal(match('cleat').id, 'cleat');
  assert.equal(match('clearr').mark, 'corrected');
});

test('Daily uses Eastern Time and a fixed release roster', () => {
  assert.deepEqual(dailyRound('2026-12-05'), ['database', 'runtime', 'data-structure', 'linux-distro', 'ml', 'defense', 'component']);
  const instant = Date.parse('2026-12-06T00:00:00-05:00');
  assert.equal(dayKey(instant - 1), '2026-12-05');
  assert.equal(nextDaily(instant - 1), '00:00:01');
  assert.equal(dayKey(instant), '2026-12-06');
  assert.equal(nextDaily(instant), '24:00:00');
});

test('normal Daily and Unlimited rounds are varied, disjoint, balanced and can reach 700', () => {
  const seen = new Set();
  for (let i = 0; i < 730; i++) {
    const date = dayKey(Date.UTC(2026, 0, 1 + i));
    const daily = dailyRound(date);
    const unlimited = unlimitedRound(date);
    assert.ok(unlimited.every(id => !daily.includes(id)));
    for (const ids of [daily, unlimited]) {
      assert.equal(new Set(ids).size, 7);
      const buckets = ['software', 'systems', 'methods'].map(group => ids.filter(id => bank.get(id).group === group).length);
      assert.deepEqual(buckets.sort(), [2, 2, 3]);
      assert.equal(roundScore(perfect(ids)), 700);
    }
    seen.add(unlimited.join(','));
  }
  assert.ok(seen.size > 700);
});

test('Daily weeks stay deterministic with diverse topics and preserve the pre-refresh roster', () => {
  for (let week = 0; week < 52; week++) {
    const rotation = new Set();
    for (let offset = 0; offset < 7; offset++) {
      const day = dayKey(Date.UTC(2026, 11, 6 + week * 7 + offset, 12));
      const ids = dailyRound(day);
      assert.deepEqual(ids, dailyRound(day));
      assert.equal(new Set(ids.map(topic)).size, 7);
      for (const id of ids) rotation.add(id);
    }
    if (week < 3) assert.equal(rotation.size, 49);
    else assert.ok(rotation.size >= 30, `focused week ${week} repeats too often`);
  }
});

test('Unlimited avoids the three recent rounds while keeping active Daily prompts out', () => {
  const day = '2026-12-07';
  const daily = dailyRound(day);
  let recent = [];
  for (let i = 0; i < 40; i++) {
    const ids = unlimitedRound(day, () => 0.47, recent);
    assert.equal(new Set(ids.map(topic)).size, 7);
    assert.ok(ids.every(id => !recent.includes(id) && !daily.includes(id)));
    recent = [...ids, ...recent].slice(0, 21);
  }
  const saved = decodeProgress(JSON.stringify({ ...freshProgress(), recent }));
  assert.deepEqual(saved.recent, recent);
});

test('shares use rank tiles and omit prompt and answer text', () => {
  assert.deepEqual(ranks.map(rank => rank.points), [10, 15, 30, 60, 85, 100]);
  const day = '2026-12-05';
  const round = perfect(dailyRound(day));
  round.answers[0] = submitAnswer(round.ids[0], 'bad guess');
  round.answers[1] = submitAnswer(round.ids[1], '');
  assert.equal(roundScore(round), 500);
  const share = shareResult(round, 'daily', day);
  assert.match(share, /500\/700 points\n⬛⬛🟥🟥🟥🟥🟥/);
  assert.ok(round.answers.filter(a => a.guess).every(a => !share.includes(a.guess)));
});

test('persistence retains answer IDs and tracks high scores, streaks and distribution', () => {
  let state = freshProgress();
  const day = '2026-12-05';
  const round = perfect(unlimitedRound(day));
  state.unlimited = { ids: round.ids, answers: [] };
  state.sound = true;
  for (const answer of round.answers) state = recordUnlimited(state, state.unlimited, answer);
  state.daily[day] = perfect(dailyRound(day));
  assert.deepEqual(decodeProgress(JSON.stringify(state)), state);
  assert.equal(recordUnlimited(state, state.unlimited, round.answers[0]), state);
  assert.deepEqual(state.totals, { rounds: 1, high: 700, correct: 7, ranks: [0, 0, 0, 0, 0, 7] });
  assert.equal(personalStats(state, '2026-12-06').streak, 1);
  assert.equal(personalStats(state, '2026-12-07').streak, 0);
  assert.deepEqual(decodeProgress('invalid'), freshProgress());
  const invalid = { ...round, answers: [{ mark: 'correct', answerId: 'fake', guess: 'fake' }] };
  assert.equal(decodeProgress(JSON.stringify({ unlimited: invalid })).unlimited, null);
});

test('v1 migration preserves completed history and excludes partial quiz rounds', () => {
  const complete = day => ({ ids: oldDaily(day), answers: Array.from({ length: 7 }, () => ({ mark: 'correct', guess: 'sample' })) });
  const previous = { sound: true, daily: { '2026-12-04': complete('2026-12-04'), '2026-12-05': { ...complete('2026-12-05'), answers: [] } } };
  const migrated = migrateProgress(JSON.stringify(previous));
  assert.equal(migrated.sound, true);
  assert.equal(migrated.archive['2026-12-04'].correct, 7);
  assert.deepEqual(migrated.daily, {});
  assert.equal(personalStats(migrated, '2026-12-05').streak, 1);
  migrated.daily['2026-12-04'] = perfect(dailyRound('2026-12-04'));
  assert.equal(personalStats(migrated, '2026-12-05').daily.rounds, 2);
});

test('Eastern reset handles both daylight-saving transitions', () => {
  assert.equal(nextDaily(Date.parse('2026-03-08T05:00:00Z')), '23:00:00');
  assert.equal(nextDaily(Date.parse('2026-11-01T04:00:00Z')), '25:00:00');
  assert.equal(dayKey(Date.parse('2026-07-02T03:59:59Z')), '2026-07-01');
  assert.equal(dayKey(Date.parse('2026-07-02T04:00:00Z')), '2026-07-02');
  assert.equal(submitAnswer('web-browser', 'GoogleChrome!').mark, 'corrected');
});

test('autocorrect combines word breaks with plausible typos and preserves technical symbols', () => {
  for (const [prompt, typed, expected] of [
    ['database', 'gogle sherts!', 'Google Sheets'],
    ['web-browser', 'googlechrmoe', 'Google Chrome'],
    ['database', 'cokroach db', 'CockroachDB'],
    ['image-editor', 'photpoea', 'Photopea'],
    ['language', 'C+', undefined],
    ['runtime', 'NET', undefined],
    ['protocol', 'ntpp', undefined],
  ]) {
    assert.equal(matchedAnswer(prompt, submitAnswer(prompt, typed))?.answer, expected, typed);
  }
});

test('recognizes reported misses safely and corrects realistic partial and phonetic guesses', () => {
  for (const [id, typed, canonical] of [
    ['chat-app', 'Telegram', 'Telegram'],
    ['chat-app', 'wecaht', 'WeChat'],
    ['chat-app', 'telegr', 'Telegram'],
    ['chat-app', 'telegrahm', 'Telegram'],
    ['chat-app', 'whassap', 'WhatsApp'],
    ['image-editor', 'fotopea', 'Photopea'],
    ['find-bug', 'debugger', 'Use a debugger'],
    ['find-bug', 'deebuger', 'Use a debugger'],
    ['adjust-text', 'subscrpt', 'Subscript'],
    ['erase-or-recover', 'recovery tool', 'Use file recovery software'],
    ['erase-or-recover', 'recuvery tole', 'Use file recovery software'],
    ['disconnect', 'tin foil', 'Conductive foil shielding'],
    ['disability-interface', 'pixel density', 'Change effective pixel density'],
  ]) {
    assert.equal(submitAnswer(id, typed).answerId, canonical, typed);
  }
  for (const [id, typed] of [['device-screen', 'pixel density'], ['network-coverage', 'tin foil'], ['language', 'C+'], ['protocol', 'htpt']]) {
    assert.equal(submitAnswer(id, typed).mark, 'missed', typed);
  }
  const close = buildRecognizer([
    { id: 'a', answer: 'Telegram', aliases: [] },
    { id: 'b', answer: 'Telegraph', aliases: [] },
  ]);
  assert.equal(close('telegr'), null);
});

test('random guesses do not reliably resolve to catalog answers or rare finds', () => {
  // Keep the original seeded sample comparable with the released roster.
  const ids = [...bank.keys()].filter(id => !id.startsWith('culture-') && !id.startsWith('atlas-') && !id.startsWith('knowledge-'));
  let seed = 761;
  let accepted = 0;
  let rare = 0;
  for (let i = 0; i < 2048; i++) {
    let guess = '';
    for (let j = 0; j < 6 + i % 9; j++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      guess += String.fromCharCode(97 + (seed >>> 16) % 26);
    }
    const id = ids[i % ids.length];
    const match = matchedAnswer(id, submitAnswer(id, guess));
    if (match) accepted++;
    if (match && match.rank >= 4) rare++;
  }
  assert.ok(accepted <= 2, `${accepted} random strings matched`);
  assert.equal(rare, 0);
});


test('culture expansion has stable IDs, direct names and historical Daily boundaries', () => {
  const added = prompts.filter(p => p.id.startsWith('culture-'));
  assert.equal(added.length, 33);
  assert.ok(added.reduce((n, p) => n + p.answers.length, 0) >= 494);
  for (const [id, typed, expected] of [
    ['culture-tech-ceo', 'Nadella', 'Satya Nadella'],
    ['culture-tech-founder', 'Woz', 'Steve Wozniak'],
    ['culture-game-studio', 'Mojang', 'Mojang Studios'],
    ['culture-planet-probe', 'MSL', 'Curiosity'],
    ['culture-tech-conference', 'WWDC', 'WWDC'],
    ['culture-ai-company', 'Mistral', 'Mistral AI'],
    ['browser-action', 'bookmark', 'Bookmark a tab'],
  ]) {
    const result = submitAnswer(id, typed);
    assert.equal(result.mark, 'correct', typed);
    assert.equal(matchedAnswer(id, result)?.answer, expected);
  }
  for (let i = 0; i < 14; i++) {
    assert.ok(dailyRound(dayKey(Date.UTC(2026, 11, 6 + i, 12))).every(id => !id.startsWith('culture-') && !id.startsWith('atlas-')));
  }
  const rotated = new Set(Array.from({length: 28}, (_, i) => dailyRound(dayKey(Date.UTC(2026, 11, 20 + i, 12)))).flat());
  assert.ok([...rotated].some(id => id.startsWith('culture-')));
  for (const p of added) {
    assert.equal(submitAnswer(p.id, 'zzzzzzzzzzzzzzzz').mark, 'missed');
    assert.equal(submitAnswer(p.id, 'not a real answer 987').mark, 'missed');
  }
});


test('expanded atlas meets catalog goals and accepts common real-world answers', () => {
  assert.ok(prompts.length >= 300 && prompts.length <= 400);
  assert.ok(prompts.reduce((sum,p) => sum + p.answers.length,0) >= 6000);
  assert.equal(prompts.filter(p => p.id.startsWith('atlas-')).length, 180);
  for (const [id, guess, canonical] of [
    ['atlas-game-platform-wii', 'Wii Sports', 'Wii Sports'],
    ['atlas-game-genre-platform', 'Super Mario Bros', 'Super Mario Bros.'],
    ['atlas-app-photo-library', 'Google Photos', 'Google Photos'],
    ['atlas-curated-tech-company-japan', 'Nintendo', 'Nintendo'],
    ['atlas-curated-ai-researcher', 'Hinton', 'Geoffrey Hinton'],
    ['atlas-curated-mars-mission', 'MSL', 'Curiosity'],
    ['atlas-curated-three-d-print-method', 'FDM', 'Fused deposition modeling'],
    ['culture-tech-ceo', 'Pichai', 'Sundar Pichai'],
    ['culture-tech-ceo', 'Altman', 'Sam Altman'],
  ]) {
    const result = submitAnswer(id, guess);
    assert.equal(result.mark, 'correct', id + ': ' + guess);
    assert.equal(matchedAnswer(id,result)?.answer, canonical);
  }
  let recent = [];
  for (let i = 0; i < 80; i++) {
    const ids = unlimitedRound('2026-12-21', Math.random, recent);
    assert.equal(ids.length, 7);
    assert.equal(new Set(ids.map(topic)).size, 7);
    assert.ok(ids.filter(id => id.startsWith('atlas-game-')).length <= 1);
    assert.ok(ids.every(id => !recent.includes(id)));
    recent = [...ids, ...recent].slice(0,21);
  }
  for (const prompt of prompts.filter(p=>p.id.startsWith('atlas-'))) {
    assert.equal(submitAnswer(prompt.id,'zzzzzzzzzzzzzzzz').mark,'missed');
    assert.equal(submitAnswer(prompt.id,'not a real answer 987').mark,'missed');
  }
});


test('modern platform coverage, non-game cleanup, and rarity corrections', () => {
  const byId = new Map(prompts.map(prompt => [prompt.id, prompt]));
  const answers = id => new Map(byId.get(id).answers.map(answer => [answer.answer, answer]));
  for (const id of ['atlas-game-platform-switch', 'atlas-game-platform-ps5', 'atlas-game-platform-xseries']) {
    const prompt = byId.get(id);
    assert.ok(prompt, id);
    assert.ok(prompt.answers.length >= 600, `${id}: ${prompt.answers.length}`);
    assert.equal(new Set(prompt.answers.map(answer => answer.rank)).size, 6);
  }
  for (const [id, answer, rank] of [
    ['atlas-game-platform-switch', 'Minecraft', 1],
    ['atlas-game-platform-switch', 'Fortnite', 2],
    ['atlas-game-platform-ps5', "Marvel's Spider-Man Remastered", 0],
    ['atlas-game-platform-ps5', "Ghost of Tsushima Director's Cut", 1],
    ['atlas-game-platform-ps5', 'Fortnite', 1],
    ['atlas-game-platform-ps5', 'Valorant', 2],
    ['atlas-game-platform-ps5', 'Roblox', 2],
    ['atlas-game-platform-xseries', 'Minecraft', 0],
    ['atlas-game-platform-xseries', 'Fortnite', 0],
    ['atlas-game-platform-xseries', 'Valorant', 1],
    ['atlas-game-platform-ps4', "Marvel's Spider-Man", 0],
    ['atlas-game-platform-ps4', 'Ghost of Tsushima', 1],
    ['atlas-game-platform-xone', 'Roblox', 1],
    ['atlas-game-platform-pc', 'Minecraft', 0],
    ['atlas-game-genre-shooter', 'Fortnite', 0],
    ['atlas-game-genre-action', 'Ghost of Tsushima', 1],
  ]) {
    assert.equal(answers(id).get(answer)?.rank, rank, `${id}: ${answer}`);
  }
  for (const id of ['atlas-game-platform-gba', 'atlas-game-publisher-nintendo', 'atlas-game-publisher-sony-computer-entertainment']) {
    assert.ok(byId.get(id).answers.every(answer => !/Game Boy Advance Video|Interactive Sampler/.test(answer.answer)), id);
  }
  assert.equal(answers('atlas-game-platform-nes').get('Mega Man').rank, 1);
  assert.equal(answers('atlas-game-publisher-capcom').get('Resident Evil 2').rank, 0);
  for (const id of ['atlas-game-platform-switch', 'atlas-game-platform-ps5', 'atlas-game-platform-xseries']) {
    assert.equal(topic(id), topic('atlas-game-platform-ps4'), id);
  }
  assert.equal(submitAnswer('atlas-game-platform-switch', 'BotW').mark, 'correct');
  assert.equal(submitAnswer('atlas-game-platform-ps5', 'Spider-Man Remastered').mark, 'correct');
  assert.equal(matchedAnswer('atlas-game-platform-switch', submitAnswer('atlas-game-platform-switch', 'Breath of the Wild'))?.answer, 'The Legend of Zelda: Breath of the Wild');
});


test('catalog cleanups keep repaired titles, reject dataset fragments and preserve aliases', () => {
  const titles = new Map(prompts.map(prompt => [prompt.id, prompt.answers.map(answer => answer.answer)]));
  for (const prompt of prompts) {
    assert.equal(new Set(titles.get(prompt.id)).size, titles.get(prompt.id).length, `${prompt.id}: duplicate answer title`);
    for (const item of prompt.answers) {
      assert.doesNotMatch(item.answer, /[\u200B\uFEFF]| {2}| ,/, `${prompt.id}: ${item.answer}`);
      assert.doesNotMatch(item.answer, /\((?:[^)]*(?:sales|console|region|weekly|others|JP|PAL|NTSC|Japan|North America|Europe|Australia|Korea|China))[^)]*\)/i, `${prompt.id}: ${item.answer}`);
    }
  }
  for (const [id, expected] of [
    ['atlas-game-platform-wiiu', 'Pokkén Tournament'],
    ['atlas-game-platform-xone', 'Dragon Ball Xenoverse'],
    ['atlas-game-platform-3ds', 'Yo-kai Watch 2: Ganso / Honke'],
    ['atlas-game-genre-strategy', 'Warhammer 40,000: Dawn of War II - Chaos Rising'],
    ['atlas-game-platform-sat', 'NiGHTS into dreams...'],
  ]) assert.ok(titles.get(id).includes(expected), `${id}: ${expected}`);
  assert.equal(titles.get('atlas-game-platform-gb').filter(title => title === 'Wario Land II').length, 1);
  assert.ok(titles.get('atlas-game-platform-gen').every(title => !title.includes('(GBC)')));
  for (const [id, guess, canonical] of [
    ['atlas-game-platform-snes', 'Ranma 1/2: Akanekodan Teki Hihou', 'Ranma 1/2: Akanekodan Teki Hihou'],
    ['atlas-game-publisher-square-enix', 'Kingdom Hearts 358/2 Days', 'Kingdom Hearts 358/2 Days'],
    ['atlas-game-platform-gb', 'Wario Land 2', 'Wario Land II'],
    ['atlas-app-cms', 'Joomla!', 'Joomla'],
    ['atlas-app-web-server', 'Secure Web Application Gateway', 'SWAG'],
    ['atlas-game-genre-shooter', 'Warhammer 40,000: Fire Warrior', 'Warhammer 40,000: Fire Warrior'],
  ]) {
    const result = submitAnswer(id, guess);
    assert.equal(result.mark, 'correct', `${id}: ${guess}`);
    assert.equal(matchedAnswer(id, result)?.answer, canonical);
  }
  for (const [id, guess] of [
    ['atlas-game-platform-snes', 'Ranma 1'],
    ['atlas-game-platform-snes', '2: Akanekodan Teki Hihou'],
    ['atlas-game-publisher-square-enix', '2 Days'],
    ['atlas-game-publisher-square-enix', 'Kingdom Hearts 358'],
    ['atlas-game-publisher-capcom', 'Dragon Warrior'],
    ['atlas-game-platform-gen', 'Lunar 2: Eternal Blue'],
    ['atlas-curated-founder-woman', 'Susan Wojcicki'],
  ]) assert.equal(submitAnswer(id, guess).mark, 'missed', `${id}: ${guess}`);
  const dragonWarrior = prompts.find(prompt => prompt.id === 'atlas-game-platform-nes').answers.find(answer => answer.answer === 'Dragon Warrior');
  assert.match(dragonWarrior.explanation, /Nintendo/);
  assert.doesNotMatch(dragonWarrior.explanation, /Capcom/);
  const pokken = submitAnswer('atlas-game-platform-wiiu', 'Pokken Tournament');
  assert.equal(pokken.mark, 'corrected');
  assert.equal(matchedAnswer('atlas-game-platform-wiiu', pokken)?.answer, 'Pokkén Tournament');
  const founder = prompts.find(prompt => prompt.id === 'atlas-curated-founder-woman');
  assert.ok(founder.answers.some(answer => answer.answer === 'Anne Wojcicki'));
  assert.ok(founder.answers.every(answer => answer.answer !== 'Susan Wojcicki'));
  const sakurai = prompts.find(prompt => prompt.id === 'culture-game-designer').answers.find(answer => answer.answer === 'Masahiro Sakurai');
  assert.match(sakurai.explanation, /Super Smash Bros\. series\.$/);
  assert.doesNotMatch(sakurai.explanation, /\.\./);
  assert.ok(prompts.some(prompt => prompt.id === 'atlas-curated-three-d-format'));
  assert.ok(prompts.every(prompt => prompt.id !== 'atlas-curated-video-edit-format'));
  assert.equal(topic('atlas-curated-three-d-format'), 'atlas-topic-media');
});

test('playful decoder handles common shorthand, stretched spellings and plausible phonetic edits', () => {
  for (const alias of ['JS', 'java script', 'ECMAScript']) {
    assert.equal(submitAnswer('language', alias).answerId, 'JavaScript');
    assert.equal(submitAnswer('language', alias).mark, 'correct');
  }
  assert.equal(submitAnswer('language', 'JS!').mark, 'corrected');
  assert.equal(matchedAnswer('language', submitAnswer('language', 'JS!')).answer, 'JavaScript');
  const match = buildRecognizer([
    { id: 'kronos', answer: 'Kronos', aliases: [] },
    { id: 'games', answer: 'Games', aliases: [] },
    { id: 'google', answer: 'Google', aliases: [] },
  ]);
  for (const [typed, expected] of [['kronso', 'kronos'], ['ronos', 'kronos'], ['james', 'games'], ['gooooogle', 'google']]) {
    assert.equal(match(typed)?.id, expected, typed);
    assert.equal(match(typed)?.mark, 'corrected', typed);
  }
  for (const typed of ['zzzzzzzz', 'boosnos', '12345', 'c+']) assert.equal(match(typed), null, typed);
  for (const [id, typed] of [['culture-game-franchise', 'Minecraft'], ['culture-game-franchise', 'FNAF'], ['culture-game-studio', 'CDPR'], ['culture-social-platform', 'Threads']]) {
    assert.equal(submitAnswer(id, typed).mark, 'correct', typed);
  }
});

test('a stray plural ending on a known word is a confirmable suggestion', () => {
  const match = submitAnswer('runtime', 'monos');
  assert.equal(match.mark, 'corrected');
  assert.equal(matchedAnswer('runtime', match).answer, 'Mono');
});

test('source-backed expansion has substantial coverage and stable scoring', () => {
  assert.ok(prompts.filter(p => p.answers.length >= 500).length >= 20);
  assert.ok(prompts.reduce((n,p) => n + p.answers.length, 0) >= 40000);
  for (const id of ['knowledge-games', 'knowledge-selfhosted', 'language']) {
    assert.ok(bank.get(id).answers.length >= 500, id);
    assert.equal(new Set(bank.get(id).answers.map(a => a.rank)).size, 6);
  }
  assert.equal(submitAnswer('language','ABAP').mark, 'correct');
  assert.equal(submitAnswer('language','JS').answerId, 'JavaScript');
  assert.equal(submitAnswer('language','C+').mark, 'missed');
  assert.equal(submitAnswer('knowledge-games','a random nonexistent game 12345').mark, 'missed');
  const matcher = buildRecognizer([{ id: 'a', answer: 'Example: Quest 2', aliases: [] }, { id: 'b', answer: 'Example: Quest 3', aliases: [] }], {titlePunctuation: true});
  assert.equal(matcher('Example Quest 2')?.id, 'a');
  assert.equal(matcher('Example Quest 2')?.mark, 'corrected');
  assert.equal(matcher('Example Quest 4'), null);
  const old = { ids: ['language'], answers: [{mark: 'correct',guess: 'JS',answerId: 'JavaScript'}] };
  assert.equal(roundScore(old), 10);
});

test('second knowledge expansion adds valid broad and narrow answers without changing scores', () => {
  assert.ok(bank.get('culture-open-source').answers.length >= 500);
  assert.ok(bank.get('culture-game-franchise').answers.length >= 500);
  assert.ok(bank.get('atlas-game-platform-gen').answers.length >= 500);
  for (const [id, answer] of [['web-page-part', 'abbr element'], ['atlas-curated-battery-type', 'Sodium ion'], ['sensor', 'Time-of-flight sensor']]) {
    assert.equal(submitAnswer(id, answer).mark, 'correct', id + ': ' + answer);
  }
  assert.equal(roundScore({ids: ['language'], answers: [submitAnswer('language','JS')]}), 10);
});

test('coverage target expands modern consoles without padding narrow questions', () => {
  for (const id of ['atlas-game-platform-ps4','atlas-game-platform-ps5','atlas-game-platform-switch','atlas-game-platform-xone','atlas-game-platform-xseries','atlas-game-platform-3ds','atlas-game-platform-gc','atlas-game-platform-sat','atlas-game-platform-dc','language']) assert.ok(bank.get(id).answers.length >= 600, id);
  assert.ok(bank.get('map-feature').answers.length >= 30);
  assert.equal(submitAnswer('map-feature','Transit departures').mark, 'correct');
  assert.equal(submitAnswer('atlas-game-platform-ps5','Forza Horizon 5').mark, 'correct');
  assert.ok(prompts.filter(p=>!p.id.startsWith('focus-')).every(p=>p.answers.length >= 12));
  assert.ok(focusedRoster.every(p=>p.answers.length >= 8 && p.answers.length <= 48));
});


test('focused tech-only rotation keeps historic catalogs, accepts common names and excludes open-ended prompts', () => {
  for (const [id, guess, canonical] of [
    ['atlas-curated-assistive-device','glasses','Prescription glasses'],
    ['atlas-curated-assistive-device','eyeglasses','Prescription glasses'],
    ['focus-languages','JS','JavaScript'],
    ['focus-languages','C Sharp','C#'],
    ['focus-ai-chat','Chat GPT','ChatGPT'],
    ['focus-ai-chat','Bing Chat','Microsoft Copilot'],
    ['focus-operating-systems','Mac OS X','macOS'],
    ['focus-code-editors','VSCode','Visual Studio Code'],
    ['culture-phone-brand','Nothing Phone','Nothing'],
    ['culture-laptop-brand','Galaxy Book','Samsung'],
    ['web-browser','Tor Browser','Tor'],
    ['inside-computer','CPU','Processor'],
    ['focus-archive','.zip','ZIP'],
    ['focus-python-types','dictionary','dict'],
    ['focus-logic-gate','inverter','NOT'],
    ['focus-chart-types','bar graph','Bar chart'],
    ['focus-spreadsheet-formats','.xlsx','XLSX']
  ]) assert.equal(submitAnswer(id, guess).answerId, canonical, id + ': ' + guess);
  for (const [id, guess] of [
    ['focus-languages','HTML'], ['focus-languages','Node.js'], ['focus-malware','glasses'],
    ['focus-ai-chat','wheelchair'], ['focus-logic-gate','keyboard'],
    ['focus-chart-types','computer'], ['focus-spreadsheet-formats','JPEG'],
  ]) assert.equal(submitAnswer(id,guess).mark,'missed', id + ': ' + guess);
  assert.ok(!isFocusedPrompt('atlas-curated-assistive-device'));
  assert.ok(!isFocusedPrompt('atlas-game-platform-ps5'));
  assert.ok(!isFocusedPrompt('culture-open-source'));
  assert.ok(unlimitedRound('2026-12-26').every(isFocusedPrompt));
  for (let i=0;i<366;i++) {
    const date = new Date(Date.UTC(2026,11,27+i)).toISOString().slice(0,10);
    const daily = dailyRound(date);
    assert.ok(daily.every(isFocusedPrompt));
    assert.equal(daily.length,7);
    assert.equal(new Set(daily.map(topic)).size,7);
    const u = unlimitedRound(date, Math.random, daily);
    assert.equal(u.length,7);
    assert.ok(u.every(id=>isFocusedPrompt(id) && !daily.includes(id)));
  }
  // Previously played, now-archival Daily scores still decode.
  const previous = '2026-12-26';
  const progress = freshProgress();
  progress.daily[previous] = perfect(dailyRound(previous));
  assert.equal(decodeProgress(JSON.stringify(progress)).daily[previous].answers.length,7);
});

import { reportAction, reportFields, reportLink } from '../lib/bytedepth/journey.ts';
test('reports route only the question and guess to the private response inbox', () => {
  const fields = reportFields('A question? & example', '  C++ & C#  ');
  assert.deepEqual(Object.keys(fields), ['entry.1914128129', 'entry.1631440215']);
  assert.equal(fields['entry.1631440215'], 'C++ & C#');
  const url = new URL(reportLink('A question? & example', '  C++ & C#  '));
  assert.equal(url.hostname, 'docs.google.com');
  assert.equal(url.pathname.replace('/viewform', '/formResponse'), new URL(reportAction).pathname);
  assert.equal(url.searchParams.get('entry.1914128129'), 'A question? & example');
  assert.equal(url.searchParams.get('entry.1631440215'), 'C++ & C#');
});
test('ordinary monitors are output devices, while touch monitors are input devices too', () => {
  assert.equal(submitAnswer('input-device', 'monitor').mark, 'missed');
  assert.ok(submitAnswer('input-device', 'touchscreen monitor').answerId);
  assert.ok(submitAnswer('output-device', 'monitor').answerId);
});
