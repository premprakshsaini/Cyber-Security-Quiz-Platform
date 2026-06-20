// ============================================================
//  CYBERQUIZ — script.js
// ============================================================

// ============================================================
//  QUESTION BANK (30 questions across 6 categories)
// ============================================================
const QUESTIONS = [
  // ------- NETWORK -------
  {
    cat: 'Network', diff: 'Beginner', defTime: 20,
    q: 'What does a firewall primarily do?',
    opts: ['Encrypts all data at rest', 'Filters network traffic based on rules', 'Backs up network data automatically', 'Monitors server CPU usage'],
    ans: 1,
    exp: 'A firewall inspects incoming and outgoing packets and allows or blocks them based on predefined rules — acting as a gatekeeper between trusted and untrusted network zones.'
  },
  {
    cat: 'Network', diff: 'Beginner', defTime: 20,
    q: 'What is the primary purpose of a VPN?',
    opts: ['Speed up internet connection', 'Block malware downloads', 'Encrypt traffic and mask your IP address', 'Prevent phishing attacks'],
    ans: 2,
    exp: 'A VPN (Virtual Private Network) creates an encrypted tunnel for your traffic and routes it through a remote server, hiding your real IP address and protecting data in transit.'
  },
  {
    cat: 'Network', diff: 'Intermediate', defTime: 25,
    q: 'Which attack floods a target with traffic from many sources to deny service?',
    opts: ['SQL Injection', 'DDoS (Distributed Denial of Service)', 'Phishing', 'Man-in-the-Middle'],
    ans: 1,
    exp: 'A DDoS attack uses a botnet of compromised machines to overwhelm a server or network with traffic, exhausting resources and causing downtime for legitimate users.'
  },
  {
    cat: 'Network', diff: 'Intermediate', defTime: 25,
    q: 'Which protocol secures web traffic at the transport layer?',
    opts: ['FTP', 'HTTP', 'TLS (Transport Layer Security)', 'SMTP'],
    ans: 2,
    exp: 'TLS encrypts communication between a client and server. HTTPS is simply HTTP over TLS — it's what gives you the padlock icon in your browser.'
  },
  {
    cat: 'Network', diff: 'Advanced', defTime: 20,
    q: 'In a Man-in-the-Middle attack, what does the attacker secretly do?',
    opts: ['Only intercepts passwords', 'Reads, modifies, or injects data between two communicating parties', 'Only monitors outbound traffic', 'Sends malicious files via email'],
    ans: 1,
    exp: 'In a MitM attack the adversary positions themselves between sender and receiver, gaining the ability to silently read, alter, or inject data into the communication stream in real time.'
  },
  // ------- WEB -------
  {
    cat: 'Web', diff: 'Beginner', defTime: 20,
    q: 'What vulnerability lets attackers inject malicious scripts into pages viewed by other users?',
    opts: ['SQL Injection', 'Cross-Site Scripting (XSS)', 'CSRF', 'Path Traversal'],
    ans: 1,
    exp: 'XSS injects client-side scripts into pages that other users view. These scripts can steal cookies, session tokens, or perform actions on behalf of the victim in their browser.'
  },
  {
    cat: 'Web', diff: 'Beginner', defTime: 20,
    q: 'Which OWASP Top 10 vulnerability involves sending untrusted data to an interpreter as a command?',
    opts: ['Broken Access Control', 'Injection', 'Security Misconfiguration', 'Cryptographic Failures'],
    ans: 1,
    exp: 'Injection flaws (SQL, OS, LDAP, NoSQL) occur when untrusted input is sent to an interpreter. Attackers craft that input to run unintended commands or access unauthorized data.'
  },
  {
    cat: 'Web', diff: 'Intermediate', defTime: 25,
    q: 'What is a CSRF (Cross-Site Request Forgery) attack?',
    opts: ['Injecting scripts into web pages', 'Forging requests from an authenticated user\'s browser to a trusted site', 'Cracking server-side encryption', 'Enumerating hidden web directories'],
    ans: 1,
    exp: 'CSRF tricks a logged-in user\'s browser into submitting unauthorized requests to a trusted site, exploiting the site\'s trust in the authenticated session cookie.'
  },
  {
    cat: 'Web', diff: 'Intermediate', defTime: 25,
    q: 'Which HTTP security header prevents a page from being loaded inside an iframe (anti-clickjacking)?',
    opts: ['Content-Security-Policy', 'X-Frame-Options', 'Strict-Transport-Security', 'X-Content-Type-Options'],
    ans: 1,
    exp: 'X-Frame-Options: DENY or SAMEORIGIN blocks your page from being embedded in an iframe on another domain — the primary defence against clickjacking attacks.'
  },
  {
    cat: 'Web', diff: 'Advanced', defTime: 20,
    q: 'A SQL Injection payload reads: \' OR \'1\'=\'1. What does this exploit?',
    opts: ['A weak password policy', 'Unsanitized user input being embedded directly into a SQL query', 'An open network port', 'An outdated SSL certificate'],
    ans: 1,
    exp: 'This classic SQLi payload appends OR 1=1 (always true) to a query, bypassing WHERE clauses. It works because user input is concatenated directly into the SQL string without sanitization.'
  },
  // ------- CRYPTO -------
  {
    cat: 'Crypto', diff: 'Beginner', defTime: 20,
    q: 'What is the key difference between symmetric and asymmetric encryption?',
    opts: ['Symmetric is always slower', 'Symmetric uses one shared key; asymmetric uses a public-private key pair', 'Asymmetric is less secure', 'They are functionally identical'],
    ans: 1,
    exp: 'Symmetric encryption (e.g. AES) uses a single shared secret key — fast but key distribution is hard. Asymmetric (e.g. RSA) uses a key pair: public key to encrypt, private key to decrypt.'
  },
  {
    cat: 'Crypto', diff: 'Beginner', defTime: 20,
    q: 'Which hashing algorithm produces a 256-bit digest?',
    opts: ['MD5 (128-bit)', 'SHA-1 (160-bit)', 'SHA-256', 'bcrypt'],
    ans: 2,
    exp: 'SHA-256 (part of the SHA-2 family) outputs a 256-bit (32-byte) fixed-length hash. It\'s used in TLS certificates, code signing, and Bitcoin\'s proof-of-work.'
  },
  {
    cat: 'Crypto', diff: 'Intermediate', defTime: 25,
    q: 'What is a cryptographic "salt" and why is it added to passwords before hashing?',
    opts: ['A secret master key used in AES', 'Random data added to each password before hashing, defeating precomputation attacks', 'A type of digital signature algorithm', 'An initialization vector for CBC mode'],
    ans: 1,
    exp: 'A salt is unique random data added to each password before hashing. It ensures two identical passwords produce different hashes, making rainbow tables and precomputed lookups useless.'
  },
  {
    cat: 'Crypto', diff: 'Intermediate', defTime: 25,
    q: 'What is PKI (Public Key Infrastructure)?',
    opts: ['A framework that manages digital certificates and public-private key pairs', 'A private database of API keys', 'A protocol for routing encrypted packets', 'A method for storing passwords securely'],
    ans: 0,
    exp: 'PKI is the framework of policies, hardware, software, and procedures used to create, manage, distribute, use, store, and revoke digital certificates — the backbone of HTTPS trust.'
  },
  {
    cat: 'Crypto', diff: 'Advanced', defTime: 20,
    q: 'Which attack exploits the Birthday Paradox to find two different inputs with the same hash?',
    opts: ['Brute-force attack', 'Birthday (collision) attack', 'Dictionary attack', 'Rainbow table attack'],
    ans: 1,
    exp: 'A Birthday Attack exploits the mathematical Birthday Paradox: you need far fewer hashes (~2^(n/2)) than expected to find a collision. This is why SHA-1\'s 160-bit output was deemed insufficient.'
  },
  // ------- MALWARE -------
  {
    cat: 'Malware', diff: 'Beginner', defTime: 20,
    q: 'What type of malware encrypts victims\' files and demands payment to restore access?',
    opts: ['Spyware', 'Adware', 'Ransomware', 'Rootkit'],
    ans: 2,
    exp: 'Ransomware encrypts files or locks a system and demands a ransom (usually cryptocurrency) for the decryption key. Notable strains include WannaCry, LockBit, and Ryuk.'
  },
  {
    cat: 'Malware', diff: 'Beginner', defTime: 20,
    q: 'What is a Trojan horse in cybersecurity?',
    opts: ['A self-replicating network worm', 'Malware disguised as legitimate software to trick users into installing it', 'A brute-force credential stuffing tool', 'A technique to bypass firewalls'],
    ans: 1,
    exp: 'A Trojan appears harmless or useful (a free tool, game, or attachment) to trick users into running it. Once executed, it can create backdoors, steal data, or deliver additional payloads.'
  },
  {
    cat: 'Malware', diff: 'Intermediate', defTime: 25,
    q: 'What distinguishes a worm from a traditional virus?',
    opts: ['Worms require user action to spread', 'Worms self-replicate and propagate across networks without user interaction', 'Viruses are always more destructive', 'There is no meaningful difference'],
    ans: 1,
    exp: 'A virus needs a host file and user action (opening a file) to spread. A worm self-replicates autonomously across networks by exploiting vulnerabilities — like WannaCry via EternalBlue.'
  },
  {
    cat: 'Malware', diff: 'Intermediate', defTime: 25,
    q: 'What is the primary purpose of a rootkit?',
    opts: ['To speed up OS performance', 'To hide the presence of malware from the OS and security tools', 'To generate decoy system files', 'To record keystrokes for credential theft'],
    ans: 1,
    exp: 'A rootkit conceals malicious activity at the OS or firmware level, making malware invisible to antivirus tools, task managers, and admins — providing long-term stealthy persistence.'
  },
  {
    cat: 'Malware', diff: 'Advanced', defTime: 20,
    q: 'What characterizes "fileless" malware compared to traditional malware?',
    opts: ['It stores itself in an encrypted file on disk', 'It operates entirely in memory, abusing legitimate OS tools with no file written to disk', 'It deletes itself after a single execution', 'It spreads exclusively via USB drives'],
    ans: 1,
    exp: 'Fileless malware lives in RAM and abuses legitimate binaries like PowerShell, WMI, or Regsvr32 — never writing a file to disk, making traditional signature-based AV largely ineffective.'
  },
  // ------- SOCIAL -------
  {
    cat: 'Social', diff: 'Beginner', defTime: 20,
    q: 'What is a phishing attack?',
    opts: ['Brute-forcing login credentials at scale', 'Tricking users into revealing sensitive info via fraudulent messages or websites', 'Scanning networks for open ports', 'Injecting malicious code into web forms'],
    ans: 1,
    exp: 'Phishing uses deceptive emails, SMS, or fake websites impersonating trusted entities to steal credentials, financial data, or install malware. Spear phishing targets specific individuals.'
  },
  {
    cat: 'Social', diff: 'Beginner', defTime: 20,
    q: 'What is "pretexting" in social engineering?',
    opts: ['Creating a rogue Wi-Fi hotspot to intercept traffic', 'Fabricating a false scenario to manipulate a target into giving up information', 'Sending mass spam email campaigns', 'Exploiting unpatched software vulnerabilities'],
    ans: 1,
    exp: 'Pretexting involves inventing a believable story — impersonating IT support, a vendor, or a bank — to establish false trust and extract sensitive data from the target.'
  },
  {
    cat: 'Social', diff: 'Intermediate', defTime: 25,
    q: 'What is a "watering hole" attack?',
    opts: ['Flooding a target server with requests', 'Compromising websites frequently visited by the target group and infecting visitors', 'Eavesdropping on unencrypted Wi-Fi traffic', 'Poisoning DNS cache records'],
    ans: 1,
    exp: 'Attackers identify websites their targets frequent, compromise those sites, and deliver malware to visitors silently — like a predator staking out a watering hole to ambush prey.'
  },
  {
    cat: 'Social', diff: 'Intermediate', defTime: 25,
    q: 'Which technique involves sending fraudulent SMS messages to deceive victims?',
    opts: ['Vishing (voice phishing)', 'Smishing (SMS phishing)', 'Spear phishing (email)', 'Baiting (physical media)'],
    ans: 1,
    exp: 'Smishing uses text messages to lure victims into clicking malicious links or calling fake numbers. Common pretexts include package delivery alerts, bank fraud warnings, and prize notifications.'
  },
  {
    cat: 'Social', diff: 'Advanced', defTime: 20,
    q: 'Which psychological principle do social engineers most frequently exploit to bypass rational decision-making?',
    opts: ['Technical vulnerability exploitation only', 'Human factors: authority, urgency, scarcity, social proof, and trust', 'Weak encryption in messaging apps', 'Misconfigured cloud storage buckets'],
    ans: 1,
    exp: 'Social engineering bypasses technical controls by triggering emotional responses — fear, urgency (act now!), authority (I\'m from IT), or reciprocity — overriding the target\'s critical thinking.'
  },
  // ------- FORENSICS -------
  {
    cat: 'Forensics', diff: 'Beginner', defTime: 20,
    q: 'What is the "chain of custody" in digital forensics?',
    opts: ['A sequence of firewall rules applied to evidence networks', 'Documentation tracking who handled evidence, when, and why — ensuring integrity for legal proceedings', 'The path a malware infection travels through a network', 'A log of network packets captured during an incident'],
    ans: 1,
    exp: 'Chain of custody records every person who accessed or handled digital evidence, along with timestamps and reasons. Without it, evidence may be inadmissible in court.'
  },
  {
    cat: 'Forensics', diff: 'Beginner', defTime: 20,
    q: 'Which tool is the industry standard for network packet capture and analysis?',
    opts: ['Metasploit', 'Nmap', 'Wireshark', 'Burp Suite'],
    ans: 2,
    exp: 'Wireshark is the world\'s most widely used open-source packet analyzer. It captures live traffic and lets investigators inspect individual packets, protocols, and full TCP streams.'
  },
  {
    cat: 'Forensics', diff: 'Intermediate', defTime: 25,
    q: 'Why do forensic investigators prioritize capturing RAM (volatile memory) before powering down a compromised system?',
    opts: ['RAM is easier to encrypt', 'Volatile memory contains running processes, encryption keys, and network connections that are permanently lost when power is removed', 'RAM holds the OS event logs', 'Powering down destroys the hard drive'],
    ans: 1,
    exp: 'RAM holds ephemeral data — running processes, decryption keys, bash history, active network sockets — that vanishes at power-off. Live acquisition captures this critical evidence first.'
  },
  {
    cat: 'Forensics', diff: 'Intermediate', defTime: 25,
    q: 'What are Indicators of Compromise (IoCs)?',
    opts: ['Configuration settings for intrusion detection systems', 'Forensic artifacts (IPs, hashes, domains, registry keys) that signal a system has been breached', 'SSL certificates used on secure web servers', 'Rules written in the Snort IDS syntax'],
    ans: 1,
    exp: 'IoCs are pieces of evidence that a compromise has occurred — malicious IP addresses, file hashes, suspicious domains, registry modifications. They are shared via STIX/TAXII threat intel feeds.'
  },
  {
    cat: 'Forensics', diff: 'Advanced', defTime: 20,
    q: 'What is steganography and how does it differ from encryption?',
    opts: ['Steganography encrypts files; encryption hides them', 'Steganography hides the existence of a message inside ordinary files (images, audio); encryption hides the content but not the message\'s existence', 'They are the same technique with different names', 'Steganography is a network scanning method'],
    ans: 1,
    exp: 'Encryption makes content unreadable but reveals that secret communication is happening. Steganography conceals the very existence of the message by embedding it invisibly inside innocent-looking media.'
  }
];

