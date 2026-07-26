const members = [
  { name: '花茶', emoji: '🔛', category: 'planning', skill: '很擅长计划和执行，把混乱的任务划分优先级，然后高效地完成任务。', collaboration: '希望大家多交流，说出真实想法，再统一分工推进；执行中遇到任何事情都要及时说出来。' },
  { name: '允宁', emoji: '✨', category: 'design', skill: '能力信息待补充。', collaboration: '协作期待待补充。', pending: true },
  { name: '迷榖', emoji: '🔆', category: 'planning', skill: '擅长在任务开始时拆解任务，根据组员特点分配任务；讨论陷入死局时能够做决定。', collaboration: '共同协作，持续推进。' },
  { name: '融融', emoji: '♈️', category: 'planning', skill: '擅长从 0 到 1 搭建框架，适用于项目梳理；也擅长发散思维提出优化点，适用于方案迭代。', collaboration: '先碰撞对齐思路，再共同推进；过程中持续反馈。' },
  { name: 'Lillian', emoji: '🦒', category: 'detail', skill: '关注细节，能及时发现小 BUG 并一起优化；有时可以提出 idea，也很擅长提供情绪价值。', collaboration: '明确 DDL，把大任务拆成小任务，有及时反馈；有时需要被 push。' },
  { name: '栓栓', emoji: '🧩', category: 'design', skill: '擅长将一个想法做成别人可以看得到、可以体验的东西，比如 Demo 或网页展示。', collaboration: '目标明确，及时沟通调整。', link: 'https://ncne9ctip61w.feishu.cn/sync/I7ugd4OAosOwJ6bpHGCc6G8Incc' },
  { name: '小霞', emoji: '📂', category: 'communication', skill: '擅长整理资料，把分散内容规整排版，完成文档汇总。', collaboration: '每个人都能提出自己的想法，让思想发生碰撞，最后统一方向。' },
  { name: '欣欣', emoji: '💭', category: 'design', skill: '擅长观察，具备基础审美与简单设计能力，可以辅助完成基础视觉物料输出。', collaboration: '有问题和需求可以直白说明，分配任务清晰明了，及时沟通反馈。' },
  { name: 'RUIRUI', emoji: '🐇', category: 'execution', skill: '擅长及时发现问题并推进解决，避免问题危机化。', collaboration: '依据各自优势分工，在协作中结合他人反馈持续优化，完成共同目标。' },
  { name: '慢慢', emoji: '💛', category: 'emotion', skill: '擅长洞察和感知，能快速察觉大家的情绪；气氛不对时可以打破尴尬。', collaboration: '大家都能畅所欲言，轻松说出自己的想法。' },
  { name: 'Mark', emoji: '🪄', category: 'design', skill: '能力信息待补充。', collaboration: '协作期待待补充。', pending: true },
  { name: 'Jerry', emoji: '🤩', category: 'planning', skill: '比较擅长技术解决和判断项目方向，可以纠正项目中的不妥之处。', collaboration: '任务分发明确，有事直说；欢迎大家压力我。' },
  { name: 'zr', emoji: '🍊', category: 'planning', skill: '擅长拆解任务并推进，也擅长进行分析总结。', collaboration: '大家相互配合，共同把任务做好。' },
  { name: '博文', emoji: '🧭', category: 'communication', skill: '能力信息待补充。', collaboration: '协作期待待补充。', pending: true },
  { name: '小陈', emoji: '🐟', category: 'emotion', skill: '比较擅长观察，能够察觉对方的情绪。', collaboration: '持之以恒地把事情做好。' },
  { name: 'der果', emoji: '👿', category: 'planning', skill: '之前做过很多策划活动，可以为小组做规划。', collaboration: '相信及时沟通可以解决活动中的所有问题。' },
  { name: '粥粥', emoji: '☁️', category: 'emotion', skill: '能力内容待补充。', collaboration: '协作期待待补充。', pending: true },
  { name: '毛毛', emoji: '✉️', category: 'execution', skill: '擅长拆解任务并执行，时间管理意识较强。', collaboration: '分工明确，遇到问题及时解决。' },
  { name: '敏敏', emoji: '😯', category: 'execution', skill: '擅长执行，在有明确任务和方向时追求高效完成。', collaboration: '沟通顺利，执行时互相配合协助。' },
  { name: 'Jeffery', emoji: '🐰', category: 'detail', skill: '擅长校验型工作，做事细心，可以校对 PPT、文档中的不妥之处。', collaboration: '各抒己见后统一意见。' },
  { name: 'Kerwin', emoji: '⛈️', category: 'planning', skill: '擅长把控 Teamwork 节奏和需求，拥有审美与逻辑思维，善于搭建框架并发现每个人的 Potential，是能量汇集体。', collaboration: '确定分工和时间线之后，再确认每个人的期待线。' },
  { name: '幸韵', emoji: '🌱', category: 'design', skill: '擅长视觉设计，把文字用图或其他形式表达清晰；也擅长落地执行，能积极完成任务。', collaboration: '信息同步，分工明确，共同协作，有问题及时说。' },
  { name: '苹果～', emoji: '🍎', category: 'communication', skill: '在任务卡点时及时反馈，在情绪不佳时直接沟通，在工作中细致洞察、共情和沟通。', collaboration: '以真正队友的形式互帮互助，直接明确地提出诉求。' },
  { name: '十七，七七', emoji: '🧳', category: 'communication', skill: '擅长团队合作、同时进行多项任务，也擅长与不同的人或小组沟通；是导演编导，也是演员，能组织推进，也能听从安排。', collaboration: '明确 DDL，高效完成任务，一起头脑风暴，希望拥有融洽和谐的氛围。' },
  { name: '桉桉', emoji: '🦌', category: 'design', skill: '擅长排版设计、视频剪辑和数据分析，有歌手周边制作和运营经验，可负责平面设计、数据整理与复盘。', collaboration: '分工明确、交付标准清楚，一次性做完，尽量不返工。' },
  { name: '小涛', emoji: '🥣', category: 'communication', skill: '擅长组织协调互动、提供情绪价值，做事有条理，能够高效推进小组事务。', collaboration: '彼此沟通坦诚，分工有序，互相包容，遇事一起协调推进。' },
  { name: '淑婷', emoji: '🌙', category: 'emotion', skill: '能力信息待补充。', collaboration: '协作期待待补充。', pending: true },
  { name: '琳琳.', emoji: '🤗', category: 'execution', skill: '能够清晰梳理、记录各项任务，具备强执行力。', collaboration: '一起头脑风暴，共同协商。' },
  { name: '木尹', emoji: '♾️', category: 'detail', skill: '擅长资料搜集与内容归纳，能快速筛选文献并梳理清晰框架。', collaboration: '分工清晰，遇到分歧坦诚沟通，高效推进任务不拖延。' },
  { name: '容', emoji: '🔗', category: 'communication', skill: '擅长沟通协调、协作推进和表达输出。', collaboration: '目标清楚，三次确认，围绕目标做决策。' },
  { name: '小廖~', emoji: '🌷', category: 'execution', skill: '及时完成作业，遇到问题能及时在群里反馈并积极寻找解决方案。', collaboration: '真诚合作，有问题及时提出，共同协商解决。' },
  { name: '芳慧', emoji: '🔧', category: 'detail', skill: '能将任务拆解成具体步骤，发现盲点和隐含问题，再一步步推进。', collaboration: '明确目标或需求，并尽量提供参考案例。' },
  { name: '虾虾', emoji: '🦐', category: 'communication', skill: '能力信息待补充。', collaboration: '协作期待待补充。', pending: true },
  { name: 'Gianna', emoji: '🍂', category: 'execution', skill: '擅长提出想法、完善方案、推进执行。', collaboration: '清晰表达，及时提出问题，一起高效解决；拆分任务并设置清晰 DDL。' },
  { name: '屿平', emoji: '😶', category: 'execution', skill: '擅长做 PPT、提供情绪价值、推进执行。', collaboration: '任务越清晰越好。' }
];

const categories = [
  { key: 'planning', label: '策划框架', english: 'STRATEGY & STRUCTURE', symbol: '🧭', color: '#ffcc77', description: '把模糊念头变成清晰方向，拆出结构、优先级和可执行路径。' },
  { key: 'execution', label: '执行推进', english: 'MOMENTUM & DELIVERY', symbol: '⚡', color: '#cbff37', description: '接住任务、主动反馈、持续向前，让约定真正变成交付。' },
  { key: 'design', label: '视觉创意', english: 'DESIGN & EXPRESSION', symbol: '🪄', color: '#b8a5ff', description: '把文字与概念转译成看得见、摸得着、愿意传播的表达。' },
  { key: 'communication', label: '沟通连接', english: 'CONNECTION & SYNC', symbol: '🔗', color: '#9deaff', description: '同步信息、协调关系、汇拢差异，让不同声音仍然向同一目标靠近。' },
  { key: 'detail', label: '洞察校验', english: 'INSIGHT & QUALITY', symbol: '🔍', color: '#ff9b88', description: '看见盲点、检查细节、研究归纳，在提交前多问一次“还能更好吗”。' },
  { key: 'emotion', label: '氛围支持', english: 'EMPATHY & ENERGY', symbol: '💛', color: '#ffe08a', description: '感知情绪、打破尴尬、托住伙伴，让高效协作也保留温度。' }
];

const palette = ['#d7c9ff', '#cbff37', '#aee9ff', '#ffd37d', '#ff9f8d', '#bff3d4', '#ffcae7', '#d2ddff'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer:fine)').matches;
members.forEach((member, index) => {
  member.index = index;
  member.color = palette[index % palette.length];
});

const categoryByKey = Object.fromEntries(categories.map(category => [category.key, category]));

/* The Hero and member pages share one source of truth, so every Emoji always opens the real profile. */
const heroMemberProfiles = members.map(member => {
  const category = categoryByKey[member.category];
  return {
    emoji: member.emoji,
    name: member.name,
    role: category.label,
    tag: category.english,
    intro: member.skill,
    collaboration: member.collaboration
  };
});

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (start, end, amount) => start + (end - start) * amount;
const easeOutCubic = value => 1 - Math.pow(1 - value, 3);
const escapeHTML = value => String(value).replace(/[&<>'"]/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
}[character]));

/* Preloader: count every integer from 0 to 100, then hand off to the existing boot word. */
const loadingGate = document.getElementById('loadingGate');
const loadingPercent = document.getElementById('loadingPercent');
const loadingRingValue = document.getElementById('loadingRingValue');
const loadingStep = document.getElementById('loadingStep');
const loadingEnter = document.getElementById('loadingEnter');
const loadingSkip = document.getElementById('loadingSkip');
const loadingEnterMeta = loadingEnter.querySelector('small');
const LOADING_RING_LENGTH = 421;

