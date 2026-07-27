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
const universeSection = document.getElementById('universe');
const heroGalaxyMetrics = { width: 1, height: 1, offsetTop: 0 };
const heroWaveSamples = new Array(orbitData.length).fill(0);
const HERO_WAVE_OMEGA = Math.PI * 2 / 8;
const HERO_WAVE_NUMBER = -.5;
let heroStaticRendered = false;
let lastHeroWaveTime = 0;
let heroCoreWaveSample = 0;

function measureHeroGalaxy() {
  heroGalaxyMetrics.width = Math.max(1, emojiUniverse.clientWidth);
  heroGalaxyMetrics.height = Math.max(1, emojiUniverse.clientHeight);
  heroGalaxyMetrics.offsetTop = universeSection.offsetTop;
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
  const galaxyCenterX = window.innerWidth * (mobile ? .58 : .60);
  const galaxyCenterY = heroGalaxyMetrics.offsetTop - window.scrollY + window.innerHeight * (mobile ? .43 : .49);
  const canSampleHeroWater = Boolean(heroWater?.readbackEnabled && heroWater?.readbackAvailable);
  const coreWaterHeight = canSampleHeroWater ? heroWater.sample(galaxyCenterX / window.innerWidth, 1 - galaxyCenterY / window.innerHeight) : 0;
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
    const sampledHeight = canSampleHeroWater ? heroWater.sample(sampleX, sampleY) : 0;
    const radialResponse = .42 + orbit.amplitude / 12 * .58;
    const fallbackWave = orbit.amplitude * Math.sin(primaryPhase) + orbit.amplitude * .4 * Math.sin(theta + HERO_WAVE_OMEGA * .5 * motionTime + Math.PI / 3);
    const targetWaveY = prefersReducedMotion ? 0 : canSampleHeroWater ? clamp(sampledHeight * 72 * radialResponse, -7.5, 7.5) : fallbackWave * .62;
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

// The scene is intentionally soft and atmospheric. Use a small adaptive
// resolution drop on retina/mobile/ultra-wide screens to keep scrolling and
// pointer feedback responsive while preserving the same visual composition.
const ambientPixelRatio = () => {
  const deviceRatio = window.devicePixelRatio || 1;
  if (window.innerWidth < 700) return Math.min(deviceRatio, .9);
  if (deviceRatio > 1.15 || window.innerWidth > 1600) return Math.min(deviceRatio, .85);
  return Math.min(deviceRatio, 1);
};
const heroPixelRatio = ambientPixelRatio;
const contactPixelRatio = ambientPixelRatio;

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

    const starCount = window.innerWidth < 700 ? 480 : 900;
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

    const splatCount = window.innerWidth < 700 ? 900 : 1600;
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
    splatGeometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    splatGeometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    const splatMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uPixelRatio: { value: threeRenderer.getPixelRatio() } },
      vertexShader: `attribute float aSize; attribute vec3 aColor; varying vec3 vColor; uniform float uPixelRatio; void main(){ vColor=aColor; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*uPixelRatio*(82.0/-mv.z); gl_Position=projectionMatrix*mv; }`,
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
        readback: false,
        sceneScale: .82,
        waveWidth: window.innerWidth < 700 ? 112 : 176,
        fluidWidth: window.innerWidth < 700 ? 112 : 192,
        strength: .205,
        fluidStrength: .028,
        fluidForce: 36,
        fluidViscosity: .9985,
        pressureIterations: 2,
        damping: .982,
        readbackInterval: 140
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
      readback: false,
      sceneScale: .8,
      waveWidth: window.innerWidth < 700 ? 96 : 144,
      fluidWidth: window.innerWidth < 700 ? 96 : 160,
      strength: .205,
      fluidStrength: .024,
      fluidForce: 32,
      fluidViscosity: .998,
      pressureIterations: 2,
      damping: .982,
      readbackInterval: 160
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
const experienceFrameInterval = () => (
  window.devicePixelRatio > 1.15 || window.innerWidth > 1600 ? 28 : 15.5
);