// ============================================================
//  MODE CONFIGURATION
// ============================================================
const MODES = {
  quick:    { count: 10, timer: 15,  label: 'Quick Fire' },
  standard: { count: 20, timer: 30,  label: 'Standard'   },
  easy:     { count: 15, timer: 0,   label: 'Learning'   },
  hard:     { count: 15, timer: 20,  label: 'Expert',    diffFilter: 'Advanced' }
};

// ============================================================
//  STATE
// ============================================================
let state = {
  mode:         'quick',
  topic:        'all',
  questions:    [],
  idx:          0,
  score:        0,
  answers:      [],
  times:        [],
  startT:       0,
  timerInterval:null,
  timeLeft:     0,
  totalTaken:   0,
  bestScore:    0
};

// ============================================================
//  HOME — SELECTION HELPERS
// ============================================================
function selectMode(el, mode) {
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.mode = mode;
}

function selectTopic(el, topic) {
  document.querySelectorAll('.topic-btn').forEach(b => {
    b.classList.remove('active', 'all-active');
  });
  el.classList.add(topic === 'all' ? 'all-active' : 'active');
  state.topic = topic;
}

// ============================================================
//  BUILD QUESTION SET
// ============================================================
function buildQuestionSet() {
  let pool = [...QUESTIONS];

  /* Filter by topic */
  if (state.topic !== 'all') {
    pool = pool.filter(q => q.cat === state.topic);
  }

  /* Filter by difficulty for Expert mode */
  const cfg = MODES[state.mode];
  if (cfg.diffFilter) {
    pool = pool.filter(q => q.diff === cfg.diffFilter);
  }

  /* Shuffle */
  pool = pool.sort(() => Math.random() - 0.5);

  /* Slice to mode count */
  return pool.slice(0, Math.min(cfg.count, pool.length));
}