function updateLoadingGate(value, visualProgress = value / 100) {
  const progress = clamp(visualProgress, 0, 1);
  loadingPercent.textContent = String(value);
  loadingPercent.setAttribute('aria-label', `${value}%`);
  loadingRingValue.style.strokeDashoffset = String(LOADING_RING_LENGTH * (1 - progress));
  loadingGate.style.setProperty('--loading-progress', `${progress * 360}deg`);
  if (value < 28) loadingStep.textContent = 'INITIALIZING ORBIT';
  else if (value < 58) loadingStep.textContent = 'MAPPING SIGNALS';
  else if (value < 86) loadingStep.textContent = 'CALIBRATING WATER';
  else loadingStep.textContent = 'OPENING THE GALAXY';
}

/* Boot: write the name, then move through it into the galaxy. */
const bootSequence = document.getElementById('bootSequence');
const bootSkip = document.getElementById('bootSkip');
let arrivalStartedAt = null;
let bootFinished = false;
let bootTimer = null;
let loadingStarted = false;
let loadingWasSkipped = false;
let loadingAutoTimer = null;

function finishBoot(immediate = false) {
  if (bootFinished) return;
  bootFinished = true;
  arrivalStartedAt = performance.now() - (immediate ? 2700 : 0);
  if (immediate) {
    bootSequence.classList.add('is-hidden');
    document.body.classList.remove('is-booting');
    document.body.classList.add('intro-complete');
    return;
  }
  bootSequence.classList.add('is-entering');
  window.setTimeout(() => {
    bootSequence.classList.add('is-hidden');
    document.body.classList.remove('is-booting');
    document.body.classList.add('intro-complete');
  }, 2150);
}

bootSkip.addEventListener('click', () => finishBoot(true));

function beginBootSequence() {
  if (loadingStarted) return;
  loadingStarted = true;
  window.clearTimeout(loadingAutoTimer);
  document.body.classList.remove('is-preloading');
  loadingGate.classList.add('is-hidden');
  window.setTimeout(() => { loadingGate.hidden = true; }, prefersReducedMotion ? 20 : 920);
  if (prefersReducedMotion) finishBoot(true);
  else bootTimer = window.setTimeout(() => finishBoot(false), 5750);
}

loadingEnter.addEventListener('click', () => beginBootSequence());
loadingSkip.addEventListener('click', () => {
  if (loadingStarted) return;
  loadingWasSkipped = true;
  updateLoadingGate(100, 1);
  loadingGate.classList.add('is-complete');
  loadingEnter.disabled = false;
  loadingEnterMeta.textContent = '35 SIGNALS CONNECTED';
  loadingStep.textContent = 'READY TO ENTER';
  beginBootSequence();
});

function runLoadingGate() {
  updateLoadingGate(0, 0);
  loadingEnter.disabled = true;
  if (prefersReducedMotion) {
    updateLoadingGate(100, 1);
    loadingGate.classList.add('is-complete');
    loadingEnter.disabled = false;
    loadingEnterMeta.textContent = '35 SIGNALS CONNECTED';
    loadingStep.textContent = 'READY TO ENTER';
    window.setTimeout(beginBootSequence, 160);
    return;
  }
  const duration = 5200;
  const startedAt = performance.now();
  let loadingValue = 0;
  let loadingFinished = false;
  const finishLoadingGate = () => {
    if (loadingFinished) return;
    loadingFinished = true;
    updateLoadingGate(100, 1);
    loadingGate.classList.add('is-complete');
    loadingEnter.disabled = false;
    loadingEnterMeta.textContent = '35 SIGNALS CONNECTED';
    loadingStep.textContent = 'READY TO ENTER';
    /* Keep a short, reference-style ready moment, then continue for unattended visits. */
    loadingAutoTimer = window.setTimeout(beginBootSequence, 2400);
  };
  const countFrame = now => {
    if (loadingWasSkipped || loadingStarted) return;
    const progress = clamp((now - startedAt) / duration, 0, 1);
    const targetValue = Math.min(100, Math.floor(progress * 100));
    // Advance by one integer at a time even if a frame was delayed, so the
    // counter never visually jumps from (for example) 38 straight to 42.
    if (targetValue > loadingValue) loadingValue += 1;
    updateLoadingGate(loadingValue, progress);
    if (progress < 1 || loadingValue < 100) return window.requestAnimationFrame(countFrame);
    finishLoadingGate();
  };
  window.requestAnimationFrame(countFrame);
}

runLoadingGate();

/* Member glass card */
const memberDialog = document.getElementById('memberDialog');
const dialogClose = document.getElementById('dialogClose');
const dialogNext = document.getElementById('dialogNext');
let activeMemberIndex = 0;
let activeMessageEmoji = '💫';
let memberDialogCloseTimer = null;

function setMessageEmoji(emoji) {
  activeMessageEmoji = emoji || '💫';
  const selectedEmoji = document.getElementById('selectedMessageEmoji');
  const emojiField = document.getElementById('messageEmojiField');
  if (selectedEmoji) selectedEmoji.textContent = activeMessageEmoji;
  if (emojiField) emojiField.value = activeMessageEmoji;
}

function closeMemberDialog() {
  if (!memberDialog.open || memberDialog.classList.contains('is-closing')) return;
  memberDialog.classList.add('is-closing');
  window.clearTimeout(memberDialogCloseTimer);
  memberDialogCloseTimer = window.setTimeout(() => memberDialog.close(), prefersReducedMotion ? 0 : 240);
}

function openMember(index) {
  const safeIndex = (Number(index) + members.length) % members.length;
  const member = members[safeIndex];
  const category = categoryByKey[member.category];
  activeMemberIndex = safeIndex;
  setMessageEmoji(member.emoji);
  document.getElementById('dialogEmoji').textContent = member.emoji;
  document.getElementById('dialogIndex').textContent = `MEMBER ${String(safeIndex + 1).padStart(2, '0')} / ${members.length}`;
  document.getElementById('dialogName').textContent = member.name;
  document.getElementById('dialogSkill').textContent = member.skill;
  document.getElementById('dialogCollaboration').textContent = member.collaboration;
  document.getElementById('dialogConstellation').textContent = `${category.english} · ${category.label}`;
  document.querySelector('.dialog-visual').style.setProperty('--dialog-color', category.color);
  const link = document.getElementById('dialogLink');
  link.hidden = !member.link;
  if (member.link) link.href = member.link;
  if (memberDialog.open) return;
  memberDialog.showModal();
  /* Native dialog top-layer rendering sits above body children. Mount the custom
     cursor into that top layer so it stays visible over the glass card. */
  if (finePointer && typeof siteCursor !== 'undefined') {
    memberDialog.appendChild(siteCursor);
    document.documentElement.classList.add('member-dialog-open');
  }
  window.requestAnimationFrame(() => dialogClose.focus({ preventScroll: true }));
}

dialogClose.addEventListener('click', closeMemberDialog);
dialogNext.addEventListener('click', () => openMember(activeMemberIndex + 1));
memberDialog.addEventListener('click', event => {
  if (event.target === memberDialog) closeMemberDialog();
});
memberDialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeMemberDialog();
});
memberDialog.addEventListener('close', () => {
  window.clearTimeout(memberDialogCloseTimer);
  memberDialog.classList.remove('is-closing');
  if (finePointer && typeof siteCursor !== 'undefined' && siteCursor.parentElement === memberDialog) {
    document.body.appendChild(siteCursor);
  }
  document.documentElement.classList.remove('member-dialog-open');
});

function randomMember() {
  let next = Math.floor(Math.random() * members.length);
  if (next === activeMemberIndex) next = (next + 1) % members.length;
  document.getElementById('randomEmoji').textContent = members[next].emoji;
  openMember(next);
}
document.getElementById('randomMemberButton').addEventListener('click', randomMember);
document.getElementById('meetRandomBottom').addEventListener('click', randomMember);

/* Accessible DOM emojis projected into a slowly turning 3D disc. */
const emojiUniverse = document.getElementById('emojiUniverse');
const galaxyNodes = [];
const ringCounts = [7, 8, 9, 11];
// One full orbit takes 78—114 seconds: always moving, but calm enough to read and click.
const ringOrbitSeconds = [78, 90, 102, 114];
const orbitData = [];
ringCounts.forEach((count, ring) => {
  for (let slot = 0; slot < count; slot += 1) {
    orbitData.push({
      ring,
      angle: (Math.PI * 2 * slot / count) + ring * .39,
      radius: 2.8 + ring * 1.48,
      speed: Math.PI * 2 / ringOrbitSeconds[ring],
      amplitude: 12 - ring / (ringCounts.length - 1) * 7
    });
  }
});

members.forEach((member, index) => {
  const button = document.createElement('button');
  const glyph = document.createElement('span');
  button.type = 'button';
  button.className = 'galaxy-emoji';
  glyph.className = 'galaxy-emoji-glyph';
  glyph.textContent = member.emoji;
  glyph.setAttribute('aria-hidden', 'true');
  button.appendChild(glyph);
  button.dataset.name = member.name;
  button.dataset.member = String(index);
  button.setAttribute('aria-label', `查看 ${member.name} 的自我介绍`);
  button.style.setProperty('--size', `${index % 6 === 0 ? 54 : 45}px`);
  button.addEventListener('click', event => requestHeroProfile(index, button, event.clientX, event.clientY));
  emojiUniverse.appendChild(button);
  galaxyNodes.push(button);
});

const galaxyCoreLabel = document.getElementById('galaxyCoreLabel');
const heroGalaxyMetrics = { width: 1, height: 1 };
const heroWaveSamples = new Array(orbitData.length).fill(0);
const HERO_WAVE_OMEGA = Math.PI * 2 / 8;
const HERO_WAVE_NUMBER = -.5;
let heroStaticRendered = false;
let lastHeroWaveTime = 0;
let heroCoreWaveSample = 0;

function measureHeroGalaxy() {
  heroGalaxyMetrics.width = Math.max(1, emojiUniverse.clientWidth);
  heroGalaxyMetrics.height = Math.max(1, emojiUniverse.clientHeight);
  heroStaticRendered = false;
}
measureHeroGalaxy();
if ('ResizeObserver' in window) new ResizeObserver(measureHeroGalaxy).observe(emojiUniverse);
else window.addEventListener('resize', measureHeroGalaxy, { passive: true });

const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
let heroWater = null;
let universeInView = true;
let contactGalaxyInView = false;
let pageIsVisible = !document.hidden;
let heroMotionPaused = false;
window.addEventListener('pointermove', event => {
  pointer.targetX = (event.clientX / window.innerWidth - .5) * 2;
  pointer.targetY = (event.clientY / window.innerHeight - .5) * 2;
}, { passive: true });
window.addEventListener('pointerleave', () => { pointer.targetX = 0; pointer.targetY = 0; });