function experienceNeedsFrame() {
  if (!pageIsVisible || document.body.classList.contains('program-is-open')) return false;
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
  // Keep the cursor and native scrolling at full refresh while the slow ambient
  // WebGL layer adapts to expensive high-DPI or ultra-wide frame buffers.
  if (!prefersReducedMotion && lastExperienceFrame !== null && time - lastExperienceFrame < experienceFrameInterval()) {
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
let cursorSurfaceFrame = null;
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
  const onProgramDarkSurface = Boolean(element?.closest?.('.program-gallery,.program-hero-media'));
  const onLight = Boolean(
    !onProgramDarkSurface
    && element?.closest?.('.member-dialog,.loading-gate,.program-experience,.section-light,.section-sand,.manifesto,.site-header.scrolled:not(.on-dark)')
  );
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

function refreshCursorSurface() {
  cursorSurfaceFrame = null;
  if (!siteCursorVisible || document.hidden) return;
  const x = clamp(cursorPosition.targetX, 0, Math.max(0, window.innerWidth - 1));
  const y = clamp(cursorPosition.targetY, 0, Math.max(0, window.innerHeight - 1));
  updateCursorState(document.elementFromPoint(x, y));
}

function scheduleCursorSurfaceRefresh() {
  if (cursorSurfaceFrame === null) {
    cursorSurfaceFrame = window.requestAnimationFrame(refreshCursorSurface);
  }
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
  document.addEventListener('scroll', scheduleCursorSurfaceRefresh, { passive: true, capture: true });
  window.addEventListener('resize', scheduleCursorSurfaceRefresh, { passive: true });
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
    if (document.body.classList.contains('program-is-open')) {
      clearRippleEffects();
      return;
    }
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
  if (document.body.classList.contains('program-is-open')) return;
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
  const zoneWidth = Math.max(1, contactWaterZone?.clientWidth || window.innerWidth);
  const zoneHeight = Math.max(1, contactWaterZone?.clientHeight || window.innerHeight);
  const galaxyLeft = contactGalaxy.offsetLeft;
  const galaxyTop = contactGalaxy.offsetTop;
  const galaxyWidth = contactGalaxy.clientWidth;
  const galaxyHeight = contactGalaxy.clientHeight;
  const canSampleContactWater = Boolean(contactWater?.readbackEnabled && contactWater?.readbackAvailable);
  contactGalaxy.style.setProperty('--contact-tilt-x', `${pointer.y * -3.8}deg`);
  contactGalaxy.style.setProperty('--contact-tilt-y', `${pointer.x * 4.5}deg`);
  contactOrbitData.forEach((orbit, index) => {
    const angle = orbit.angle + time * orbit.speed;
    const depth = Math.sin(angle);
    const x = 50 + Math.cos(angle) * orbit.radiusX + pointer.x * (1.2 + depth * .7);
    const y = 50 + Math.sin(angle) * orbit.radiusY + pointer.y * (1 + depth * .45);
    const scale = .76 + (depth + 1) * .16;
    const sampleX = clamp((galaxyLeft + x * .01 * galaxyWidth) / zoneWidth, 0, 1);
    const sampleY = clamp(1 - (galaxyTop + y * .01 * galaxyHeight) / zoneHeight, 0, 1);
    const fallbackWave = Math.sin(angle * 1.45 + time * .9 + index * .11) * (1.25 + orbit.radiusY * .035);
    const sampledWave = canSampleContactWater ? contactWater.sample(sampleX, sampleY) * 68 : fallbackWave;
    const targetWave = prefersReducedMotion ? 0 : clamp(sampledWave, -8, 8);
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
    const targetId = event.currentTarget.dataset.scroll;
    if (targetId === 'connect') showRecruitmentPanel('connect');
    const target = document.getElementById(targetId);
    if (event.currentTarget.classList.contains('nav-link')) setActiveNavigation(target?.id);
    playPageTransition(target?.id);
    requestAnimationFrame(() => slideToSection(target));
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
  if (MESSAGE_BACKEND === 'github-pages') {
    setMessageStatus('公开站点的留言功能正在配置中；当前不会收集、上传或保存你填写的信息。');
    return;
  }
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

  setMessageBusy(true);
  setMessageStatus('正在通过私密通道投递……');
  try {
    const payload = { name, contact, message, emoji: activeMessageEmoji };
    if (MESSAGE_BACKEND === 'local') {
      const localMessages = JSON.parse(localStorage.getItem('emoji-team-local-messages') || '[]');
      localMessages.unshift({ ...payload, createdAt: new Date().toISOString() });
      localStorage.setItem('emoji-team-local-messages', JSON.stringify(localMessages.slice(0, 50)));
      await Promise.resolve();
    } else if (MESSAGE_BACKEND === 'netlify') await submitNetlifyMessage(payload);
    else await submitNodeMessage(payload);
    messageForm.reset();
    setMessageEmoji(activeMessageEmoji);
    messageCharCount.textContent = '0';
    setMessageStatus(MESSAGE_BACKEND === 'local'
      ? '已保存在这台设备的浏览器中，仅用于本地演示。'
      : MESSAGE_BACKEND === 'netlify'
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

/* =========================================================
   Local editorial motion for the recruitment chapter.
   Intentionally dependency-free: works by opening index.html.
   ========================================================= */
(() => {
  const studioPoster = document.getElementById('beichenKineticPoster');
  const studioPosterWater = studioPoster?.querySelector('.kinetic-water');
  const studioBeliefRail = document.querySelector('.studio-belief-rail');
  const studioRecruitment = document.querySelector('.studio-recruitment');
  const principleCards = [...document.querySelectorAll('[data-principle-card]')];
  const proofRails = [...document.querySelectorAll('[data-drag-scroll]')];
  let studioScrollRaf = 0;

  if (studioPoster && !prefersReducedMotion) {
    const resetPoster = () => {
      studioPoster.style.setProperty('--poster-x', '0px');
      studioPoster.style.setProperty('--poster-y', '0px');
      studioPoster.style.setProperty('--poster-rx', '0deg');
      studioPoster.style.setProperty('--poster-ry', '0deg');
      studioPoster.style.setProperty('--water-x', '50%');
      studioPoster.style.setProperty('--water-y', '50%');
    };
    studioPoster.addEventListener('pointermove', event => {
      const rect = studioPoster.getBoundingClientRect();
      const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1) - .5;
      const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1) - .5;
      studioPoster.style.setProperty('--poster-x', `${nx * 34}px`);
      studioPoster.style.setProperty('--poster-y', `${ny * 28}px`);
      studioPoster.style.setProperty('--poster-rx', `${ny * -4.5}deg`);
      studioPoster.style.setProperty('--poster-ry', `${nx * 5.5}deg`);
      studioPoster.style.setProperty('--water-x', `${(nx + .5) * 100}%`);
      studioPoster.style.setProperty('--water-y', `${(ny + .5) * 100}%`);
    }, { passive: true });
    studioPoster.addEventListener('pointerdown', event => {
      if (!studioPosterWater || event.button !== 0) return;
      const rect = studioPoster.getBoundingClientRect();
      const burst = document.createElement('i');
      burst.className = 'kinetic-water-burst';
      burst.style.left = `${event.clientX - rect.left}px`;
      burst.style.top = `${event.clientY - rect.top}px`;
      studioPosterWater.appendChild(burst);
      burst.addEventListener('animationend', () => burst.remove(), { once: true });
    });
    studioPoster.addEventListener('pointerleave', resetPoster);
  }

  if (principleCards.length) {
    const principleFocusObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-focused', entry.isIntersecting && entry.intersectionRatio > .56));
    }, { threshold: [.2, .56, .82], rootMargin: '-8% 0px -12%' });
    principleCards.forEach(card => principleFocusObserver.observe(card));
  }

  const studioMotionTargets = [studioPoster, studioBeliefRail].filter(Boolean);
  if (studioMotionTargets.length) {
    const studioMotionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-motion-paused', !entry.isIntersecting));
    }, { rootMargin: '140px 0px', threshold: 0 });
    studioMotionTargets.forEach(target => studioMotionObserver.observe(target));
  }

  proofRails.forEach(rail => {
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;
    rail.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      isDown = true;
      moved = false;
      startX = event.clientX;
      startScroll = rail.scrollLeft;
      rail.classList.add('is-dragging');
      rail.setPointerCapture?.(event.pointerId);
    });
    rail.addEventListener('pointermove', event => {
      if (!isDown) return;
      const delta = event.clientX - startX;
      if (Math.abs(delta) > 4) moved = true;
      rail.scrollLeft = startScroll - delta * 1.08;
      if (moved) event.preventDefault();
    });
    const finishDrag = event => {
      if (!isDown) return;
      isDown = false;
      rail.classList.remove('is-dragging');
      try { rail.releasePointerCapture?.(event.pointerId); } catch (_) {}
    };
    rail.addEventListener('pointerup', finishDrag);
    rail.addEventListener('pointercancel', finishDrag);
    rail.addEventListener('dragstart', event => event.preventDefault());
    rail.addEventListener('click', event => {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
      }
    }, true);
  });

  function updateStudioScrollMotion() {
    studioScrollRaf = 0;
    if (!studioRecruitment) return;
    const viewportH = Math.max(window.innerHeight, 1);

    if (!prefersReducedMotion && window.innerWidth > 1180) {
      principleCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const centerDelta = (rect.top + rect.height * .5 - viewportH * .5) / viewportH;
        const shift = clamp(centerDelta * -46, -34, 34) + index * 2;
        card.style.setProperty('--principle-shift', `${shift}px`);
      });
    }
  }

  const requestStudioUpdate = () => {
    if (!studioScrollRaf) studioScrollRaf = requestAnimationFrame(updateStudioScrollMotion);
  };
  window.addEventListener('scroll', requestStudioUpdate, { passive: true });
  window.addEventListener('resize', requestStudioUpdate, { passive: true });
  requestStudioUpdate();
})();