// ============================================================
//  SCREEN SWITCHING
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  target.classList.add('active');
  target.scrollTop = 0;
  window.scrollTo(0, 0);
}

// ============================================================
//  START QUIZ
// ============================================================
function startQuiz() {
  const qs = buildQuestionSet();

  if (!qs.length) {
    alert('No questions match that combination. Try "All Topics" or a different mode.');
    return;
  }

  state.questions  = qs;
  state.idx        = 0;
  state.score      = 0;
  state.answers    = [];
  state.times      = [];

  document.getElementById('liveScore').textContent = '0';
  showScreen('quizScreen');
  renderQuestion();
}

// ============================================================
//  RENDER QUESTION
// ============================================================
function renderQuestion() {
  const q     = state.questions[state.idx];
  const cfg   = MODES[state.mode];
  const total = state.questions.length;

  /* Topbar */
  document.getElementById('qNum').textContent      = `${state.idx + 1}/${total}`;
  document.getElementById('progFill').style.width  = `${(state.idx / total) * 100}%`;

  /* Meta */
  document.getElementById('qCat').textContent = q.cat;

  const diffEl = document.getElementById('qDiff');
  diffEl.textContent = q.diff;
  diffEl.className   = 'q-diff ' + diffBadgeClass(q.diff);

  /* Question text */
  document.getElementById('qText').textContent = q.q;

  /* Options */
  const keys    = ['A', 'B', 'C', 'D'];
  const optGrid = document.getElementById('optGrid');
  optGrid.innerHTML = q.opts.map((opt, i) => `
    <button class="opt-btn" id="opt${i}" onclick="pickAnswer(${i}, this)">
      <span class="opt-key">${keys[i]}</span>
      <span>${opt}</span>
    </button>
  `).join('');

  /* Reset explain / next */
  document.getElementById('explainBox').classList.remove('show');
  document.getElementById('nextBtn').classList.remove('show');

  /* Timer */
  const timerWrap = document.getElementById('timerWrap');
  if (cfg.timer > 0) {
    timerWrap.style.display = 'flex';
    startTimer(cfg.timer);
  } else {
    timerWrap.style.display = 'none';
  }

  /* Record question start time */
  state.startT = Date.now();
}