function updateEmojiGalaxy(time) {
  const mobile = window.innerWidth < 680;
  const yaw = pointer.x * .28;
  const pitch = mobile ? .62 : .73 + pointer.y * .05;
  const maxRadius = 7.9;
  const motionTime = prefersReducedMotion ? 0 : time;
  const waveDelta = lastHeroWaveTime ? clamp(motionTime - lastHeroWaveTime, 0, .05) : 1 / 60;
  const waveResponse = prefersReducedMotion ? 1 : 1 - Math.exp(-waveDelta * 1.82);
  lastHeroWaveTime = motionTime;
  const breathingScale = prefersReducedMotion ? 1 : 1 + Math.sin(motionTime * Math.PI * 2 / 10) * .02;
  const breathingY = prefersReducedMotion ? 0 : Math.sin(motionTime * Math.PI * 2 / 7) * 3;
  emojiUniverse.style.transform = `translate3d(-50%,-50%,0) translate3d(0,${breathingY.toFixed(3)}px,0) scale(${breathingScale.toFixed(5)})`;
  const universeSection = document.getElementById('universe');
  const galaxyCenterX = window.innerWidth * (mobile ? .58 : .60);
  const galaxyCenterY = universeSection.offsetTop - window.scrollY + window.innerHeight * (mobile ? .43 : .49);
  const coreWaterHeight = heroWater?.sample(galaxyCenterX / window.innerWidth, 1 - galaxyCenterY / window.innerHeight) || 0;
  const coreTarget = prefersReducedMotion ? 0 : clamp(coreWaterHeight * 44, -4.5, 4.5);
  heroCoreWaveSample = lerp(heroCoreWaveSample, coreTarget, waveResponse);
  const coreWaveY = prefersReducedMotion ? 0 : heroCoreWaveSample + Math.sin(motionTime * HERO_WAVE_OMEGA) * .8;
  galaxyCoreLabel.style.setProperty('--core-wave-y', `${coreWaveY.toFixed(3)}px`);
  galaxyCoreLabel.style.setProperty('--core-glow-scale', String(prefersReducedMotion ? 1 : 1 + Math.sin(motionTime * HERO_WAVE_OMEGA) * .08));

  orbitData.forEach((orbit, index) => {
    const theta = orbit.angle + motionTime * orbit.speed;
    const baseX = Math.cos(theta) * orbit.radius;
    const baseZ = Math.sin(theta) * orbit.radius;
    const yawX = baseX * Math.cos(yaw) - baseZ * Math.sin(yaw);
    const yawZ = baseX * Math.sin(yaw) + baseZ * Math.cos(yaw);
    const screenY = yawZ * Math.sin(pitch);
    const depth = yawZ * Math.cos(pitch);
    const perspective = .78 + ((depth + maxRadius) / (maxRadius * 2)) * .55;
    const x = 50 + (yawX / maxRadius) * 47 * perspective;
    const y = 50 + (screenY / maxRadius) * (mobile ? 51 : 55) * perspective;
    const scale = clamp(.7 + perspective * .38, .76, 1.18);
    const spatialPhase = theta * 1.5;
    const primaryPhase = HERO_WAVE_NUMBER * theta + HERO_WAVE_OMEGA * motionTime + spatialPhase;
    const offsetX = (x - 50) * .01 * heroGalaxyMetrics.width;
    const baseOffsetY = (y - 50) * .01 * heroGalaxyMetrics.height;
    const sampleX = clamp((galaxyCenterX + offsetX) / window.innerWidth, 0, 1);
    const sampleY = clamp(1 - (galaxyCenterY + baseOffsetY) / window.innerHeight, 0, 1);
    const sampledHeight = heroWater?.sample(sampleX, sampleY) || 0;
    const radialResponse = .42 + orbit.amplitude / 12 * .58;
    const fallbackWave = orbit.amplitude * Math.sin(primaryPhase) + orbit.amplitude * .4 * Math.sin(theta + HERO_WAVE_OMEGA * .5 * motionTime + Math.PI / 3);
    const targetWaveY = prefersReducedMotion ? 0 : heroWater ? clamp(sampledHeight * 72 * radialResponse, -7.5, 7.5) : fallbackWave * .62;
    const waveY = lerp(heroWaveSamples[index], targetWaveY, waveResponse);
    const phaseOpacity = prefersReducedMotion ? 1 : clamp(.94 + .05 * Math.sin(primaryPhase * .42), .9, 1);
    const offsetY = baseOffsetY + waveY;
    const node = galaxyNodes[index];
    heroWaveSamples[index] = waveY;
    node.style.transform = `translate3d(${offsetX.toFixed(3)}px,${offsetY.toFixed(3)}px,${depth.toFixed(3)}px) translate(-50%,-50%) scale(${scale.toFixed(4)})`;
    node.style.opacity = phaseOpacity.toFixed(4);
  });
}

/* Hero-only glass profile card. The member page keeps its existing detail dialog. */
const heroProfileLayer = document.getElementById('heroProfileLayer');
const heroProfileBackdrop = document.getElementById('heroProfileBackdrop');
const heroProfileCard = document.getElementById('heroProfileCard');
const heroProfileClose = document.getElementById('heroProfileClose');
let activeHeroProfile = -1;
let heroProfileTrigger = null;
let pendingHeroProfile = null;
let heroProfileCloseTimer = null;

function positionHeroProfileCard(trigger, clientX, clientY) {
  const triggerRect = trigger.getBoundingClientRect();
  const originX = clientX || triggerRect.left + triggerRect.width / 2;
  const originY = clientY || triggerRect.top + triggerRect.height / 2;
  const margin = 16;
  const gap = 18;

  heroProfileCard.style.left = '0px';
  heroProfileCard.style.top = '0px';
  // Measure the unscaled layout box. getBoundingClientRect() is smaller during the
  // opening scale(.85), which used to place cards partly outside the viewport.
  const cardRect = {
    width: heroProfileCard.offsetWidth,
    height: heroProfileCard.offsetHeight
  };
  let left = originX + gap;
  if (left + cardRect.width > window.innerWidth - margin) left = originX - cardRect.width - gap;
  left = clamp(left, margin, Math.max(margin, window.innerWidth - cardRect.width - margin));
  const top = clamp(originY - cardRect.height * .38, margin, Math.max(margin, window.innerHeight - cardRect.height - margin));
  const cardCenterX = left + cardRect.width / 2;
  const cardCenterY = top + cardRect.height / 2;

  heroProfileCard.style.left = `${left}px`;
  heroProfileCard.style.top = `${top}px`;
  heroProfileCard.style.setProperty('--profile-origin-x', `${originX - cardCenterX}px`);
  heroProfileCard.style.setProperty('--profile-origin-y', `${originY - cardCenterY}px`);
}

function openHeroProfile(index, trigger, clientX, clientY) {
  const profile = heroMemberProfiles[index];
  if (!profile) return;
  activeHeroProfile = index;
  heroProfileTrigger = trigger;
  heroMotionPaused = true;
  refreshExperienceLoop();
  document.getElementById('heroProfileEmoji').textContent = profile.emoji;
  document.getElementById('heroProfileTag').textContent = profile.tag;
  document.getElementById('heroProfileName').textContent = profile.name;
  document.getElementById('heroProfileRole').textContent = profile.role;
  document.getElementById('heroProfileIntro').textContent = profile.intro;
  document.getElementById('heroProfileCollaboration').textContent = `协作偏好：${profile.collaboration}`;

  heroProfileLayer.hidden = false;
  heroProfileLayer.classList.remove('is-open', 'is-closing');
  positionHeroProfileCard(trigger, clientX, clientY);
  void heroProfileLayer.offsetWidth;
  window.requestAnimationFrame(() => {
    heroProfileLayer.classList.add('is-open');
    heroProfileCard.focus({ preventScroll: true });
  });
}

function finishHeroProfileClose(restoreFocus) {
  window.clearTimeout(heroProfileCloseTimer);
  heroProfileLayer.hidden = true;
  heroProfileLayer.classList.remove('is-open', 'is-closing');
  heroMotionPaused = Boolean(pendingHeroProfile);
  refreshExperienceLoop();
  const triggerToRestore = heroProfileTrigger;
  heroProfileTrigger = null;
  activeHeroProfile = -1;

  if (pendingHeroProfile) {
    const pending = pendingHeroProfile;
    pendingHeroProfile = null;
    window.setTimeout(() => openHeroProfile(pending.index, pending.trigger, pending.clientX, pending.clientY), prefersReducedMotion ? 0 : 100);
  } else if (restoreFocus && triggerToRestore?.isConnected) {
    triggerToRestore.focus({ preventScroll: true });
  }
}

function closeHeroProfile(restoreFocus = true) {
  if (heroProfileLayer.hidden || heroProfileLayer.classList.contains('is-closing')) return;
  heroProfileLayer.classList.remove('is-open');
  heroProfileLayer.classList.add('is-closing');
  heroProfileCloseTimer = window.setTimeout(() => finishHeroProfileClose(restoreFocus), prefersReducedMotion ? 20 : 260);
}

function requestHeroProfile(index, trigger, clientX = 0, clientY = 0) {
  if (!heroProfileLayer.hidden) {
    if (index === activeHeroProfile && !heroProfileLayer.classList.contains('is-closing')) return;
    pendingHeroProfile = { index, trigger, clientX, clientY };
    closeHeroProfile(false);
    return;
  }
  openHeroProfile(index, trigger, clientX, clientY);
}

heroProfileBackdrop.addEventListener('click', event => {
  const nextIndex = galaxyNodes.findIndex(node => {
    const rect = node.getBoundingClientRect();
    return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
  });
  if (nextIndex >= 0 && nextIndex !== activeHeroProfile) {
    requestHeroProfile(nextIndex, galaxyNodes[nextIndex], event.clientX, event.clientY);
  } else {
    closeHeroProfile(true);
  }
});
heroProfileClose.addEventListener('click', () => closeHeroProfile(true));
heroProfileCard.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    closeHeroProfile(true);
  } else if (event.key === 'Tab') {
    event.preventDefault();
    if (document.activeElement === heroProfileClose) heroProfileCard.focus({ preventScroll: true });
    else heroProfileClose.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !heroProfileLayer.hidden) {
    event.preventDefault();
    closeHeroProfile(true);
  }
});

/* Three.js space: soft Gaussian point splats, stars, rings and central light. */
const spaceCanvas = document.getElementById('spaceCanvas');
const contactWaterCanvas = document.getElementById('contactWaterCanvas');
const contactWaterZone = document.querySelector('.contact-zone');
let threeRenderer = null;
let threeScene = null;
let threeCamera = null;
let galaxyGroup = null;
let contactWaterRenderer = null;
let contactWaterScene = null;
let contactWaterCamera = null;
let contactWaterMaterial = null;
let contactWater = null;