/* =========================================================
   Program story routes.
   The five pills in the recruitment chapter open immersive,
   keyboard-accessible local pages with public-source context.
   ========================================================= */
(() => {
  const programOrder = ['yes-go', 'human-lab', 'human-gathering', 'campus-co-create', 'more-happening'];
  const programStories = {
    'yes-go': {
      index: '01',
      title: 'YES GO 行动',
      english: 'LIFE DIRECTION EXPEDITION',
      eyebrow: 'PROGRAM 01 · YES GO',
      accent: '#c8ff00',
      accentSoft: '#eaffaa',
      headline: '把人生方向，从“想一想”带到“亲自经历”。',
      lead: '北辰青年公开页面把 YES GO 描述为一段由真实体验、深度连接和持续实践推动的成长行动：先打破固化认知，再在更长时间里探索可能，最终把答案交还给行动中的自己。',
      tags: ['认识自己', '真实体验', '深度连接', '长期探索'],
      hero: './assets/programs/yes-go-hero.jpg',
      heroAlt: '北辰青年 YES GO 行动参与者在现场相拥',
      imageSource: 'BEICHEN YOUTH · PUBLIC ARCHIVE',
      metrics: [
        { value: '100', label: '人成长行动营', note: '官网公开页面使用的项目定位。' },
        { value: '5', label: '类新体验', note: '生命、职业、演讲、艺术与创意等体验主题。' },
        { value: '3', label: '阶段成长路径', note: '从打破、探索，到长期重塑与实践。' }
      ],
      sectionTitle: '它不是一堂只需要坐着听的课，<br />而是一段由经历推动的成长路径。',
      sectionLead: '公开介绍强调“打破空间限制、创造深度链接”。比起获得一套标准答案，更重要的是在不同现场里观察自己、回应他人，并用一次次选择确认真正关心的方向。',
      moments: [
        { title: '打破：重新认识自己', text: '通过生命、职业、表达、艺术与创意相关的新体验，撬动习惯性的判断，让“我以为的自己”接受真实场景的检验。' },
        { title: '探索：让可能持续发生', text: '把短期体验延伸为更长时间的实践，在尝试、复盘和新的关系中，逐渐分辨什么只是好奇，什么值得长期投入。' },
        { title: '连接：让不同经验相遇', text: '参与者来自不同高校、行业与人生阶段。连接不是为了交换标签，而是借他人的视角扩大自己能够看见的世界。' },
        { title: '重塑：把目标放进现实', text: '当阶段性的方向开始清晰，真正的改变仍要靠项目、作品和持续行动完成。资源只负责托举，选择依然属于自己。' }
      ],
      gallery: [
        { src: './assets/programs/yes-go-hero.jpg', alt: 'YES GO 行动现场中的拥抱与连接', title: '深度连接不是口号', meta: 'YES GO / CONNECTION' },
        { src: './assets/programs/yes-go-steps.jpg', alt: 'YES GO 行动公开页面展示的三阶段成长路径', title: '打破 · 探索 · 重塑', meta: 'PUBLIC FRAMEWORK' },
        { src: './assets/programs/campus-workshop.jpg', alt: '青年围坐交流和共同讨论', title: '答案在对话与实践里变清楚', meta: 'FIELD DIALOGUE' }
      ],
      sourceNote: '本页依据北辰青年 YES GO 公开官网整理。页面中的项目结构与数字是官网展示的阶段性口径，不代表 2026 年 7 月的实时招生、费用或运营状态；图片来自北辰青年公开官网，仅用于本地项目介绍演示。',
      sourceUrl: 'https://mp.yes-go.cn/yesgo/',
      sourceLabel: '查看 YES GO 公开介绍'
    },
    'human-lab': {
      index: '02',
      title: '有趣人类实验室',
      english: 'INTEREST-BEING LAB',
      eyebrow: 'PROGRAM 02 · HUMAN LAB',
      accent: '#71d5ff',
      accentSoft: '#c8edff',
      headline: '把年轻人的好奇，变成一次可以共同参与的社会实验。',
      lead: '有趣人类实验室以线上社交媒体为入口，围绕阅读、自律、社交、视野与能力成长等议题发起青年社群行动。它最有生命力的地方，是把一个带点疯狂的提问，设计成很多普通人都能加入的真实体验。',
      tags: ['青年议题', '线上实验', '共同参与', '创意行动'],
      hero: './assets/programs/more-emotion.jpg',
      heroAlt: '北辰青年合作案例中的情绪体验馆霓虹现场',
      imageSource: 'INTEREST-BEING LAB · PUBLIC IMAGE',
      metrics: [
        { value: '300+', label: '阶段性实验', note: '北辰青年官网展示的两年阶段性数据。' },
        { value: '50万+', label: '累计参与', note: '官网公开页面中的阶段性参与口径。' },
        { value: '1000万+', label: '文案阅读', note: '官网公开页面中的阶段性传播口径。' }
      ],
      sectionTitle: '一个好实验，先让人产生“我也想加入”的冲动，<br />再把这股冲动变成彼此可见的行动。',
      sectionLead: '实验主题可以很轻，也可以触及孤独、职业、睡眠、关系与告别。共同点是参与门槛足够清晰，过程足够有趣，最终还能留下一段可分享、可回应的公共记忆。',
      moments: [
        { title: '从一个具体问题开始', text: '“能不能用声音温暖陌生人？”“能不能交换一次专业或职业？”具体的问题比宏大口号更容易召集真实回应。' },
        { title: '把参与设计成体验', text: '任务卡、声音收集、线上配对、限时挑战与共同创作，让参与者不只是阅读内容，而是成为故事本身。' },
        { title: '让陌生人产生连接', text: '实验常常把原本不会相遇的人放进同一套规则，让交流有起点，也让差异不再只是屏幕上的标签。' },
        { title: '把结果重新交给公众', text: '语音、文字、纪念物、行动记录和共同作品被整理出来，成为下一轮讨论的入口，也让一次活动拥有更长的回声。' }
      ],
      gallery: [
        { src: './assets/programs/more-emotion.jpg', alt: '关注情绪议题的沉浸式体验空间', title: '让难以表达的情绪被看见', meta: 'EMOTION EXPERIENCE' },
        { src: './assets/programs/lab-action.jpg', alt: '青年行动中的夜间纸袋装置', title: '把想法变成可触摸的线索', meta: 'ACTION OBJECT' },
        { src: './assets/programs/lab-community.jpg', alt: '青年社群线下分享现场', title: '让参与者成为现场的一部分', meta: 'COMMUNITY FIELD' }
      ],
      sourceNote: '本页依据北辰青年“有趣人类行动”公开官网整理。300+、50 万+与 1000 万+为官网页面展示的两年阶段性数据，不应视为 2026 年 7 月的实时累计值；图片来自其公开官网，仅用于本地介绍演示。',
      sourceUrl: 'https://www.yes-go.cn/action/',
      sourceLabel: '查看有趣人类行动公开资料'
    },
    'human-gathering': {
      index: '03',
      title: '有趣人类大会',
      english: 'YOUTH GATHERING',
      eyebrow: 'PROGRAM 03 · GATHERING',
      accent: '#ff93c9',
      accentSoft: '#ffd0e7',
      headline: '让青年人站上舞台，也让不同城市、行业与文化在同一现场相遇。',
      lead: '北辰青年官网介绍，有趣人类大会在 2019 年由北辰青年与空体共同发起，围绕青年成长议题组织主论坛、创意市集、青年分享计划和多种现场体验。它不是只有嘉宾在说的会议，而是一座可以逛、可以问、可以表达的青年文化现场。',
      tags: ['主论坛', '创意市集', '青年表达', '城市连接'],
      hero: './assets/programs/gathering-hero.jpg',
      heroAlt: '北辰青年公开官网中的有趣人类大会会场',
      imageSource: 'YOUTH GATHERING · PUBLIC IMAGE',
      metrics: [
        { value: '2019', label: '公开发起年份', note: '北辰青年官网介绍的首届发起时间。' },
        { value: '14×14', label: '行业与青年分享', note: '公开介绍中的分论坛结构：14 个行业、14 位青年。' },
        { value: '2 DAYS', label: '多元现场', note: '论坛、市集、分享与青年体验在同一场域交织。' }
      ],
      sectionTitle: '真正有活力的大会，不只提供观点，<br />还允许每个人带着自己的问题穿行其中。',
      sectionLead: '主论坛提供更大的时代视野，创意市集让不同青年文化项目彼此碰撞，分论坛把舞台交给真实的年轻表达，多种体验模块则让参会者从“观看”进入“参与”。',
      moments: [
        { title: '主论坛：把青年放进时代现场', text: '让不同领域的行动者面对面分享，也展示当下中国青年的真实状态、思考力与行动力。' },
        { title: '创意市集：让项目彼此勾连', text: '社会创新、旅行、文创、公益、美食与手作等多种青年文化项目在现场发生连接，观众也能直接互动。' },
        { title: '青年分享：把舞台交给本人', text: '公开介绍中的青年分享计划以短时间、真表达为原则，不追求煽情技巧，而是让经验本身站到聚光灯下。' },
        { title: '鲜潮体验：让气氛真正流动', text: '辩论、音乐、好奇指南与多种参与式模块，为严肃议题留出更轻盈、更年轻的进入方式。' }
      ],
      gallery: [
        { src: './assets/programs/gathering-hero.jpg', alt: '有趣人类大会大型会场与舞台', title: '让有趣的灵魂，终将相遇', meta: 'MAIN GATHERING' },
        { src: './assets/programs/gathering-forum.jpg', alt: '大会主论坛舞台分享现场', title: '观点被听见，也被回应', meta: 'MAIN FORUM' },
        { src: './assets/programs/gathering-share.jpg', alt: '青年讲者在舞台上分享', title: '把舞台留给真实表达', meta: 'YOUTH VOICE' }
      ],
      sourceNote: '本页依据北辰青年“有趣人类行动”公开官网对 2019 年有趣人类大会的介绍整理，属于历史项目资料展示，不代表 2026 年 7 月仍按相同形式举办或正在售票；图片来自其公开官网，仅用于本地介绍演示。',
      sourceUrl: 'https://www.yes-go.cn/action/',
      sourceLabel: '查看有趣人类大会公开介绍'
    },
    'campus-co-create': {
      index: '04',
      title: '校园共创项目',
      english: 'CAMPUS CO-CREATION',
      eyebrow: 'PROGRAM 04 · LOCAL ADAPTATION',
      accent: '#ffe361',
      accentSoft: '#fff0a8',
      headline: '从校园里一个真实问题出发，把内容、社群、活动和作品串成完整项目。',
      lead: '北辰青年公开资料长期呈现全国高校分社、线上线下联动及品牌校园项目。Emoji Team 把这套方法转译成更适合校园团队的共创路径：不只“参加过”，而是从发现问题、召集伙伴到完成公开作品，真正走完一次 0 到 1。',
      tags: ['校园现场', '项目制实践', '内容与活动', '本地共创'],
      hero: './assets/programs/campus-workshop.jpg',
      heroAlt: '北辰青年校园项目中青年围坐共创讨论',
      imageSource: 'CAMPUS FIELD · PUBLIC IMAGE',
      metrics: [
        { value: '0→1', label: '完整项目', note: '从问题、策划、执行，到作品与复盘。' },
        { value: '3', label: '协作主线', note: '内容、社群与活动相互支撑，而不是各做各的。' },
        { value: '1', label: '公开成果', note: '让每一次投入都留下可见、可复用的证据。' }
      ],
      sectionTitle: '共创不是把任务切碎后各自完成，<br />而是让每个人都知道：我们为什么做、怎样算做好。',
      sectionLead: '一个校园项目可以从凌晨四点的校园、一次宿舍观察、一群人的焦虑或一个尚未被满足的需求开始。核心不是活动规模，而是团队是否真正理解现场，并把答案做成可验证的第一版。',
      moments: [
        { title: '观察：先去现场，再写方案', text: '访谈、走访、记录与体验，让真实的人和具体场景成为项目起点，而不是用想象替代需求。' },
        { title: '召集：让不同能力进入同一张桌子', text: '内容、视觉、运营、技术与活动伙伴一起定义问题，也一起确认目标、边界与完成标准。' },
        { title: '行动：用小规模第一版验证', text: '先做一场沙龙、一次校园行动、一页网页或一组内容，用真实反馈判断哪些假设成立。' },
        { title: '沉淀：把经验变成下一次的起点', text: '公开作品、项目复盘、素材归档和方法清单，让成果不只属于当次参与者，也能被后来的人继续使用。' }
      ],
      gallery: [
        { src: './assets/programs/campus-workshop.jpg', alt: '校园青年围坐讨论项目方案', title: '不同能力进入同一张桌子', meta: 'CO-CREATION TABLE' },
        { src: './assets/programs/campus-coffee.jpg', alt: '凌晨校园行动中青年向工作人员递出咖啡', title: '从真实校园现场出发', meta: 'CAMPUS ACTION' },
        { src: './assets/programs/more-gsvc.jpg', alt: '青年团队围绕创新项目共同讨论', title: '把想法推进成可以回应的问题', meta: 'PROJECT WORKSHOP' }
      ],
      sourceNote: '“校园共创项目”是 Emoji Team 根据北辰青年公开资料中的全国高校联动、校园品牌项目与行动方法所做的本地化转译，并非对北辰青年当前官方产品名称、合作关系或招募状态的确认。图片来自北辰青年公开官网，仅用于本地介绍演示。',
      sourceUrl: 'https://www.yes-go.cn/action/',
      sourceLabel: '查看校园行动与合作案例'
    },
    'more-happening': {
      index: '05',
      title: '更多正在发生',
      english: 'MORE IN MOTION',
      eyebrow: 'PROGRAM 05 · OPEN HORIZON',
      accent: '#a798ff',
      accentSoft: '#ded8ff',
      headline: '从一场行动到一个青年文化生态，新的连接总会长出下一种形状。',
      lead: '北辰青年公开页面还呈现了全国分社联动、WeekUP 行动、GSVC 创新创业大赛、品牌共创、快闪体验与多种青年议题项目。它们形式不同，却共享同一种底层逻辑：把洞察变成可参与的体验，把参与变成真实的关系与改变。',
      tags: ['全国联动', '社会创新', '品牌共创', '持续发生'],
      hero: './assets/programs/more-gsvc.jpg',
      heroAlt: '青年团队围坐研究创新创业议题',
      imageSource: 'MORE IN MOTION · PUBLIC IMAGE',
      metrics: [
        { value: 'ONLINE', label: '线上行动', note: '让跨城市参与拥有更低的进入门槛。' },
        { value: 'OFFLINE', label: '线下发生', note: '把关系、体验与青年文化带回真实空间。' },
        { value: 'TOGETHER', label: '跨界共创', note: '高校、青年组织、企业与公共议题形成新的组合。' }
      ],
      sectionTitle: '项目名字可以改变，媒介可以改变，<br />但“让人真正参与”始终是最重要的设计。',
      sectionLead: '当内容不只负责传播、活动不只负责热闹、合作不只负责曝光时，一个项目才可能同时产生体验、关系、作品与长期价值。',
      moments: [
        { title: '全国联动：让城市彼此响应', text: '线上议题与不同城市、高校的线下行动互相呼应，让同一个问题在不同生活现场得到新的回答。' },
        { title: '社会创新：把关注变成项目', text: '创新创业大赛与青年项目让参与者面对真实社会问题，练习研究、协作、表达与落地。' },
        { title: '品牌共创：让合作拥有公共价值', text: '咖啡、校园招聘、情绪体验与快闪空间等案例，把品牌资源转化成青年愿意参与的内容和体验。' },
        { title: '新的可能：给下一次发生留位置', text: '最有生命力的团队不会把过去的案例复制到底，而会持续观察当下的人，再为新的问题设计新的入口。' }
      ],
      gallery: [
        { src: './assets/programs/more-emotion.jpg', alt: '品牌合作中的情绪体验馆霓虹装置', title: '让品牌空间承载真实议题', meta: 'CO-BRANDING' },
        { src: './assets/programs/more-gsvc.jpg', alt: '青年团队围坐研究创新议题', title: '连接、研究，再把答案做出来', meta: 'TEAM IN ACTION' },
        { src: './assets/programs/more-event.jpg', alt: 'GSVC 创新创业大赛会场', title: '让社会问题进入青年项目现场', meta: 'SOCIAL INNOVATION' }
      ],
      sourceNote: '本页依据北辰青年“有趣人类行动”公开官网中的全国分社、品牌合作、WeekUP 与 GSVC 等栏目整理，属于公开历史案例的编辑式概览，不代表 2026 年 7 月的实时项目清单或开放状态；图片来自其公开官网，仅用于本地介绍演示。',
      sourceUrl: 'https://www.yes-go.cn/action/',
      sourceLabel: '查看更多公开行动与案例'
    }
  };

  const lifeField = document.getElementById('lifeField');
  let lifePointerFrame = 0;
  if (lifeField && finePointer && !prefersReducedMotion) {
    document.addEventListener('pointermove', event => {
      if (document.body.classList.contains('program-is-open')) return;
      if (lifePointerFrame) return;
      lifePointerFrame = requestAnimationFrame(() => {
        lifePointerFrame = 0;
        lifeField.style.setProperty('--life-x', `${event.clientX}px`);
        lifeField.style.setProperty('--life-y', `${event.clientY}px`);
      });
    }, { passive: true });
  }

  const programExperience = document.getElementById('programExperience');
  const programScroll = document.getElementById('programScroll');
  const programPage = document.getElementById('programPage');
  const programClose = document.getElementById('programClose');
  const programRouteIndex = document.getElementById('programRouteIndex');
  const programRouteName = document.getElementById('programRouteName');
  const programReadProgress = document.getElementById('programReadProgress');
  const programEyebrow = document.getElementById('programEyebrow');
  const programEnglish = document.getElementById('programEnglish');
  const programTitle = document.getElementById('programTitle');
  const programHeadline = document.getElementById('programHeadline');
  const programLead = document.getElementById('programLead');
  const programTags = document.getElementById('programTags');
  const programHeroImage = document.getElementById('programHeroImage');
  const programImageSource = document.getElementById('programImageSource');
  const programMetrics = document.getElementById('programMetrics');
  const programSectionTitle = document.getElementById('programSectionTitle');
  const programSectionLead = document.getElementById('programSectionLead');
  const programMoments = document.getElementById('programMoments');
  const programGallery = document.getElementById('programGallery');
  const programSourceNote = document.getElementById('programSourceNote');
  const programSourceLink = document.getElementById('programSourceLink');
  const programPrevious = document.getElementById('programPrevious');
  const programNext = document.getElementById('programNext');
  const programPreviousName = document.getElementById('programPreviousName');
  const programNextName = document.getElementById('programNextName');
  const programTriggers = [...document.querySelectorAll('[data-program-route]')];
  const baseDocumentTitle = document.title;
  const inertTargets = [
    document.querySelector('.site-header'),
    document.querySelector('main'),
    document.querySelector('.site-footer')
  ].filter(Boolean);
  let currentProgramKey = null;
  let programTrigger = null;
  let programCloseTimer = 0;
  let programRevealObserver = null;
  let programPointerFrame = 0;

  if (!programExperience || !programScroll || !programPage) return;

  const programImagePreloads = new Map();

  function preloadProgramImage(src, priority = 'auto') {
    if (!src) return null;
    const existing = programImagePreloads.get(src);
    if (existing) {
      if (priority === 'high') existing.fetchPriority = 'high';
      return existing;
    }
    const image = new Image();
    image.decoding = 'async';
    image.fetchPriority = priority;
    image.src = src;
    programImagePreloads.set(src, image);
    return image;
  }

  function preloadProgramStory(story) {
    if (!story) return;
    preloadProgramImage(story.hero, 'high');
    story.gallery.forEach((image, index) => preloadProgramImage(image.src, index === 0 ? 'high' : 'low'));
  }

  function preloadAllProgramStories() {
    programOrder.forEach(key => preloadProgramStory(programStories[key]));
  }

  function programHashKey() {
    const match = window.location.hash.match(/^#program\/([a-z-]+)$/);
    return match && programStories[match[1]] ? match[1] : null;
  }

  function setProgramInert(value) {
    inertTargets.forEach(target => {
      target.inert = value;
      target.setAttribute('aria-hidden', value ? 'true' : 'false');
    });
  }

  function setProgramTheme(story) {
    programExperience.style.setProperty('--program-accent', story.accent);
    programExperience.style.setProperty('--program-accent-soft', story.accentSoft);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', story.accent);
  }

  function renderProgramStory(key) {
    const story = programStories[key];
    if (!story) return;
    preloadProgramStory(story);
    currentProgramKey = key;
    const currentIndex = programOrder.indexOf(key);
    const previousKey = programOrder[(currentIndex - 1 + programOrder.length) % programOrder.length];
    const nextKey = programOrder[(currentIndex + 1) % programOrder.length];

    setProgramTheme(story);
    programRouteIndex.textContent = `${story.index} / ${String(programOrder.length).padStart(2, '0')}`;
    programRouteName.textContent = story.title;
    programEyebrow.textContent = story.eyebrow;
    programEnglish.textContent = story.english;
    programTitle.textContent = story.title;
    programHeadline.textContent = story.headline;
    programLead.textContent = story.lead;
    programTags.innerHTML = story.tags.map(tag => `<span>${tag}</span>`).join('');
    programHeroImage.decoding = 'async';
    programHeroImage.fetchPriority = 'high';
    programHeroImage.src = story.hero;
    programHeroImage.alt = story.heroAlt;
    programImageSource.textContent = story.imageSource;
    programMetrics.innerHTML = story.metrics.map((metric, index) => `
      <article class="program-metric${/[A-Za-z]{7,}/.test(metric.value) ? ' is-word' : ''}">
        <span>0${index + 1} / KEY SIGNAL</span>
        <div><strong>${metric.value}</strong><p><b>${metric.label}</b><br />${metric.note}</p></div>
      </article>
    `).join('');
    programSectionTitle.innerHTML = story.sectionTitle;
    programSectionLead.textContent = story.sectionLead;
    programMoments.innerHTML = story.moments.map((moment, index) => `
      <article class="program-moment" data-program-reveal>
        <div class="program-moment-top"><span>${String(index + 1).padStart(2, '0')}</span><i>${story.index}</i></div>
        <div><h4>${moment.title}</h4><p>${moment.text}</p></div>
      </article>
    `).join('');
    programGallery.innerHTML = story.gallery.map((image, index) => `
      <figure>
        <img src="${image.src}" alt="${image.alt}" loading="eager" decoding="async" fetchpriority="${index === 0 ? 'high' : 'low'}" />
        <figcaption><b>${image.title}</b><span>${image.meta}</span></figcaption>
      </figure>
    `).join('');
    programSourceNote.textContent = story.sourceNote;
    programSourceLink.href = story.sourceUrl;
    programSourceLink.innerHTML = `${story.sourceLabel} <b>↗</b>`;
    programPrevious.dataset.programSwitch = previousKey;
    programNext.dataset.programSwitch = nextKey;
    programPreviousName.textContent = programStories[previousKey].title;
    programNextName.textContent = programStories[nextKey].title;
    document.title = `${story.title} · Emoji Team`;

    programScroll.scrollTop = 0;
    programExperience.style.setProperty('--program-progress', '0%');
    programReadProgress.style.width = '0%';
    bindProgramCardMotion();
    observeProgramReveals();
  }

  function observeProgramReveals() {
    programRevealObserver?.disconnect();
    const revealTargets = [...programPage.querySelectorAll('[data-program-reveal]')];
    revealTargets.forEach(target => target.classList.remove('is-revealed'));
    if (prefersReducedMotion) {
      revealTargets.forEach(target => target.classList.add('is-revealed'));
      return;
    }
    programRevealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        programRevealObserver.unobserve(entry.target);
      });
    }, { root: programScroll, threshold: .14, rootMargin: '0px 0px -7% 0px' });
    revealTargets.forEach(target => programRevealObserver.observe(target));
  }

  function bindProgramCardMotion() {
    if (!finePointer || prefersReducedMotion) return;
    programPage.querySelectorAll('[data-program-tilt]').forEach(card => {
      card.onpointermove = event => {
        const rect = card.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - .5;
        const ny = (event.clientY - rect.top) / rect.height - .5;
        card.style.setProperty('--tilt-x', `${ny * -4.5}deg`);
        card.style.setProperty('--tilt-y', `${nx * 5.5}deg`);
      };
      card.onpointerleave = () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      };
    });
    programPage.querySelectorAll('.program-moment').forEach(card => {
      card.onpointermove = event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--moment-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--moment-y', `${event.clientY - rect.top}px`);
      };
    });
  }

  function updateProgramProgress() {
    const maxScroll = Math.max(programScroll.scrollHeight - programScroll.clientHeight, 1);
    const progress = clamp(programScroll.scrollTop / maxScroll, 0, 1);
    const value = `${progress * 100}%`;
    programExperience.style.setProperty('--program-progress', value);
    programReadProgress.style.width = value;
  }

  function openProgramStory(key, options = {}) {
    const story = programStories[key];
    if (!story) return;
    const { trigger = null, historyMode = 'none' } = options;
    if (trigger) programTrigger = trigger;
    window.clearTimeout(programCloseTimer);

    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      programExperience.style.setProperty('--program-pointer-x', `${rect.left + rect.width / 2}px`);
      programExperience.style.setProperty('--program-pointer-y', `${rect.top + rect.height / 2}px`);
    } else {
      programExperience.style.setProperty('--program-pointer-x', '50%');
      programExperience.style.setProperty('--program-pointer-y', '50%');
    }

    renderProgramStory(key);
    document.body.classList.add('program-is-open');
    setProgramInert(true);
    if (programExperience.hidden) {
      programExperience.hidden = false;
      programExperience.classList.remove('is-closing');
      void programExperience.offsetWidth;
      programExperience.classList.add('is-open');
      refreshExperienceLoop();
      if (finePointer && siteCursor.parentElement !== programExperience) {
        programExperience.appendChild(siteCursor);
        document.documentElement.classList.add('program-experience-open');
        siteCursor.classList.add('is-on-light');
      }
      requestAnimationFrame(() => programScroll.focus({ preventScroll: true }));
    } else {
      programExperience.classList.remove('is-closing');
      programExperience.classList.add('is-open');
    }

    if (historyMode === 'push') {
      window.history.pushState({ programOpen: true, key }, '', `#program/${key}`);
    } else if (historyMode === 'replace') {
      window.history.replaceState({ programOpen: true, key }, '', `#program/${key}`);
    }
  }

  function finishProgramClose() {
    programExperience.hidden = true;
    programExperience.classList.remove('is-open', 'is-closing');
    document.body.classList.remove('program-is-open');
    refreshExperienceLoop();
    setProgramInert(false);
    if (finePointer && siteCursor.parentElement === programExperience) {
      document.body.appendChild(siteCursor);
      document.documentElement.classList.remove('program-experience-open');
      siteCursor.classList.remove('is-on-light');
    }
    document.title = baseDocumentTitle;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#030407');
    programRevealObserver?.disconnect();
    const focusTarget = programTrigger;
    currentProgramKey = null;
    if (focusTarget && document.contains(focusTarget)) focusTarget.focus({ preventScroll: true });
  }

  function closeProgramStory() {
    if (programExperience.hidden || programExperience.classList.contains('is-closing')) return;
    programExperience.classList.remove('is-open');
    programExperience.classList.add('is-closing');
    programCloseTimer = window.setTimeout(finishProgramClose, prefersReducedMotion ? 20 : 480);
  }

  function requestProgramClose() {
    if (window.history.state?.programOpen) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', '#recruitment');
      closeProgramStory();
    }
  }

  function switchProgramStory(key) {
    if (!programStories[key]) return;
    const exitAnimation = typeof programPage.animate === 'function'
      ? programPage.animate(
        [{ opacity: 1, transform: 'translateY(0)' }, { opacity: .15, transform: 'translateY(18px)' }],
        { duration: prefersReducedMotion ? 1 : 220, easing: 'cubic-bezier(.4,0,1,1)' }
      )
      : null;
    const exitFinished = exitAnimation?.finished?.catch(() => {}) || Promise.resolve();
    exitFinished.then(() => {
      renderProgramStory(key);
      window.history.replaceState({ programOpen: true, key }, '', `#program/${key}`);
      if (typeof programPage.animate === 'function') {
        programPage.animate(
          [{ opacity: .2, transform: 'translateY(-18px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: prefersReducedMotion ? 1 : 520, easing: 'cubic-bezier(.22,1,.36,1)' }
        );
      }
    });
  }

  programTriggers.forEach(trigger => {
    const preload = () => preloadProgramStory(programStories[trigger.dataset.programRoute]);
    trigger.addEventListener('pointerenter', preload, { once: true, passive: true });
    trigger.addEventListener('focus', preload, { once: true });
    trigger.addEventListener('click', () => {
      preload();
      openProgramStory(trigger.dataset.programRoute, { trigger, historyMode: 'push' });
    });
  });
  const programTriggerRail = document.querySelector('.studio-programs');
  if (programTriggerRail && 'IntersectionObserver' in window) {
    const programPreloadObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      preloadAllProgramStories();
      programPreloadObserver.disconnect();
    }, { rootMargin: '600px 0px', threshold: 0 });
    programPreloadObserver.observe(programTriggerRail);
  }
  programClose.addEventListener('click', requestProgramClose);
  programPrevious.addEventListener('click', () => switchProgramStory(programPrevious.dataset.programSwitch));
  programNext.addEventListener('click', () => switchProgramStory(programNext.dataset.programSwitch));
  programScroll.addEventListener('scroll', updateProgramProgress, { passive: true });

  programExperience.addEventListener('pointermove', event => {
    if (programPointerFrame || prefersReducedMotion) return;
    programPointerFrame = requestAnimationFrame(() => {
      programPointerFrame = 0;
      programExperience.style.setProperty('--program-pointer-x', `${event.clientX}px`);
      programExperience.style.setProperty('--program-pointer-y', `${event.clientY}px`);
    });
  }, { passive: true });

  document.addEventListener('keydown', event => {
    if (programExperience.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      requestProgramClose();
      return;
    }
    if (event.key === 'ArrowLeft' && !event.target.matches('input, textarea')) {
      event.preventDefault();
      switchProgramStory(programPrevious.dataset.programSwitch);
      return;
    }
    if (event.key === 'ArrowRight' && !event.target.matches('input, textarea')) {
      event.preventDefault();
      switchProgramStory(programNext.dataset.programSwitch);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...programExperience.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
      .filter(element => !element.hidden && element.getClientRects().length);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('popstate', () => {
    const key = programHashKey();
    if (key) openProgramStory(key, { historyMode: 'none' });
    else closeProgramStory();
  });

  const initialProgramKey = programHashKey();
  if (initialProgramKey) {
    window.addEventListener('load', () => {
      window.setTimeout(() => openProgramStory(initialProgramKey, { historyMode: 'none' }), prefersReducedMotion ? 0 : 500);
    }, { once: true });
  }
})();