function diffBadgeClass(diff) {
  if (diff === 'Beginner')     return 'badge-easy';
  if (diff === 'Intermediate') return 'badge-mid';
  return 'badge-hard';
}

// ============================================================
//  TIMER
// ============================================================
function startTimer(seconds) {
  clearInterval(state.timerInterval);
  state.timeLeft = seconds;
  updateTimerDisplay();

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('timerNum');
  el.textContent = state.timeLeft;
  el.className   = 'timer-num'
    + (state.timeLeft <= 5  ? ' danger' : '')
    + (state.timeLeft <= 10 && state.timeLeft > 5 ? ' warn' : '');
}

function handleTimeout() {
  const q = state.questions[state.idx];
  state.answers.push({
    chosen: -1, correct: q.ans, skipped: true,
    ok: false,  q: q.q,
    yourText:    '—',
    correctText: q.opts[q.ans]
  });
  state.times.push(MODES[state.mode].timer);
  disableAllOptions();
  markCorrect(q.ans, -1);
  document.getElementById('nextBtn').classList.add('show');
}

// ============================================================
//  ANSWER PICKING
// ============================================================
function pickAnswer(selected, btn) {
  clearInterval(state.timerInterval);
  const elapsed = Math.round((Date.now() - state.startT) / 1000);
  state.times.push(elapsed);

  const q       = state.questions[state.idx];
  const isRight = (selected === q.ans);

  /* Score: time bonus in timed modes */
  if (isRight) {
    const cfg   = MODES[state.mode];
    const bonus = cfg.timer > 0 ? Math.max(10, state.timeLeft * 5) : 20;
    state.score += bonus;
    document.getElementById('liveScore').textContent = state.score;
  }

  state.answers.push({
    chosen:      selected,
    correct:     q.ans,
    skipped:     false,
    ok:          isRight,
    q:           q.q,
    yourText:    q.opts[selected],
    correctText: q.opts[q.ans]
  });

  disableAllOptions();
  markCorrect(q.ans, selected);

  /* Show explanation */
  document.getElementById('explainText').textContent = q.exp;
  document.getElementById('explainBox').classList.add('show');
  document.getElementById('nextBtn').classList.add('show');
}