// Keep enough raster detail for crisp splats while avoiding a 2x/3x DPR redraw on retina screens.
const heroPixelRatio = () => Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.1 : 1.5);
const contactPixelRatio = () => Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1 : 1.25);

function createSoftGlowTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(.12, 'rgba(222,235,255,.95)');
  gradient.addColorStop(.34, 'rgba(130,117,255,.34)');
  gradient.addColorStop(1, 'rgba(43,19,124,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

function initThreeSpace() {
  if (!window.THREE || !spaceCanvas) {
    document.getElementById('spaceFallback').classList.add('is-visible');
    return;
  }
  try {
    const THREE = window.THREE;
    threeRenderer = new THREE.WebGLRenderer({ canvas: spaceCanvas, antialias: false, alpha: true, powerPreference: 'low-power' });
    threeRenderer.setPixelRatio(heroPixelRatio());
    threeRenderer.setSize(window.innerWidth, window.innerHeight, false);
    threeRenderer.setClearColor(0x020307, 1);
    threeScene = new THREE.Scene();
    threeScene.fog = new THREE.FogExp2(0x020307, .022);
    threeCamera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, .1, 120);
    threeCamera.position.set(0, 4.5, 24);
    threeCamera.lookAt(0, 0, 0);
    galaxyGroup = new THREE.Group();
    galaxyGroup.rotation.x = 0;
    galaxyGroup.position.x = 4.05;
    threeScene.add(galaxyGroup);

    const starCount = window.innerWidth < 700 ? 700 : 1300;
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    for (let i = 0; i < starCount; i += 1) {
      const radius = 16 + Math.random() * 55;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.cos(phi) * .65;
      starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      starSizes[i] = Math.random() * 1.8 + .45;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    const starMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aSize; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*(90.0/-mv.z); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `void main(){ vec2 p=gl_PointCoord-0.5; float a=smoothstep(.25,0.0,dot(p,p)); gl_FragColor=vec4(.78,.85,1.0,a*.82); }`
    });
    threeScene.add(new THREE.Points(starGeometry, starMaterial));

    const splatCount = window.innerWidth < 700 ? 1200 : 2200;
    const positions = new Float32Array(splatCount * 3);
    const colors = new Float32Array(splatCount * 3);
    const sizes = new Float32Array(splatCount);
    const colorA = new THREE.Color('#745cff');
    const colorB = new THREE.Color('#74dfff');
    const colorC = new THREE.Color('#cbff37');
    for (let i = 0; i < splatCount; i += 1) {
      const arm = i % 4;
      const radius = Math.pow(Math.random(), .58) * 10.8;
      const angle = radius * 1.32 + arm * Math.PI / 2 + (Math.random() - .5) * .46;
      positions[i * 3] = Math.cos(angle) * radius + (Math.random() - .5) * .55;
      positions[i * 3 + 1] = (Math.random() - .5) * (.32 + radius * .1);
      positions[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - .5) * .55;
      const mixColor = (i % 7 === 0 ? colorC : colorA.clone().lerp(colorB, radius / 11));
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
      sizes[i] = 1.05 + Math.random() * 3.6 * (1 - radius / 14);
    }
    const splatGeometry = new THREE.BufferGeometry();
    splatGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    splatGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    splatGeometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    const splatMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uPixelRatio: { value: threeRenderer.getPixelRatio() } },
      vertexShader: `attribute float aSize; attribute vec3 color; varying vec3 vColor; uniform float uPixelRatio; void main(){ vColor=color; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*uPixelRatio*(82.0/-mv.z); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vColor; void main(){ vec2 p=gl_PointCoord-0.5; float d=dot(p,p); if(d>.25) discard; float gaussian=exp(-13.0*d); gl_FragColor=vec4(vColor,gaussian*.26); }`
    });
    const splats = new THREE.Points(splatGeometry, splatMaterial);
    galaxyGroup.add(splats);

    const glowTexture = createSoftGlowTexture(THREE);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.set(7, 7, 1);
    galaxyGroup.add(glow);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.55, 2), new THREE.MeshBasicMaterial({ color: 0xf6fbff, transparent: true, opacity: .9 }));
    galaxyGroup.add(core);

    if (window.HeroWaterRipple) {
      heroWater = new window.HeroWaterRipple(threeRenderer, THREE, {
        reducedMotion: prefersReducedMotion,
        waveWidth: window.innerWidth < 700 ? 128 : 208,
        fluidWidth: window.innerWidth < 700 ? 128 : 224,
        strength: .205,
        fluidStrength: .028,
        fluidForce: 36,
        fluidViscosity: .9985,
        pressureIterations: 2,
        damping: .982,
        readbackInterval: 72
      });
    }

    window.addEventListener('resize', resizeThree, { passive: true });
  } catch (error) {
    console.warn('WebGL scene fell back to CSS background:', error);
    threeRenderer = null;
    document.getElementById('spaceFallback').classList.add('is-visible');
  }
}

function resizeThree() {
  if (!threeRenderer || !threeCamera) return;
  threeRenderer.setPixelRatio(heroPixelRatio());
  threeRenderer.setSize(window.innerWidth, window.innerHeight, false);
  threeCamera.aspect = window.innerWidth / window.innerHeight;
  threeCamera.updateProjectionMatrix();
  heroWater?.resize(window.innerWidth, window.innerHeight);
  heroStaticRendered = false;
  refreshExperienceLoop();
}

function initContactWater() {
  if (!window.THREE || !window.HeroWaterRipple || !contactWaterCanvas || !contactWaterZone) return;
  try {
    const THREE = window.THREE;
    contactWaterRenderer = new THREE.WebGLRenderer({ canvas: contactWaterCanvas, antialias: false, alpha: false, powerPreference: 'low-power' });
    contactWaterRenderer.setPixelRatio(contactPixelRatio());
    contactWaterRenderer.setClearColor(0x020307, 1);
    contactWaterScene = new THREE.Scene();
    contactWaterCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    contactWaterMaterial = new THREE.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uAspect: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}`,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform float uAspect;
        float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        void main(){
          vec2 centered=vUv-.5;
          centered.x*=uAspect;
          float radius=length(centered);
          float angle=atan(centered.y,centered.x);
          vec3 color=vec3(.006,.009,.026);
          float core=exp(-radius*radius*19.0);
          float nebula=exp(-radius*radius*5.4)*(sin(angle*3.0-radius*25.0+uTime*.055)*.5+.5);
          color+=vec3(.19,.13,.58)*core*.72;
          color+=mix(vec3(.11,.24,.55),vec3(.13,.52,.66),nebula)*nebula*.2;
          color+=vec3(.32,.48,.11)*exp(-radius*radius*31.0)*.22;
          vec2 starGrid=vUv*vec2(176.0,112.0);
          vec2 cell=floor(starGrid);
          vec2 local=fract(starGrid)-.5;
          float random=hash21(cell);
          vec2 starOffset=vec2(hash21(cell+3.1),hash21(cell+7.7))-.5;
          float star=smoothstep(.085,0.0,length(local-starOffset*.68))*step(.972,random);
          float twinkle=.7+.3*sin(uTime*(.7+random)+random*18.0);
          color+=mix(vec3(.55,.7,1.0),vec3(.83,.93,1.0),random)*star*twinkle;
          gl_FragColor=vec4(color,1.0);
        }
      `
    });
    contactWaterScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), contactWaterMaterial));
    contactWater = new window.HeroWaterRipple(contactWaterRenderer, THREE, {
      reducedMotion: prefersReducedMotion,
      waveWidth: window.innerWidth < 700 ? 112 : 168,
      fluidWidth: window.innerWidth < 700 ? 112 : 192,
      strength: .205,
      fluidStrength: .024,
      fluidForce: 32,
      fluidViscosity: .998,
      pressureIterations: 2,
      damping: .982,
      readbackInterval: 82
    });
    resizeContactWater();
    if ('ResizeObserver' in window) new ResizeObserver(resizeContactWater).observe(contactWaterZone);
    else window.addEventListener('resize', resizeContactWater, { passive: true });
  } catch (error) {
    console.warn('Final-galaxy water fell back to the CSS universe:', error);
    contactWaterRenderer = null;
    contactWater = null;
    contactWaterCanvas.classList.add('is-fallback');
  }
}

function resizeContactWater() {
  if (!contactWaterRenderer || !contactWaterCamera || !contactWaterZone) return;
  const width = Math.max(1, contactWaterZone.clientWidth);
  const height = Math.max(1, contactWaterZone.clientHeight);
  contactWaterRenderer.setPixelRatio(contactPixelRatio());
  contactWaterRenderer.setSize(width, height, false);
  contactWaterMaterial.uniforms.uAspect.value = width / height;
  contactWater.resize(width, height);
  contactStaticRendered = false;
  refreshExperienceLoop();
}

function renderContactWater(time) {
  if (!contactWater || !contactWaterRenderer || !contactWaterScene || !contactWaterCamera) return;
  contactWaterMaterial.uniforms.uTime.value = time;
  contactWater.render(contactWaterScene, contactWaterCamera, performance.now());
}

function renderSpace(time) {
  if (!threeRenderer || !threeScene || !threeCamera || !galaxyGroup) return;
  let arrival = 0;
  if (arrivalStartedAt !== null) arrival = clamp((performance.now() - arrivalStartedAt) / 2650, 0, 1);
  const easedArrival = easeOutCubic(arrival);
  pointer.x = lerp(pointer.x, pointer.targetX, .035);
  pointer.y = lerp(pointer.y, pointer.targetY, .035);
  const cameraZ = lerp(42, window.innerWidth < 700 ? 25 : 22, easedArrival);
  threeCamera.position.x = pointer.x * 1.25;
  threeCamera.position.y = lerp(32, window.innerWidth < 700 ? 18 : 20, easedArrival) - pointer.y * .9;
  threeCamera.position.z = cameraZ;
  threeCamera.lookAt(pointer.x * .25, -pointer.y * .18, 0);
  galaxyGroup.rotation.y = time * .000022 + pointer.x * .055;
  galaxyGroup.rotation.z = Math.sin(time * .00012) * .025;
  if (heroWater) heroWater.render(threeScene, threeCamera, performance.now());
  else threeRenderer.render(threeScene, threeCamera);
}

initThreeSpace();
let experienceFrame = null;
let lastExperienceFrame = null;
let heroAnimationSeconds = 0;
let contactStaticRendered = false;

function experienceNeedsFrame() {
  if (!pageIsVisible) return false;
  if (prefersReducedMotion) {
    return (universeInView && !heroStaticRendered) || (contactGalaxyInView && !contactStaticRendered);
  }
  return (universeInView && !heroMotionPaused) || contactGalaxyInView;
}

function scheduleExperienceLoop() {
  if (experienceFrame !== null || !experienceNeedsFrame()) return;
  experienceFrame = window.requestAnimationFrame(experienceLoop);
}

function refreshExperienceLoop() {
  if (experienceNeedsFrame()) {
    scheduleExperienceLoop();
    return;
  }
  if (experienceFrame !== null) window.cancelAnimationFrame(experienceFrame);
  experienceFrame = null;
  lastExperienceFrame = null;
}

function experienceLoop(time) {
  experienceFrame = null;
  if (!experienceNeedsFrame()) {
    lastExperienceFrame = null;
    return;
  }
  // A 120/144 Hz panel does not need to render this deliberately slow scene above ~60 FPS.
  if (!prefersReducedMotion && lastExperienceFrame !== null && time - lastExperienceFrame < 15.5) {
    scheduleExperienceLoop();
    return;
  }
  const delta = lastExperienceFrame === null ? 0 : Math.min(50, time - lastExperienceFrame);
  lastExperienceFrame = time;
  const heroCanAnimate = pageIsVisible && universeInView && !heroMotionPaused;
  if (pageIsVisible && (heroCanAnimate || contactGalaxyInView)) {
    pointer.x = lerp(pointer.x, pointer.targetX, .04);
    pointer.y = lerp(pointer.y, pointer.targetY, .04);
  }
  if (prefersReducedMotion) {
    if (universeInView && !heroStaticRendered) {
      updateEmojiGalaxy(0);
      renderSpace(0);
      heroStaticRendered = true;
    }
    if (contactGalaxyInView && !contactStaticRendered && contactWaterRenderer) {
      renderContactWater(0);
      updateContactGalaxy(0);
      contactStaticRendered = true;
    }
  } else {
    if (heroCanAnimate) {
      heroAnimationSeconds += delta * .001;
      updateEmojiGalaxy(heroAnimationSeconds);
      renderSpace(heroAnimationSeconds * 1000);
    }
    if (contactGalaxyInView && contactWaterRenderer) {
      renderContactWater(time * .001);
      updateContactGalaxy(time * .001);
    }
  }
  scheduleExperienceLoop();
}
scheduleExperienceLoop();

/* One interpolated cursor loop gives every page the same tactile interaction language. */
const siteCursor = document.getElementById('siteCursor');
const siteCursorLabel = document.getElementById('siteCursorLabel');
const cursorPosition = { x: -100, y: -100, targetX: -100, targetY: -100 };
let siteCursorVisible = false;
let siteCursorFrame = null;
let cursorClickTimer = null;

function cursorLabelFor(element) {
  const explicit = element?.closest?.('[data-cursor-label]')?.dataset.cursorLabel;
  if (explicit) return explicit;
  if (element?.closest?.('.galaxy-emoji,.contact-galaxy-emoji,.person-card,.wall-face')) return 'MEET';
  if (element?.closest?.('.question-card,.workflow-step-list button,.category-tab')) return 'VIEW';
  if (element?.closest?.('input,textarea')) return 'TYPE';
  if (element?.closest?.('.form-submit')) return 'SEND';
  if (element?.closest?.('a')) return 'OPEN';
  if (element?.closest?.('button,[role="button"]')) return 'SELECT';
  return '';
}

function updateCursorState(element) {
  const label = cursorLabelFor(element);
  const overRipple = Boolean(element?.closest?.('#universe,.contact-zone'));
  const onLight = Boolean(element?.closest?.('.member-dialog,.loading-gate,.section-light,.section-sand,.manifesto,.site-header.scrolled:not(.on-dark)'));
  siteCursorLabel.textContent = label;
  siteCursor.classList.toggle('is-interactive', Boolean(label));
  siteCursor.classList.toggle('is-ripple', overRipple && !label);
  siteCursor.classList.toggle('is-on-light', onLight);
}

function renderSiteCursor() {
  siteCursorFrame = null;
  if (!siteCursorVisible || document.hidden) return;
  const response = prefersReducedMotion ? 1 : .19;
  cursorPosition.x = lerp(cursorPosition.x, cursorPosition.targetX, response);
  cursorPosition.y = lerp(cursorPosition.y, cursorPosition.targetY, response);
  siteCursor.style.transform = `translate3d(${cursorPosition.x.toFixed(2)}px,${cursorPosition.y.toFixed(2)}px,0)`;
  if (Math.abs(cursorPosition.x - cursorPosition.targetX) > .05 || Math.abs(cursorPosition.y - cursorPosition.targetY) > .05) {
    siteCursorFrame = window.requestAnimationFrame(renderSiteCursor);
  }
}

function scheduleSiteCursor() {
  if (siteCursorFrame === null) siteCursorFrame = window.requestAnimationFrame(renderSiteCursor);
}

if (finePointer) {
  document.documentElement.classList.add('has-custom-cursor');
  window.addEventListener('pointermove', event => {
    cursorPosition.targetX = event.clientX;
    cursorPosition.targetY = event.clientY;
    if (!siteCursorVisible) {
      siteCursorVisible = true;
      cursorPosition.x = event.clientX;
      cursorPosition.y = event.clientY;
      siteCursor.classList.add('is-visible');
    }
    updateCursorState(event.target);
    scheduleSiteCursor();
  }, { passive: true });
  window.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    siteCursor.classList.add('is-pressing');
    siteCursor.classList.remove('is-clicked');
    void siteCursor.offsetWidth;
    siteCursor.classList.add('is-clicked');
    window.clearTimeout(cursorClickTimer);
    cursorClickTimer = window.setTimeout(() => siteCursor.classList.remove('is-clicked'), 620);
  }, { passive: true });
  window.addEventListener('pointerup', () => siteCursor.classList.remove('is-pressing'), { passive: true });
  document.documentElement.addEventListener('mouseleave', () => {
    siteCursorVisible = false;
    siteCursor.classList.remove('is-visible', 'is-pressing');
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && siteCursorVisible) scheduleSiteCursor();
  });
}

/* Pointer movement injects real disturbances into both WebGL water fields; no click is required. */
const cursorLight = document.getElementById('cursorLight');
const rippleZones = [document.getElementById('universe'), document.querySelector('.contact-zone')].filter(Boolean);
const lastRipplePointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
const movingWaveState = {
  hero: { time: 0, x: window.innerWidth / 2, y: window.innerHeight / 2, u: .5, v: .5, ready: false },
  contact: { time: 0, x: window.innerWidth / 2, y: window.innerHeight / 2, u: .5, v: .5, ready: false }
};

function rippleZoneAt(x, y) {
  const hoveredElement = document.elementFromPoint(x, y);
  return hoveredElement?.closest?.('#universe, .contact-zone') || null;
}

function positionCursorLight(x, y) {
  cursorLight.style.transform = `translate3d(${x - 75}px, ${y - 75}px, 0)`;
  cursorLight.classList.add('is-visible');
}

function clearRippleEffects() {
  cursorLight.classList.remove('is-visible');
}

function injectMovingWave(system, state, event, u, v) {
  if (!system || prefersReducedMotion) return;
  const now = performance.now();
  const distance = Math.hypot(event.clientX - state.x, event.clientY - state.y);
  const elapsed = Math.max(1, now - state.time);
  if (state.ready && (elapsed < 18 || distance < 2)) return;
  const speed = clamp(distance / (elapsed * 1.15), 0, 1);
  const strength = (event.buttons ? .064 : .036) + speed * (event.buttons ? .022 : .026);
  const radius = (event.buttons ? .024 : .018) + speed * .006;
  // Feed a continuous, aspect-corrected segment into the FBO field. This creates
  // the viscous ribbon wake seen in the reference instead of disconnected rings.
  system.inject(u, v, strength, radius, {
    previousU: state.ready ? state.u : u,
    previousV: state.ready ? state.v : v,
    trail: state.ready
  });
  state.time = now;
  state.x = event.clientX;
  state.y = event.clientY;
  state.u = u;
  state.v = v;
  state.ready = true;
}

function injectClickWave(system, u, v) {
  if (!system || prefersReducedMotion) return;
  const safeU = clamp(u, .015, .985);
  const safeV = clamp(v, .015, .985);
  // A click creates a strong radial crest, followed by a tiny directional push.
  // The pair reads as a liquid impact without turning the background into a hard ring.
  system.inject(safeU, safeV, .112, .034);
  system.inject(clamp(safeU + .006, .015, .985), clamp(safeV + .003, .015, .985), .058, .052, {
    previousU: clamp(safeU - .008, .015, .985),
    previousV: clamp(safeV - .004, .015, .985),
    trail: true
  });
}

if (finePointer) {
  window.addEventListener('pointermove', event => {
    lastRipplePointer.x = event.clientX;
    lastRipplePointer.y = event.clientY;
    const zone = event.target.closest?.('#universe, .contact-zone') || rippleZoneAt(event.clientX, event.clientY);
    if (!zone) {
      movingWaveState.hero.ready = false;
      movingWaveState.contact.ready = false;
      clearRippleEffects();
      return;
    }
    positionCursorLight(event.clientX, event.clientY);
    if (zone.id === 'universe') {
      injectMovingWave(heroWater, movingWaveState.hero, event, event.clientX / window.innerWidth, 1 - event.clientY / window.innerHeight);
    } else if (contactWaterZone) {
      const rect = contactWaterZone.getBoundingClientRect();
      const u = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const v = clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1);
      injectMovingWave(contactWater, movingWaveState.contact, event, u, v);
    }
    scheduleExperienceLoop();
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', clearRippleEffects);
  window.addEventListener('scroll', () => {
    if (!rippleZoneAt(lastRipplePointer.x, lastRipplePointer.y)) clearRippleEffects();
  }, { passive: true });
}

window.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  const zone = event.target.closest?.('#universe, .contact-zone') || rippleZoneAt(event.clientX, event.clientY);
  if (!zone) return;
  positionCursorLight(event.clientX, event.clientY);
  cursorLight.classList.remove('is-clicked');
  void cursorLight.offsetWidth;
  cursorLight.classList.add('is-clicked');
  if (zone.id === 'universe') {
    injectClickWave(heroWater, event.clientX / window.innerWidth, 1 - event.clientY / window.innerHeight);
  } else if (contactWaterZone) {
    const rect = contactWaterZone.getBoundingClientRect();
    injectClickWave(
      contactWater,
      (event.clientX - rect.left) / Math.max(1, rect.width),
      1 - (event.clientY - rect.top) / Math.max(1, rect.height)
    );
  }
  scheduleExperienceLoop();
}, { passive: true });