function disableAllOptions() {
  document.querySelectorAll('.opt-btn').forEach(b => b.disabled = true);
}

function markCorrect(correctIdx, chosenIdx) {
  const correctBtn = document.getElementById('opt' + correctIdx);
  if (correctBtn) {
    correctBtn.classList.add(chosenIdx === correctIdx ? 'correct' : 'reveal');
  }
  if (chosenIdx >= 0 && chosenIdx !== correctIdx) {
    const wrongBtn = document.getElementById('opt' + chosenIdx);
    if (wrongBtn) wrongBtn.classList.add('wrong');
  }
}

// ============================================================
//  NEXT QUESTION
// ============================================================
function nextQuestion() {
  state.idx++;
  if (state.idx >= state.questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

// ============================================================
//  SHOW RESULT
// ============================================================
function showResult() {
  clearInterval(state.timerInterval);
  state.totalTaken++;

  const total   = state.questions.length;
  const correct = state.answers.filter(a => a.ok).length;
  const wrong   = state.answers.filter(a => !a.ok && !a.skipped).length;
  const skipped = state.answers.filter(a => a.skipped).length;
  const pct     = Math.round((correct / total) * 100);
  const avgTime = state.times.length
    ? Math.round(state.times.reduce((s, t) => s + t, 0) / state.times.length)
    : 0;

  /* Update personal bests */
  if (state.score > state.bestScore) state.bestScore = state.score;
  document.getElementById('hsBadge').textContent = state.bestScore;
  document.getElementById('hsTaken').textContent = state.totalTaken;

  /* Grade */
  const grade = gradeResult(pct);
  document.getElementById('rTrophy').textContent = grade.icon;
  document.getElementById('rTitle').textContent  = grade.title;
  document.getElementById('rSub').textContent    = grade.sub;

  /* Mode label */
  document.getElementById('resultModeLabel').textContent = MODES[state.mode].label;

  /* Stats */
  document.getElementById('ringPct').textContent = pct + '%';
  document.getElementById('ringPts').textContent = state.score + ' pts';
  document.getElementById('rs1').textContent = correct;
  document.getElementById('rs2').textContent = wrong;
  document.getElementById('rs3').textContent = skipped;
  document.getElementById('rs4').textContent = avgTime + 's';

  /* Animate ring */
  const circumference = 427.26;
  const offset        = circumference - (pct / 100) * circumference;
  const ring          = document.getElementById('ringProg');
  ring.style.stroke   = pct >= 70 ? '#22d3a5' : pct >= 50 ? '#f59e0b' : '#ef4444';
  setTimeout(() => { ring.style.strokeDashoffset = offset; }, 120);

  /* Breakdown */
  const bdList = document.getElementById('bdList');
  bdList.innerHTML = state.answers.map((a, i) => {
    const label    = a.ok ? '✓' : a.skipped ? '⏱' : '✗';
    const qShort   = a.q.length > 64 ? a.q.slice(0, 64) + '…' : a.q;
    const yourHTML = !a.ok && !a.skipped
      ? `<span class="bd-wrong">${truncate(a.yourText, 22)}</span>` : '';
    const okHTML   = !a.ok
      ? `<span class="bd-ok-ans">→ ${truncate(a.correctText, 22)}</span>` : '';
    return `
      <div class="bd-row ${a.ok ? 'bd-ok' : ''}">
        <span class="bd-icon">${label}</span>
        <span class="bd-q">Q${i + 1}: ${qShort}</span>
        ${yourHTML}${okHTML}
      </div>`;
  }).join('');

  showScreen('resultScreen');
}

function gradeResult(pct) {
  if (pct >= 90) return { icon: '🏆', title: 'Elite Analyst',   sub: 'Exceptional — you dominate these concepts.' };
  if (pct >= 70) return { icon: '⚔️',  title: 'Solid Defender',  sub: 'Strong performance — a few gaps left to close.' };
  if (pct >= 50) return { icon: '📡',  title: 'Field Operator',  sub: 'Decent base. Review the misses and retry.' };
  return              { icon: '📖',  title: 'Recruit',          sub: 'Keep studying — every expert started here.' };
}

function truncate(str, len) {
  return str && str.length > len ? str.slice(0, len) + '…' : (str || '—');
}

// ============================================================
//  RESULT ACTIONS
// ============================================================
function restartSame() { startQuiz(); }

function goHome() { showScreen('homeScreen'); }

// ============================================================
//  KEYBOARD SHORTCUTS (A B C D keys for options)
// ============================================================
document.addEventListener('keydown', e => {
  if (!document.getElementById('quizScreen').classList.contains('active')) return;

  const map = { a: 0, b: 1, c: 2, d: 3 };
  const idx = map[e.key.toLowerCase()];

  if (idx !== undefined) {
    const btn = document.getElementById('opt' + idx);
    if (btn && !btn.disabled) btn.click();
  }

  if (e.key === 'Enter' || e.key === 'ArrowRight') {
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn.classList.contains('show')) nextBtn.click();
  }
});