/* Automatically moving emoji wall. Every face remains clickable. */
const emojiWall = document.getElementById('emojiWall');
emojiWall.classList.add('is-motion-paused');
const wallColumns = 5;
for (let column = 0; column < wallColumns; column += 1) {
  const subset = members.filter((_, index) => index % wallColumns === column);
  const track = document.createElement('div');
  track.className = 'wall-column';
  track.style.setProperty('--wall-row', String(column));
  for (let repeat = 0; repeat < 2; repeat += 1) {
    const segment = document.createElement('div');
    segment.className = 'wall-segment';
    segment.setAttribute('aria-hidden', String(repeat === 1));
    subset.forEach(member => {
      const button = document.createElement('button');
      const glyph = document.createElement('span');
      button.type = 'button';
      button.className = 'wall-face';
      button.dataset.name = member.name;
      glyph.textContent = member.emoji;
      glyph.setAttribute('aria-hidden', 'true');
      button.appendChild(glyph);
      button.setAttribute('aria-label', `认识 ${member.name}`);
      if (repeat === 1) button.tabIndex = -1;
      button.addEventListener('click', () => openMember(member.index));
      segment.appendChild(button);
    });
    track.appendChild(segment);
  }
  emojiWall.appendChild(track);
}

/* The final message galaxy reuses all 35 member signals across four calm rings. */
const contactGalaxy = document.getElementById('contactGalaxy');
const contactGalaxyNodes = [];
const contactOrbitData = [];
const contactWaveSamples = new Array(members.length).fill(0);
const contactRingCounts = [7, 8, 9, 11];
const contactRingSettings = [
  { radiusX: 16, radiusY: 8, speed: .12 },
  { radiusX: 29, radiusY: 17, speed: .098 },
  { radiusX: 42, radiusY: 28, speed: .078 },
  { radiusX: 54, radiusY: 39, speed: .061 }
];
let contactMemberCursor = 0;
let lastContactWaveTime = 0;
contactRingCounts.forEach((count, ring) => {
  for (let slot = 0; slot < count; slot += 1) {
    const member = members[contactMemberCursor];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'contact-galaxy-emoji';
    button.textContent = member.emoji;
    button.setAttribute('aria-label', `选择 ${member.name} 的 Emoji 作为留言头像`);
    button.addEventListener('click', () => {
      setMessageEmoji(member.emoji);
      contactGalaxyNodes.forEach(node => node.classList.remove('is-selected'));
      button.classList.add('is-selected', 'is-bursting');
      window.setTimeout(() => button.classList.remove('is-bursting'), 560);
      const status = document.getElementById('messageStatus');
      status.classList.remove('is-error');
      status.textContent = `已选择 ${member.emoji} 作为你的留言信号。`;
    });
    contactGalaxy.appendChild(button);
    contactGalaxyNodes.push(button);
    contactOrbitData.push({
      angle: Math.PI * 2 * slot / count + ring * .27,
      ...contactRingSettings[ring]
    });
    contactMemberCursor += 1;
  }
});

function updateContactGalaxy(time) {
  const waveDelta = lastContactWaveTime ? clamp(time - lastContactWaveTime, 0, .05) : 1 / 60;
  const waveResponse = prefersReducedMotion ? 1 : 1 - Math.exp(-waveDelta * 3.2);
  lastContactWaveTime = time;
  contactGalaxy.style.setProperty('--contact-tilt-x', `${pointer.y * -3.8}deg`);
  contactGalaxy.style.setProperty('--contact-tilt-y', `${pointer.x * 4.5}deg`);
  contactOrbitData.forEach((orbit, index) => {
    const angle = orbit.angle + time * orbit.speed;
    const depth = Math.sin(angle);
    const x = 50 + Math.cos(angle) * orbit.radiusX + pointer.x * (1.2 + depth * .7);
    const y = 50 + Math.sin(angle) * orbit.radiusY + pointer.y * (1 + depth * .45);
    const scale = .76 + (depth + 1) * .16;
    const zoneWidth = Math.max(1, contactWaterZone?.clientWidth || window.innerWidth);
    const zoneHeight = Math.max(1, contactWaterZone?.clientHeight || window.innerHeight);
    const sampleX = clamp((contactGalaxy.offsetLeft + x * .01 * contactGalaxy.clientWidth) / zoneWidth, 0, 1);
    const sampleY = clamp(1 - (contactGalaxy.offsetTop + y * .01 * contactGalaxy.clientHeight) / zoneHeight, 0, 1);
    const targetWave = prefersReducedMotion ? 0 : clamp((contactWater?.sample(sampleX, sampleY) || 0) * 68, -8, 8);
    contactWaveSamples[index] = lerp(contactWaveSamples[index], targetWave, waveResponse);
    const node = contactGalaxyNodes[index];
    node.style.left = `${x}%`;
    node.style.top = `calc(${y}% + ${contactWaveSamples[index].toFixed(2)}px)`;
    node.style.opacity = String(.62 + (depth + 1) * .18);
    node.style.zIndex = String(3 + Math.round((depth + 1) * 10));
    node.style.transform = `translate(-50%,-50%) scale(${scale})`;
  });
}

const experienceVisibilityObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle('is-motion-paused', !entry.isIntersecting);
    if (entry.target.id === 'universe') universeInView = entry.isIntersecting;
    if (entry.target.classList.contains('contact-zone')) {
      contactGalaxyInView = entry.isIntersecting;
      if (entry.isIntersecting && !contactWaterRenderer) initContactWater();
    }
  });
  if (!universeInView && !contactGalaxyInView) clearRippleEffects();
  refreshExperienceLoop();
}, { rootMargin: '60px 0px', threshold: 0 });
rippleZones.forEach(zone => experienceVisibilityObserver.observe(zone));

const wallMotionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => entry.target.classList.toggle('is-motion-paused', !entry.isIntersecting));
}, { rootMargin: '80px 0px', threshold: 0 });
wallMotionObserver.observe(emojiWall);

const manifestoMarquee = document.querySelector('.manifesto-marquee');
manifestoMarquee.classList.add('is-motion-paused');
wallMotionObserver.observe(manifestoMarquee);

document.addEventListener('visibilitychange', () => {
  pageIsVisible = !document.hidden;
  document.body.classList.toggle('is-page-hidden', !pageIsVisible);
  if (!pageIsVisible) clearRippleEffects();
  refreshExperienceLoop();
});

/* Six-category manual carousel. */
const categoryTabs = document.getElementById('categoryTabs');
const constellationTrack = document.getElementById('constellationTrack');
const constellationViewport = document.getElementById('constellationViewport');
const carouselProgress = document.getElementById('carouselProgress');
let activeCategory = 0;
let touchStartX = 0;
let categorySwitchTimer = null;
let categorySwitchToken = 0;
let memberSlideAnimations = [];

categories.forEach((category, categoryIndex) => {
  const categoryMembers = members.filter(member => member.category === category.key);
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = `category-tab${categoryIndex === 0 ? ' is-active' : ''}`;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-selected', String(categoryIndex === 0));
  tab.innerHTML = `<b>${category.label}</b><span>${categoryMembers.length}</span>`;
  tab.addEventListener('click', () => setCategory(categoryIndex));
  categoryTabs.appendChild(tab);

  const slide = document.createElement('article');
  slide.className = `constellation-slide${categoryIndex === 0 ? ' is-active' : ''}`;
  slide.setAttribute('aria-hidden', String(categoryIndex !== 0));
  slide.innerHTML = `
    <div class="constellation-info" data-symbol="${category.symbol}" style="--slide-color:${category.color}">
      <small>${String(categoryIndex + 1).padStart(2, '0')} / 06 · ${category.english}</small>
      <h3>${category.label}</h3>
      <p>${category.description}</p>
    </div>
    <div class="constellation-people" style="--slide-color:${category.color}">
      ${categoryMembers.map(member => `
        <button type="button" class="person-card${member.pending ? ' pending' : ''}" data-member="${member.index}" aria-label="查看 ${escapeHTML(member.name)} 的介绍">
          <small>MEMBER ${String(member.index + 1).padStart(2, '0')}</small>
          <span class="person-emoji" style="--person-color:${member.color}">${member.emoji}</span>
          <h4>${escapeHTML(member.name)}</h4>
        </button>`).join('')}
    </div>`;
  constellationTrack.appendChild(slide);
});

const tabs = [...categoryTabs.querySelectorAll('.category-tab')];
const slides = [...constellationTrack.querySelectorAll('.constellation-slide')];
const personCards = [...constellationTrack.querySelectorAll('.person-card')];
personCards.forEach(card => card.addEventListener('click', () => openMember(Number(card.dataset.member))));

function setCategory(index) {
  const nextCategory = (index + categories.length) % categories.length;
  if (nextCategory === activeCategory) return;
  const previousCategory = activeCategory;
  const previousSlide = slides[previousCategory];
  const nextSlide = slides[nextCategory];
  const rawDistance = nextCategory - previousCategory;
  const direction = Math.abs(rawDistance) > categories.length / 2 ? -Math.sign(rawDistance) : Math.sign(rawDistance);
  const travel = Math.min(constellationViewport.clientWidth * .14, 120);
  const switchToken = ++categorySwitchToken;

  memberSlideAnimations.forEach(animation => animation.cancel());
  memberSlideAnimations = [];
  slides.forEach(slide => slide.classList.remove('is-leaving'));
  activeCategory = nextCategory;
  constellationTrack.classList.add('is-switching');
  window.clearTimeout(categorySwitchTimer);
  previousSlide.classList.remove('is-active');
  previousSlide.classList.add('is-leaving');
  nextSlide.classList.add('is-active');
  carouselProgress.style.transform = `translateX(${activeCategory * 100}%)`;
  tabs.forEach((tab, tabIndex) => {
    const active = tabIndex === activeCategory;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  slides.forEach((slide, slideIndex) => slide.setAttribute('aria-hidden', String(slideIndex !== activeCategory)));

  if (!prefersReducedMotion && previousSlide.animate && nextSlide.animate) {
    const timing = { duration: 860, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' };
    const outgoing = previousSlide.animate([
      { opacity: 1, transform: 'translate3d(0,0,0)' },
      { opacity: 0, transform: `translate3d(${-direction * travel}px,0,0)` }
    ], timing);
    const incoming = nextSlide.animate([
      { opacity: 0, transform: `translate3d(${direction * travel}px,0,0)` },
      { opacity: 1, transform: 'translate3d(0,0,0)' }
    ], timing);
    memberSlideAnimations = [outgoing, incoming];
    Promise.allSettled(memberSlideAnimations.map(animation => animation.finished)).then(() => {
      if (switchToken !== categorySwitchToken) return;
      previousSlide.classList.remove('is-leaving');
      memberSlideAnimations.forEach(animation => animation.cancel());
      memberSlideAnimations = [];
    });
  } else {
    previousSlide.classList.remove('is-leaving');
  }

  const activeTab = tabs[activeCategory];
  if (categoryTabs.scrollWidth > categoryTabs.clientWidth + 2) {
    categoryTabs.scrollTo({
      left: activeTab.offsetLeft - categoryTabs.clientWidth / 2 + activeTab.offsetWidth / 2,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }
  categorySwitchTimer = window.setTimeout(() => constellationTrack.classList.remove('is-switching'), prefersReducedMotion ? 0 : 910);
}
document.getElementById('categoryPrev').addEventListener('click', () => setCategory(activeCategory - 1));
document.getElementById('categoryNext').addEventListener('click', () => setCategory(activeCategory + 1));
constellationViewport.addEventListener('pointerdown', event => { touchStartX = event.clientX; });
constellationViewport.addEventListener('pointerup', event => {
  const distance = event.clientX - touchStartX;
  if (Math.abs(distance) > 45) setCategory(activeCategory + (distance < 0 ? 1 : -1));
});
constellationViewport.addEventListener('pointercancel', () => { touchStartX = 0; });

/* Three question cards reveal one answer panel at a time. */
const questionCards = [...document.querySelectorAll('[data-question]')];
const questionPanels = [...document.querySelectorAll('[data-question-panel]')];
function showQuestion(key) {
  questionCards.forEach(card => {
    const active = card.dataset.question === key;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-selected', String(active));
  });
  questionPanels.forEach(panel => {
    const active = panel.dataset.questionPanel === key;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
}
questionCards.forEach(card => card.addEventListener('click', () => showQuestion(card.dataset.question)));

/* Recruitment orbit: switch the three proof layers without leaving the page. */
const recruitmentTabs = [...document.querySelectorAll('[data-recruitment-tab]')];
const recruitmentPanels = [...document.querySelectorAll('[data-recruitment-panel]')];
function showRecruitmentPanel(key) {
  recruitmentTabs.forEach(tab => {
    const active = tab.dataset.recruitmentTab === key;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  recruitmentPanels.forEach(panel => {
    const active = panel.dataset.recruitmentPanel === key;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
}
recruitmentTabs.forEach(tab => tab.addEventListener('click', () => showRecruitmentPanel(tab.dataset.recruitmentTab)));

/* A manual-first workflow demo. Playback starts only after the user asks for it. */
const workflowSteps = [
  { emoji: '💡', meta: 'DAY 0 · SIGNAL', title: '一个念头，先被看见', description: '想法不需要完整。先把它放到桌面上，让伙伴可以回应、补充和质疑。', output: '一条可被回应的想法', camera: { x: '66%', y: '22%', scale: 1, panX: '0px', panY: '0px', label: 'CAM 00 · WIDE' } },
  { emoji: '✋', meta: 'DAY 0 · TRIGGER', title: '5 个人响应，项目启动', description: '降低落地门槛，不等待全员一致。五个真实回应，就足以组成第一支行动小队。', output: '核心参与者与决策人', camera: { x: '48%', y: '28%', scale: 1.12, panX: '22px', panY: '-8px', label: 'CAM 01 · PUSH IN' } },
  { emoji: '🔧', meta: 'DAY 0 · BREAKDOWN', title: '当天拆成可执行步骤', description: '明确目标、责任人、完成标准与截止时间，让每一步都可以被推进和检查。', output: '任务清单与时间线', camera: { x: '73%', y: '30%', scale: 1.22, panX: '-28px', panY: '12px', label: 'CAM 02 · DETAIL' } },
  { emoji: '⚡', meta: 'DAY 1—2 · BUILD', title: '不同能力开始并行', description: '执行先锋与创意输出同步工作，问题及时暴露，信息持续同步，不让等待吃掉时间。', output: '第一版网页、长图或 Demo', camera: { x: '38%', y: '24%', scale: 1.34, panX: '34px', panY: '16px', label: 'CAM 03 · TRACK' } },
  { emoji: '🔍', meta: 'DAY 3—4 · REFINE', title: '真实反馈，再改一版', description: '不是拼完就交。检查逻辑、细节和体验，用“两点认可 + 一个建议”推动版本变好。', output: '经过校验的优化版本', camera: { x: '62%', y: '20%', scale: 1.46, panX: '-18px', panY: '-16px', label: 'CAM 04 · MACRO' } },
  { emoji: '🚀', meta: 'DAY 5—6 · DELIVER', title: '整理、终审、完成交付', description: '汇总最终内容，确认交付标准与下一步，让这次协作沉淀成下次可以复用的方法。', output: '一个真正站在面前的成品', camera: { x: '50%', y: '24%', scale: .94, panX: '0px', panY: '0px', label: 'CAM 05 · HERO' } }
];
const workflowStage = document.querySelector('.workflow-stage');
const workflowButtons = [...document.querySelectorAll('[data-flow-step]')];
const workflowStepList = document.getElementById('workflowStepList');
const workflowHorizontal = document.querySelector('.workflow-horizontal');
const workflowBackgroundLayers = [...document.querySelectorAll('.workflow-background')];
const workflowPlay = document.getElementById('workflowPlay');
let activeWorkflowStep = 0;
let workflowTimer = null;
let workflowChangeTimer = null;
let activeWorkflowBackground = 0;

function switchWorkflowBackground(stepIndex) {
  if (!workflowBackgroundLayers.length) return;
  const currentLayer = workflowBackgroundLayers[activeWorkflowBackground];
  const nextLayerIndex = (activeWorkflowBackground + 1) % workflowBackgroundLayers.length;
  const nextLayer = workflowBackgroundLayers[nextLayerIndex];
  nextLayer.className = `workflow-background workflow-theme-${stepIndex}`;
  window.requestAnimationFrame(() => {
    nextLayer.classList.add('is-visible');
    currentLayer.classList.remove('is-visible');
  });
  activeWorkflowBackground = nextLayerIndex;
}

function stopWorkflowPlayback() {
  if (workflowTimer) window.clearInterval(workflowTimer);
  workflowTimer = null;
  workflowPlay.classList.remove('is-playing');
  workflowPlay.innerHTML = '<span>▶</span> 播放完整流程';
}

function setWorkflowStep(index) {
  activeWorkflowStep = clamp(index, 0, workflowSteps.length - 1);
  const step = workflowSteps[activeWorkflowStep];
  window.clearTimeout(workflowChangeTimer);
  workflowStage.classList.add('is-changing');
  workflowStage.dataset.flowTheme = String(activeWorkflowStep);
  switchWorkflowBackground(activeWorkflowStep);
  workflowChangeTimer = window.setTimeout(() => {
    document.getElementById('workflowCounter').textContent = `STEP ${String(activeWorkflowStep).padStart(2, '0')} / 05`;
    document.getElementById('workflowEmoji').textContent = step.emoji;
    document.getElementById('workflowCopy').innerHTML = `<small>${step.meta}</small><h3>${step.title}</h3><p>${step.description}</p>`;
    document.getElementById('workflowOutput').innerHTML = `<span>OUTPUT</span><b>${step.output}</b>`;
    workflowStage.style.setProperty('--focus-x', step.camera.x);
    workflowStage.style.setProperty('--focus-y', step.camera.y);
    workflowStage.style.setProperty('--camera-scale', step.camera.scale);
    workflowStage.style.setProperty('--camera-pan-x', step.camera.panX);
    workflowStage.style.setProperty('--camera-pan-y', step.camera.panY);
    document.getElementById('workflowCameraLabel').textContent = step.camera.label;
    document.getElementById('workflowProgress').style.transform = `scaleX(${activeWorkflowStep / (workflowSteps.length - 1)})`;
    workflowStepList.style.setProperty('--chain-progress', `${activeWorkflowStep / (workflowSteps.length - 1) * 100}%`);
    workflowButtons.forEach((button, buttonIndex) => {
      button.classList.toggle('is-active', buttonIndex === activeWorkflowStep);
      button.classList.toggle('is-complete', buttonIndex < activeWorkflowStep);
      if (buttonIndex === activeWorkflowStep) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    const activeButton = workflowButtons[activeWorkflowStep];
    if (workflowHorizontal.scrollWidth > workflowHorizontal.clientWidth + 2) {
      workflowHorizontal.scrollTo({
        left: activeButton.offsetLeft - workflowHorizontal.clientWidth / 2 + activeButton.offsetWidth / 2,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    }
    workflowStage.classList.remove('is-changing');
  }, prefersReducedMotion ? 0 : 220);
}

workflowButtons.forEach((button, index) => button.addEventListener('click', () => {
  stopWorkflowPlayback();
  setWorkflowStep(index);
}));
workflowPlay.addEventListener('click', () => {
  if (workflowTimer) {
    stopWorkflowPlayback();
    return;
  }
  setWorkflowStep(0);
  workflowPlay.classList.add('is-playing');
  workflowPlay.innerHTML = '<span>Ⅱ</span> 暂停流程演示';
  workflowTimer = window.setInterval(() => {
    if (activeWorkflowStep >= workflowSteps.length - 1) {
      stopWorkflowPlayback();
      return;
    }
    setWorkflowStep(activeWorkflowStep + 1);
  }, 1900);
});

/* Navigation, section tracking and reveals. */
const siteHeader = document.getElementById('siteHeader');
const navLinks = [...document.querySelectorAll('.nav-link')];
const navSlider = document.getElementById('navSlider');
const pageTransition = document.getElementById('pageTransition');
const pageTransitionIcon = document.getElementById('pageTransitionIcon');
const pageTransitionLabel = document.getElementById('pageTransitionLabel');
const sectionTransitionMeta = {
  universe: { icon: '✦', label: '进入星系' },
  manifesto: { icon: '◉', label: '认识我们' },
  members: { icon: '◌', label: '遇见成员' },
  recruitment: { icon: '✹', label: '加入轨道' },
  connect: { icon: '↗', label: '建立连接' }
};
let pageScrollFrame = null;
let pageTransitionTimer = null;

function positionNavSlider(link) {
  if (!link || !navSlider) return;
  navSlider.style.width = `${link.offsetWidth}px`;
  navSlider.style.transform = `translateX(${link.offsetLeft}px)`;
}

function setActiveNavigation(id) {
  const activeLink = navLinks.find(link => link.dataset.scroll === id) || navLinks[0];
  navLinks.forEach(link => link.classList.toggle('is-active', link === activeLink));
  positionNavSlider(activeLink);
}

function cancelPageScroll() {
  if (pageScrollFrame) window.cancelAnimationFrame(pageScrollFrame);
  pageScrollFrame = null;
  document.documentElement.classList.remove('is-page-sliding');
}

function slideToSection(target) {
  if (!target) return;
  cancelPageScroll();
  const startY = window.scrollY;
  const targetY = target.getBoundingClientRect().top + window.scrollY;
  const distance = targetY - startY;
  if (prefersReducedMotion || Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    return;
  }
  const duration = clamp(900 + Math.abs(distance) * .1, 980, 1600);
  const startedAt = performance.now();
  document.documentElement.classList.add('is-page-sliding');
  const ease = progress => progress < .5 ? 16 * Math.pow(progress, 5) : 1 - Math.pow(-2 * progress + 2, 5) / 2;
  const tick = now => {
    const progress = clamp((now - startedAt) / duration, 0, 1);
    window.scrollTo(0, startY + distance * ease(progress));
    if (progress < 1) pageScrollFrame = window.requestAnimationFrame(tick);
    else cancelPageScroll();
  };
  pageScrollFrame = window.requestAnimationFrame(tick);
}

function playPageTransition(targetId) {
  if (!pageTransition) return;
  const meta = sectionTransitionMeta[targetId] || sectionTransitionMeta.universe;
  pageTransitionIcon.textContent = meta.icon;
  pageTransitionLabel.textContent = meta.label;
  window.clearTimeout(pageTransitionTimer);
  pageTransition.classList.remove('is-active');
  void pageTransition.offsetWidth;
  pageTransition.classList.add('is-active');
  pageTransitionTimer = window.setTimeout(() => pageTransition.classList.remove('is-active'), prefersReducedMotion ? 80 : 1250);
}

document.querySelectorAll('[data-scroll]').forEach(control => {
  control.addEventListener('click', event => {
    const target = document.getElementById(event.currentTarget.dataset.scroll);
    if (event.currentTarget.classList.contains('nav-link')) setActiveNavigation(target?.id);
    playPageTransition(target?.id);
    slideToSection(target);
  });
});
window.addEventListener('wheel', cancelPageScroll, { passive: true });
window.addEventListener('touchstart', cancelPageScroll, { passive: true });
window.addEventListener('resize', () => positionNavSlider(document.querySelector('.nav-link.is-active')), { passive: true });
window.addEventListener('load', () => positionNavSlider(document.querySelector('.nav-link.is-active')));
if (document.fonts?.ready) document.fonts.ready.then(() => positionNavSlider(document.querySelector('.nav-link.is-active')));
window.requestAnimationFrame(() => positionNavSlider(document.querySelector('.nav-link.is-active')));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    setActiveNavigation(id);
    const isDark = entry.target.classList.contains('section-dark') || entry.target.classList.contains('section-ink');
    siteHeader.classList.toggle('on-dark', isDark);
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
document.querySelectorAll('[data-section]').forEach(section => sectionObserver.observe(section));

function updateHeader() {
  siteHeader.classList.toggle('scrolled', window.scrollY > 36);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

/* Localized type color: only glyphs inside a small pointer radius light up. */
const localizedInkTargets = [...document.querySelectorAll([
  '.universe-copy h2',
  '.impact-title',
  '.manifesto blockquote',
  '.members-heading h2',
  '.recruitment-hero h2',
  '.recruitment-panel-intro h3',
  '.recruitment-proof-copy h3',
  '.recruitment-apply h3',
  '.recruitment-quote blockquote',
  '.connect-heading h2',
  '.contact-copy .contact-display',
  '.closing-line h3'
].join(','))];

function wrapLocalizedInk(target) {
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue.trim()) textNodes.push(walker.currentNode);
  }
  textNodes.forEach(node => {
    const fragment = document.createDocumentFragment();
    Array.from(node.nodeValue).forEach(character => {
      if (/\s/.test(character)) {
        fragment.appendChild(document.createTextNode(character));
        return;
      }
      const letter = document.createElement('span');
      letter.className = 'ink-letter';
      letter.textContent = character;
      fragment.appendChild(letter);
    });
    node.replaceWith(fragment);
  });
}

localizedInkTargets.forEach(target => {
  target.classList.add('localized-ink');
  wrapLocalizedInk(target);
  const letters = [...target.querySelectorAll('.ink-letter')];
  let letterMetrics = [];
  let inkFrame = null;
  let pointerX = 0;
  let pointerY = 0;
  const measureLetters = () => {
    letterMetrics = letters.map(letter => {
      const rect = letter.getBoundingClientRect();
      return { letter, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    });
  };
  target.addEventListener('pointerenter', measureLetters, { passive: true });
  target.addEventListener('pointermove', event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (inkFrame !== null) return;
    inkFrame = window.requestAnimationFrame(() => {
      letterMetrics.forEach(metric => {
        const distance = Math.hypot(pointerX - metric.x, pointerY - metric.y);
        metric.letter.classList.toggle('is-color-near', distance <= 104);
        metric.letter.classList.toggle('is-color-hot', distance <= 48);
      });
      inkFrame = null;
    });
  }, { passive: true });
  target.addEventListener('pointerleave', () => {
    if (inkFrame !== null) window.cancelAnimationFrame(inkFrame);
    inkFrame = null;
    letters.forEach(letter => letter.classList.remove('is-color-near', 'is-color-hot'));
  }, { passive: true });
});

/* Lightweight magnetic hover for the primary entrance button. */
if (finePointer) {
  document.querySelectorAll('.magnetic').forEach(button => {
    button.addEventListener('pointermove', event => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * .05}px, ${y * .08}px)`;
    });
    button.addEventListener('pointerleave', () => { button.style.transform = ''; });
  });

  document.querySelectorAll('.question-card, .person-card, .workflow-stage, .workflow-console, .connect-card, .message-panel, .signal-examples').forEach(surface => {
    const glow = document.createElement('span');
    glow.className = 'surface-glow';
    glow.setAttribute('aria-hidden', 'true');
    surface.classList.add('has-surface-glow');
    surface.appendChild(glow);
    let glowFrame = null;
    let glowX = 0;
    let glowY = 0;
    surface.addEventListener('pointermove', event => {
      const rect = surface.getBoundingClientRect();
      glowX = event.clientX - rect.left;
      glowY = event.clientY - rect.top;
      if (glowFrame !== null) return;
      glowFrame = window.requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${glowX - 110}px,${glowY - 110}px,0)`;
        glow.classList.add('is-visible');
        glowFrame = null;
      });
    });
    surface.addEventListener('pointerleave', () => glow.classList.remove('is-visible'));
  });
}

document.addEventListener('pointerdown', event => {
  if (event.button !== 0 || prefersReducedMotion) return;
  const control = event.target.closest?.('button, a, input, textarea');
  if (!control) return;
  const feedback = document.createElement('span');
  feedback.className = 'tap-feedback';
  feedback.style.left = `${event.clientX}px`;
  feedback.style.top = `${event.clientY}px`;
  feedback.setAttribute('aria-hidden', 'true');
  document.body.appendChild(feedback);
  feedback.addEventListener('animationend', () => feedback.remove(), { once: true });
  if (event.pointerType === 'touch' && navigator.vibrate) navigator.vibrate(8);
}, { passive: true });

/* Private backend delivery. The form sends to the team mailbox; no delete control is exposed in the page. */
const messageForm = document.getElementById('messageForm');
const messageText = document.getElementById('messageText');
const messageCharCount = document.getElementById('messageCharCount');
const messageStatus = document.getElementById('messageStatus');
const messagePanel = document.getElementById('messagePanel');
const messageSubmit = document.getElementById('messageSubmit');
const API_BASE = window.location.protocol === 'file:' ? 'http://127.0.0.1:4173' : '';
const MESSAGE_BACKEND = document.body.dataset.messageBackend || 'node';

function setMessageStatus(text, isError = false) {
  messageStatus.classList.toggle('is-error', isError);
  messageStatus.textContent = text;
}

function setMessageBusy(isBusy) {
  messageForm.setAttribute('aria-busy', String(isBusy));
  messageSubmit.disabled = isBusy;
  messageSubmit.classList.toggle('is-loading', isBusy);
  messageForm.querySelectorAll('input, textarea').forEach(field => { field.disabled = isBusy; });
}

function clearMessageErrors() {
  messageForm.querySelectorAll('label').forEach(label => label.classList.remove('is-invalid'));
  messageStatus.classList.remove('is-error');
}

messageText.addEventListener('input', () => {
  messageCharCount.textContent = messageText.value.length;
  messageText.closest('label').classList.remove('is-invalid');
});

document.getElementById('messageContact').addEventListener('input', event => {
  event.currentTarget.closest('label').classList.remove('is-invalid');
});

async function submitNodeMessage(payload) {
  const response = await fetch(`${API_BASE}/api/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || '后端暂时没有接收这条留言。');
}

async function submitNetlifyMessage(payload) {
  const formData = new URLSearchParams({
    'form-name': messageForm.getAttribute('name') || 'emoji-team-message',
    name: payload.name,
    contact: payload.contact,
    message: payload.message,
    emoji: payload.emoji,
    'bot-field': ''
  });
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formData.toString()
  });
  if (!response.ok) throw new Error('私密表单暂时没有接收这条留言，请稍后再试。');
}

messageForm.addEventListener('submit', async event => {
  event.preventDefault();
  clearMessageErrors();
  const nameInput = document.getElementById('messageName');
  const contactInput = document.getElementById('messageContact');
  const name = nameInput.value.trim() || '匿名访客';
  const contact = contactInput.value.trim();
  const message = messageText.value.trim();
  let invalid = false;

  if (!contact) { contactInput.closest('label').classList.add('is-invalid'); invalid = true; }
  if (!message) { messageText.closest('label').classList.add('is-invalid'); invalid = true; }
  if (invalid) {
    setMessageStatus('还需要填写联系方式和你的想法。', true);
    return;
  }

  if (MESSAGE_BACKEND === 'github-pages') {
    setMessageStatus('网站已上线，私密留言邮箱通道正在配置中。请稍后再来投递你的想法。');
    return;
  }

  setMessageBusy(true);
  setMessageStatus('正在通过私密通道投递……');
  try {
    const payload = { name, contact, message, emoji: activeMessageEmoji };
    if (MESSAGE_BACKEND === 'netlify') await submitNetlifyMessage(payload);
    else await submitNodeMessage(payload);
    messageForm.reset();
    setMessageEmoji(activeMessageEmoji);
    messageCharCount.textContent = '0';
    setMessageStatus(MESSAGE_BACKEND === 'netlify'
      ? '已私密投递，团队会通过邮箱收到这条留言。'
      : '已发送至团队邮箱。页面没有保存或公开你的留言。');
    messagePanel.classList.add('is-success');
    window.setTimeout(() => messagePanel.classList.remove('is-success'), 900);
  } catch (error) {
    setMessageStatus(error.message || '发送失败，请检查后端是否已启动。', true);
  } finally {
    setMessageBusy(false);
  }
});

document.getElementById('focusMessage').addEventListener('click', () => {
  messagePanel.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
  messagePanel.classList.remove('is-pulsing');
  requestAnimationFrame(() => messagePanel.classList.add('is-pulsing'));
  window.setTimeout(() => document.getElementById('messageName').focus({ preventScroll: true }), prefersReducedMotion ? 0 : 700);
});
