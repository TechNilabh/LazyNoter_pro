(function() {
  if (document.getElementById('ln-extension-root')) return;

  const root = document.createElement('div');
  root.id = 'ln-extension-root';
  root.style.position = 'fixed';
  root.style.zIndex = '2147483647';
  root.style.bottom = '0';
  root.style.right = '0';
  root.style.width = '0';
  root.style.height = '0';
  root.style.overflow = 'visible';

  const shadow = root.attachShadow({ mode: 'open' });

  // 1. Inject Tailwind CDN stylesheet & Google Fonts link
  const linkTailwind = document.createElement('link');
  linkTailwind.rel = 'stylesheet';
  linkTailwind.href = 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css';
  shadow.appendChild(linkTailwind);

  const linkFonts = document.createElement('link');
  linkFonts.rel = 'stylesheet';
  linkFonts.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,700;0,800;1,800&family=JetBrains+Mono:wght@700&family=Syne:wght@700;800&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block';
  shadow.appendChild(linkFonts);

  // 2. Custom CSS Styles from all 4 screens
  const style = document.createElement('style');
  style.textContent = `
    /* Material Symbols setup inside Shadow DOM */
    .material-symbols-outlined {
      font-family: 'Material Symbols Outlined';
      font-weight: normal;
      font-style: normal;
      font-size: 24px;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      display: inline-block;
      white-space: nowrap;
      word-wrap: normal;
      direction: ltr;
      -webkit-font-smoothing: antialiased;
    }

    /* Mascot HUD Styles */
    .hud-anchor {
      position: fixed;
      right: 40px;
      bottom: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 99999;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    .radial-ring {
      position: absolute;
      border: 2px solid rgba(15, 23, 42, 0.1);
      border-radius: 9999px;
      transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
      opacity: 0;
      transform: scale(0.5) rotate(-45deg);
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .radial-ring.active {
      opacity: 1;
      transform: scale(1) rotate(0deg);
      pointer-events: auto;
    }

    .primary-ring {
      width: 220px;
      height: 220px;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(12px);
      z-index: 10;
    }

    .secondary-ring {
      width: 380px;
      height: 380px;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(4px);
      z-index: 5;
    }

    .radial-item {
      position: absolute;
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: 2px solid #0F172A;
      box-shadow: 4px 4px 0px 0px rgba(0,0,0,1);
      transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      color: #0f172a;
    }

    .radial-item:hover {
      transform: scale(1.1) translate(-2px, -2px);
      box-shadow: 6px 6px 0px 0px rgba(0,0,0,1);
    }

    .radial-item:active {
      transform: scale(0.95) translate(0, 0);
      box-shadow: 2px 2px 0px 0px rgba(0,0,0,1);
    }

    .mascot-center {
      position: relative;
      width: 100px;
      height: 100px;
      border-radius: 9999px;
      border: 3px solid #0F172A;
      background: white;
      cursor: pointer;
      z-index: 20;
      overflow: hidden;
      box-shadow: 4px 4px 0px 0px rgba(0,0,0,1);
      transition: all 0.3s ease;
    }

    .mascot-center:hover {
      transform: scale(1.05);
    }

    .status-dot {
      position: absolute;
      bottom: 4px;
      right: 4px;
      width: 16px;
      height: 16px;
      background-color: #10B981;
      border: 2px solid #0F172A;
      border-radius: 9999px;
      z-index: 25;
      animation: pulse-green 2s infinite;
    }

    @keyframes pulse-green {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(0.9); }
    }

    /* Positions for 3 items in primary ring */
    .pos-1 { top: 15%; left: 50%; transform: translateX(-50%); }
    .pos-2 { bottom: 25%; left: 15%; }
    .pos-3 { bottom: 25%; right: 15%; }

    /* Positions for secondary ring */
    .pos-s1 { top: 5%; left: 50%; transform: translateX(-50%); }
    .pos-s2 { top: 30%; right: 5%; }
    .pos-s3 { top: 30%; left: 5%; }

    .nappy-theme { background-color: #E9D5FF; }
    .wakey-theme { background-color: #FEF08A; }
    .drowsy-theme { background-color: #BFDBFE; }

    .awakened-snap {
      animation: snap-open 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    }

    @keyframes snap-open {
      0% { transform: scale(1); filter: brightness(1); }
      50% { transform: scale(1.2); filter: brightness(1.5); }
      100% { transform: scale(1); filter: brightness(1); }
    }

    .glow-active {
      box-shadow: 0 0 20px 5px rgba(132, 85, 239, 0.5);
    }

    .ink-texture {
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      opacity: 0.05;
      pointer-events: none;
    }

    /* Floating Widget Styles (Screen 2) */
    .hand-drawn-border {
      border: 3px solid #121c2a;
      border-radius: 255px 15px 225px 15px/15px 225px 15px 255px;
    }
    .hand-drawn-border-sm {
      border: 2px solid #121c2a;
      border-radius: 12px 4px 14px 5px/5px 14px 4px 12px;
    }
    .hand-drawn-input {
      border: 2px solid #121c2a;
      border-radius: 4px 12px 6px 14px/12px 4px 14px 6px;
    }
    .blob-shadow {
      box-shadow: 8px 8px 0px 0px rgba(18, 28, 42, 0.2);
    }
    .sketch-paper {
      background-color: #fffbeb;
      background-image: 
        linear-gradient(90deg, transparent 79px, #abced4 79px, #abced4 81px, transparent 81px),
        linear-gradient(#eee .1em, transparent .1em);
      background-size: 100% 1.2em;
    }
    .wobble-hover:hover {
      animation: wobble 0.3s ease-in-out infinite alternate;
    }
    @keyframes wobble {
      from { transform: rotate(-0.5deg); }
      to { transform: rotate(0.5deg); }
    }
    @keyframes slide-down {
      from { transform: translateY(-100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .widget-animate {
      animation: slide-down 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    }

    /* Workspace Locked Styles (Screen 10) */
    .organic-border {
      border: 3px solid #0F172A;
      border-radius: 255px 15px 225px 15px/15px 225px 15px 255px;
    }
    .paper-block-btn {
      position: relative;
      border: 3px solid #0F172A;
      background: #ffffff;
      box-shadow: 6px 6px 0px 0px rgba(15, 23, 42, 1);
      transition: all 0.1s ease;
      font-family: 'JetBrains Mono', monospace;
      border-radius: 4px 12px 4px 10px / 12px 4px 10px 4px;
      cursor: pointer;
    }
    .paper-block-btn:hover {
      transform: translate(-2px, -2px);
      box-shadow: 8px 8px 0px 0px #0F172A;
      background: #8b5cf6;
      color: #ffffff;
    }
    .paper-button-small {
      position: relative;
      border: 2px solid #0F172A;
      background: #ffffff;
      box-shadow: 3px 3px 0px 0px #0F172A;
      transition: all 0.1s ease;
      font-family: 'JetBrains Mono', monospace;
      border-radius: 4px 12px 4px 10px / 12px 4px 10px 4px;
      cursor: pointer;
    }
    .paper-button-small:hover {
      transform: translate(1px, 1px);
      box-shadow: 1px 1px 0px 0px #0F172A;
      background: #f2f3ff;
    }
    .sketchy-accent {
      background-image: repeating-linear-gradient(45deg, #6b38d4 0, #6b38d4 1px, transparent 0, transparent 50%);
      background-size: 8px 8px;
    }
    .retro-border {
      border: 2px solid #0F172A;
    }
    .hard-shadow {
      box-shadow: 4px 4px 0px 0px rgba(15, 23, 42, 1);
    }

    /* Modal Wrapper styling */
    .ln-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(4px);
      z-index: 2147483640;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      overflow-y: auto;
    }
  `;
  shadow.appendChild(style);

  // 3. Create host markup structure
  const container = document.createElement('div');
  container.id = 'ln-root-container';
  container.innerHTML = `
    <!-- A. MASCOT HUD OVERLAY (Screen 1) -->
    <div class="hud-anchor" id="hud-container">
      <!-- Secondary Ring -->
      <div class="radial-ring secondary-ring" id="secondary-ring">
        <div class="radial-item pos-s1 bg-white text-gray-900" id="btn-sync-check" title="Hardware/Sync Check">
          <span class="material-symbols-outlined">sync</span>
        </div>
        <div class="radial-item pos-s2 bg-white text-gray-900" id="btn-volume" title="Mute/Unmute Audio">
          <span class="material-symbols-outlined">volume_up</span>
        </div>
        <div class="radial-item pos-s3 bg-white text-gray-900" id="btn-dashboard" title="Open Master Workstation">
          <span class="material-symbols-outlined">monitor</span>
        </div>
      </div>

      <!-- Primary Ring -->
      <div class="radial-ring primary-ring" id="primary-ring">
        <div class="radial-item pos-1 bg-red-500 text-white" id="btn-lock-workspace" title="Lock Workstation">
          <span class="material-symbols-outlined">stop</span>
        </div>
        <div class="radial-item pos-2 bg-purple-500 text-white" id="btn-open-history" title="Open Mastery History Hub">
          <span class="material-symbols-outlined">pause</span>
        </div>
        <div class="radial-item pos-3 bg-yellow-500 text-white" id="settings-trigger" title="Settings Menu">
          <span class="material-symbols-outlined">settings</span>
        </div>
      </div>

      <!-- Center Mascot (The trigger) -->
      <div class="mascot-center nappy-theme" id="ln-avatar-trigger">
        <div class="ink-texture absolute inset-0"></div>
        <div class="w-full h-full flex items-center justify-center p-2" id="mascot-sprite-container">
          <!-- Sprite: Sleeping Mascot -->
          <div class="w-full h-full block" id="sprite-nappy">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <g id="nappy-napping">
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur="3s" repeatCount="indefinite" />
                <rect x="15" y="25" width="70" height="60" rx="8" fill="#8b5cf6" stroke="#111111" stroke-width="3" />
                <rect x="20" y="10" width="20" height="20" rx="4" fill="#8b5cf6" stroke="#111111" stroke-width="3" />
                <rect x="60" y="10" width="20" height="20" rx="4" fill="#8b5cf6" stroke="#111111" stroke-width="3" />
                <rect x="25" y="45" width="50" height="25" rx="4" fill="#111111" />
                <g stroke="white" stroke-width="3" stroke-linecap="round">
                  <line x1="35" y1="58" x2="45" y2="58" />
                  <line x1="55" y1="58" x2="65" y2="58" />
                </g>
                <g fill="#8b5cf6" font-family="sans-serif" font-weight="bold">
                  <text x="75" y="25" font-size="12" opacity="0">
                    Z
                    <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="0s" />
                    <animate attributeName="y" values="25;10" dur="4s" repeatCount="indefinite" begin="0s" />
                  </text>
                  <text x="85" y="35" font-size="8" opacity="0">
                    z
                    <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="1s" />
                    <animate attributeName="y" values="35;20" dur="4s" repeatCount="indefinite" begin="1s" />
                  </text>
                </g>
              </g>
            </svg>
          </div>
          <!-- Sprite: Active Mascot -->
          <div class="w-full h-full hidden" id="sprite-wakey">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <g id="wakey-active">
                <rect x="15" y="25" width="70" height="60" rx="8" fill="#facc15" stroke="#111111" stroke-width="3" />
                <rect x="20" y="10" width="20" height="20" rx="4" fill="#facc15" stroke="#111111" stroke-width="3" />
                <rect x="60" y="10" width="20" height="20" rx="4" fill="#facc15" stroke="#111111" stroke-width="3" />
                <rect x="25" y="45" width="50" height="25" rx="4" fill="#111111" />
                <circle cx="38" cy="58" r="4" fill="white">
                  <animate attributeName="r" values="4;5;4" dur="0.8s" repeatCount="indefinite" />
                </circle>
                <circle cx="62" cy="58" r="4" fill="white">
                  <animate attributeName="r" values="4;5;4" dur="0.8s" repeatCount="indefinite" />
                </circle>
                <circle cx="38" cy="58" r="1.5" fill="#111111" />
                <circle cx="62" cy="58" r="1.5" fill="#111111" />
              </g>
            </svg>
          </div>
          <!-- Sprite: Tired Mascot -->
          <div class="w-full h-full hidden" id="sprite-drowsy">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <g id="drowsy-sleepy">
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 3; 0 0" dur="5s" repeatCount="indefinite" />
                <rect x="15" y="25" width="70" height="60" rx="8" fill="#3b82f6" stroke="#111111" stroke-width="3" />
                <rect x="20" y="10" width="20" height="20" rx="4" fill="#3b82f6" stroke="#111111" stroke-width="3" />
                <rect x="60" y="10" width="20" height="20" rx="4" fill="#3b82f6" stroke="#111111" stroke-width="3" />
                <rect x="25" y="45" width="50" height="25" rx="4" fill="#111111" />
                <g fill="white">
                  <rect x="33" y="53" width="10" height="8" rx="1" />
                  <rect x="57" y="53" width="10" height="8" rx="1" />
                  <rect x="33" y="53" width="10" height="4" fill="#111111">
                    <animate attributeName="height" values="2;6;2" dur="4s" repeatCount="indefinite" />
                  </rect>
                  <rect x="57" y="53" width="10" height="4" fill="#111111">
                    <animate attributeName="height" values="2;6;2" dur="4s" repeatCount="indefinite" />
                  </rect>
                </g>
                <circle cx="70" cy="70" r="5" fill="white" opacity="0.4" stroke="#111111" stroke-width="1">
                  <animate attributeName="r" values="0;8;0" dur="6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;0.5;0" dur="6s" repeatCount="indefinite" />
                </circle>
              </g>
            </svg>
          </div>
        </div>
        <div class="status-dot"></div>
      </div>
    </div>

    <!-- B. FLOATING HARDWARE/SYNC CHECK WIDGET (Screen 2) -->
    <div class="widget-animate max-w-[380px] w-full" id="ln-notification-overlay" style="display: none; position: fixed; top: 20px; right: 20px; z-index: 2147483645;">
      <main class="sketch-paper hand-drawn-border p-4 pt-6 space-y-3 blob-shadow relative overflow-hidden text-gray-900">
        <!-- Close trigger -->
        <button id="ln-widget-close" class="absolute top-2 right-2 text-gray-800 hover:text-red-500 font-bold focus:outline-none" style="background:none; border:none; cursor:pointer;">✕</button>
        <!-- Header -->
        <div class="text-center space-y-1 pb-2">
          <h1 class="text-3xl font-extrabold italic text-purple-800" style="font-family: 'Syne', sans-serif;">LazyNoter</h1>
          <p class="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Hardware & Sync Check</p>
        </div>
        <!-- Verification Cluster -->
        <div class="grid grid-cols-2 gap-3">
          <!-- Mic (Ready) -->
          <div class="hand-drawn-border-sm bg-white p-3 flex flex-col items-center gap-1 hover:rotate-1 transition-transform cursor-default">
            <div class="w-8 h-8 rounded-full border-2 border-gray-900 flex items-center justify-center bg-green-100 text-green-600">
              <span class="material-symbols-outlined text-[18px]">mic</span>
            </div>
            <span class="text-[10px] font-bold">MIC</span>
            <span class="text-[10px] text-green-600 font-bold">READY</span>
          </div>
          <!-- Camera (Missing) -->
          <div class="hand-drawn-border-sm bg-white p-3 flex flex-col items-center gap-1 hover:-rotate-1 transition-transform cursor-default">
            <div class="w-8 h-8 rounded-full border-2 border-gray-900 flex items-center justify-center bg-red-100 text-red-600">
              <span class="material-symbols-outlined text-[18px]">videocam</span>
            </div>
            <span class="text-[10px] font-bold">CAM</span>
            <span class="text-[10px] text-red-600 font-bold underline decoration-wavy">MISSING</span>
          </div>
        </div>
        <!-- Interactive Sync Matrix -->
        <div class="space-y-3 py-1">
          <div class="space-y-1">
            <label class="text-[10px] font-bold flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px]">video_chat</span>
              GOOGLE MEET SYNC
            </label>
            <input id="ln-meet-input" class="w-full bg-white hand-drawn-input px-3 py-2 text-xs font-mono focus:outline-none placeholder-gray-400" placeholder="Paste Google Meet Link..." type="text">
          </div>
          <div class="hand-drawn-border-sm bg-white p-3 flex items-center justify-between">
            <div class="flex items-center gap-1">
              <span class="material-symbols-outlined text-[16px]">description</span>
              <span class="text-xs">Notion: <span class="font-bold">Connected</span></span>
            </div>
            <div class="w-5 h-5 border-2 border-gray-900 flex items-center justify-center bg-purple-600 text-white">
              <span class="material-symbols-outlined text-xs font-bold">check</span>
            </div>
          </div>
        </div>
        <!-- Warning Area -->
        <div class="bg-yellow-50 border-2 border-dashed border-gray-900 p-3 rounded-lg flex items-start gap-1">
          <span class="material-symbols-outlined text-purple-800 shrink-0 text-[16px]">info</span>
          <p class="text-[10px] leading-tight text-gray-700">Camera access required. Please enable it in your browser bar above.</p>
        </div>
        <!-- Primary Action -->
        <div class="pt-2">
          <button class="w-full py-2 hand-drawn-border bg-gray-200 text-gray-500 font-bold opacity-60 cursor-not-allowed flex items-center justify-center gap-2 transition-all" disabled id="ln-widget-start">
            [ START SESSION ]
            <span class="material-symbols-outlined text-[18px]">lock</span>
          </button>
          <p class="text-center text-[10px] text-gray-400 italic mt-1" id="ln-widget-status">Waiting for hardware unlock...</p>
        </div>
      </main>
    </div>

    <!-- C. MASTERY HISTORY HUB / WORKSTATION VIEW (Screen 9) -->
    <div id="ln-mastery-hub-modal" class="ln-modal-backdrop" style="display: none;">
      <div class="relative bg-white w-full max-w-[1200px] retro-border hard-shadow flex flex-col overflow-hidden" style="border-radius: 12px; height: 85vh;">
        <!-- Header -->
        <nav class="flex justify-between items-center px-6 py-4 bg-gray-50 border-b-2 border-gray-900">
          <div class="flex items-center gap-2">
            <div class="flex items-center justify-center w-8 h-8 bg-purple-600 retro-border hard-shadow">
              <span class="material-symbols-outlined text-white text-[18px]">cloud_queue</span>
            </div>
            <span class="text-xl font-black text-purple-600 tracking-tighter" style="font-family: 'Syne', sans-serif;">LazyNoter Workstation</span>
          </div>
          <button id="ln-close-mastery" class="paper-button-small px-4 py-1 text-xs font-bold">
            [ CLOSE WORKSPACE ]
          </button>
        </nav>

        <!-- Main Body -->
        <div class="flex-grow grid grid-cols-1 md:grid-cols-[25%_55%_20%] overflow-hidden bg-gray-50 text-gray-900">
          <!-- Col 1: Session History -->
          <aside class="border-r-2 border-gray-900 p-4 overflow-y-auto bg-gray-100 flex flex-col gap-4">
            <div class="flex justify-between items-end pb-2 border-b border-gray-300">
              <h2 class="font-bold italic text-sm">Session History</h2>
              <span class="material-symbols-outlined text-purple-600 text-[18px]">history</span>
            </div>
            <div class="space-y-3">
              <div class="hand-drawn-border bg-white p-3 blob-shadow cursor-pointer border-purple-600">
                <h3 class="font-bold text-xs">Mastering The Quantum Realm</h3>
                <p class="text-[10px] text-gray-500 italic">Captured 2 hours ago</p>
              </div>
              <div class="hand-drawn-border bg-white p-3 blob-shadow cursor-pointer opacity-70">
                <h3 class="font-bold text-xs">SaaS Growth Frameworks</h3>
                <p class="text-[10px] text-gray-500 italic">Yesterday, 4:15 PM</p>
              </div>
            </div>
            
            <!-- Inlined SVGs Showcase section (User rule integration) -->
            <div class="mt-auto pt-4 border-t border-gray-300">
              <h4 class="font-bold text-[10px] text-gray-500 uppercase tracking-widest mb-2">SVG Asset Gallery</h4>
              <div class="grid grid-cols-3 gap-2">
                <div class="border border-gray-900 p-1 bg-purple-50 rounded" title="Mascot Sleep (400x400)">
                  <!-- Inlined SVG bcbecf819e7548d7a2fc4fa1af9aaca0 -->
                  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
                    <circle cx="200" cy="200" fill="#e9ddff" r="180" />
                    <g transform="translate(0, 0)">
                      <rect fill="#8b5cf6" height="180" rx="20" stroke="#111111" stroke-width="8" width="200" x="100" y="120"></rect>
                      <rect fill="#8b5cf6" height="60" rx="10" stroke="#111111" stroke-width="8" width="50" x="110" y="80"></rect>
                      <rect fill="#8b5cf6" height="60" rx="10" stroke="#111111" stroke-width="8" width="50" x="240" y="80"></rect>
                      <rect fill="#111111" height="70" rx="10" width="160" x="120" y="170"></rect>
                      <line stroke="white" stroke-linecap="round" stroke-width="8" x1="145" x2="185" y1="205" y2="205"></line>
                      <line stroke="white" stroke-linecap="round" stroke-width="8" x1="215" x2="255" y1="205" y2="205"></line>
                    </g>
                  </svg>
                </div>
                <div class="border border-gray-900 p-1 bg-yellow-50 rounded" title="Mascot Active (400x400)">
                  <!-- Inlined SVG b74658acb7ae429c8ed377a52ae5df7c -->
                  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
                    <circle cx="200" cy="200" fill="#fef9c3" r="180" />
                    <rect fill="#facc15" height="180" rx="20" stroke="#111111" stroke-width="8" width="200" x="100" y="120"></rect>
                    <rect fill="#facc15" height="60" rx="10" stroke="#111111" stroke-width="8" width="50" x="110" y="80"></rect>
                    <rect fill="#facc15" height="60" rx="10" stroke="#111111" stroke-width="8" width="50" x="240" y="80"></rect>
                    <rect fill="#111111" height="70" rx="10" width="160" x="120" y="170"></rect>
                    <circle cx="165" cy="205" fill="white" r="22"></circle>
                    <circle cx="235" cy="205" fill="white" r="22"></circle>
                    <circle cx="165" cy="205" fill="#111111" r="8" />
                    <circle cx="235" cy="205" fill="#111111" r="8" />
                  </svg>
                </div>
                <div class="border border-gray-900 p-1 bg-blue-50 rounded" title="Mascot Drowsy (400x400)">
                  <!-- Inlined SVG 772e3cd39beb4983a273597a5703169d -->
                  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
                    <circle cx="200" cy="200" fill="#dbeafe" r="180" />
                    <rect fill="#60a5fa" height="180" rx="20" stroke="#111111" stroke-width="8" width="200" x="100" y="120"></rect>
                    <rect fill="#60a5fa" height="60" rx="10" stroke="#111111" stroke-width="8" width="50" x="110" y="80"></rect>
                    <rect fill="#60a5fa" height="60" rx="10" stroke="#111111" stroke-width="8" width="50" x="240" y="80"></rect>
                    <rect fill="#111111" height="70" rx="10" width="160" x="120" y="170"></rect>
                    <path d="M140 210 Q165 190 190 210" fill="none" stroke="white" stroke-linecap="round" stroke-width="10"></path>
                    <path d="M210 210 Q235 190 260 210" fill="none" stroke="white" stroke-linecap="round" stroke-width="10"></path>
                  </svg>
                </div>
              </div>
            </div>
          </aside>

          <!-- Col 2: Notes Editor -->
          <section class="p-6 overflow-y-auto flex flex-col gap-6 bg-white">
            <div class="hand-drawn-border bg-white p-6 blob-shadow relative overflow-hidden">
              <header class="border-b-2 border-gray-900 border-dashed pb-4 mb-4">
                <h1 class="text-3xl italic text-purple-700 font-extrabold" style="font-family: 'Syne', sans-serif;">Mastering The Quantum Realm</h1>
                <div class="flex gap-4 mt-2">
                  <span class="flex items-center gap-1 text-[10px] font-bold text-gray-500">
                    <span class="material-symbols-outlined text-[16px]">schedule</span> 42 min session
                  </span>
                  <span class="flex items-center gap-1 text-[10px] font-bold text-gray-500">
                    <span class="material-symbols-outlined text-[16px]">description</span> 1.2k words
                  </span>
                </div>
              </header>
              <article class="text-sm space-y-4 font-medium text-gray-800">
                <p>Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles.</p>
                <h4 class="font-bold text-lg italic mt-4 text-purple-900" style="font-family: 'Syne', sans-serif;">The Wave-Particle Duality</h4>
                <p>One of the most complex concepts captured in this session was the idea that every particle or quantum entity may be described as either a particle or a wave.</p>
                <ul class="list-disc pl-5 space-y-1">
                  <li><strong>Superposition:</strong> A fundamental principle where entities exist in multiple states simultaneously.</li>
                  <li><strong>Entanglement:</strong> A phenomenon where particles share instantaneous spatial states.</li>
                </ul>
              </article>
            </div>
            
            <div class="grid grid-cols-3 gap-4">
              <button class="hand-drawn-border bg-purple-100 p-4 blob-shadow text-center font-bold text-xs hover:-translate-y-1 transition-transform">
                🗺️ Create AI Roadmap
              </button>
              <button class="hand-drawn-border bg-yellow-100 p-4 blob-shadow text-center font-bold text-xs hover:-translate-y-1 transition-transform">
                ❓ Important Questions
              </button>
              <button class="hand-drawn-border bg-blue-100 p-4 blob-shadow text-center font-bold text-xs hover:-translate-y-1 transition-transform">
                ⚡ Deep Insights Deck
              </button>
            </div>
          </section>

          <!-- Col 3: Tutor Companion -->
          <aside class="border-l-2 border-gray-900 p-4 bg-purple-50 flex flex-col gap-4">
            <h3 class="font-bold italic text-sm pb-2 border-b border-gray-300">AI Tutor Buddy</h3>
            <div class="flex-grow flex flex-col justify-between overflow-y-auto">
              <div class="hand-drawn-border bg-white p-3 blob-shadow relative mt-6">
                <!-- Companion Mascot Box -->
                <div class="absolute -top-7 -left-3 w-10 h-10 border-2 border-gray-900 bg-purple-600 flex items-center justify-center" style="border-radius: 4px;">
                  <div class="w-8 h-8 flex items-center justify-center">
                    <!-- Inlined SVG 1a719fbf2fff44f28cd0924eefa2822f (Nappy) -->
                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                      <g id="nappy-napping">
                        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur="3s" repeatCount="indefinite"></animateTransform>
                        <rect x="15" y="25" width="70" height="60" rx="8" fill="#ffffff" stroke="#111111" stroke-width="3"></rect>
                        <rect x="25" y="45" width="50" height="25" rx="4" fill="#111111"></rect>
                        <g stroke="white" stroke-width="3" stroke-linecap="round">
                          <line x1="35" y1="58" x2="45" y2="58"></line>
                          <line x1="55" y1="58" x2="65" y2="58"></line>
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
                <p class="text-[11px] leading-relaxed font-semibold mt-2">Hey! Staggering progress on the Quantum Realm notes. Ready to dive deeper into the entanglement section?</p>
              </div>
            </div>
            
            <div class="relative mt-2">
              <textarea class="w-full hand-drawn-border bg-white p-2 text-xs placeholder-gray-400 focus:outline-none" placeholder="Ask a question..." rows="2"></textarea>
              <button class="absolute bottom-2 right-2 text-purple-600 font-bold text-xs hover:scale-105">Send</button>
            </div>
          </aside>
        </div>
      </div>
    </div>

    <!-- D. WORKSPACE LOCKED OVERLAY (Screen 10) -->
    <div id="ln-workspace-locked-modal" class="ln-modal-backdrop" style="display: none;">
      <div class="w-full max-w-2xl bg-white organic-border text-center shadow-lg relative overflow-hidden py-10 px-6 text-gray-900">
        <!-- Close trigger -->
        <button id="ln-close-lock-widget" class="absolute top-4 right-4 text-gray-800 hover:text-red-500 font-bold focus:outline-none" style="background:none; border:none; cursor:pointer; font-size: 20px;">✕</button>
        <!-- Centerpiece Mascot -->
        <div class="flex flex-col items-center mb-6">
          <div class="w-48 h-48 flex justify-center items-center">
            <!-- Inlined SVG f1c75d6e152f4905bfb1e4c6ac026c6a.svg -->
            <svg height="100%" viewBox="0 0 500 500" width="100%" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <defs>
                <radialGradient cx="50%" cy="50%" id="sleepGlow" r="50%">
                  <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.1"></stop>
                  <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"></stop>
                </radialGradient>
              </defs>
              <circle cx="250" cy="250" fill="url(#sleepGlow)" r="200">
                <animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0.3;0.6;0.3"></animate>
              </circle>
              <ellipse cx="250" cy="400" fill="black" opacity="0.05" rx="100" ry="15">
                <animate attributeName="rx" dur="4s" repeatCount="indefinite" values="100;110;100"></animate>
              </ellipse>
              <g id="nappy-sleeping">
                <animateTransform attributeName="transform" dur="4s" repeatCount="indefinite" type="translate" values="0 0; 0 -10; 0 0"></animateTransform>
                <g transform="translate(205, 280)">
                  <path d="M10 -25 Q5 -45 25 -45 Q45 -45 40 -25" fill="#8b5cf6" stroke="#111111" stroke-width="4"></path>
                  <path d="M70 -25 Q65 -45 85 -45 Q105 -45 100 -25" fill="#8b5cf6" stroke="#111111" stroke-width="4"></path>
                  <path d="M5 0 Q0 0 0 10 L0 100 Q0 115 15 115 L95 115 Q110 115 110 100 L110 10 Q110 0 105 0 Z" fill="#8b5cf6" stroke="#111111" stroke-width="4"></path>
                  <path d="M20 25 Q15 25 15 32 L15 65 Q15 72 20 72 L90 72 Q95 72 95 65 L95 32 Q95 25 90 25 Z" fill="#111111"></path>
                  <g stroke="white" stroke-linecap="round" stroke-width="4">
                    <line x1="30" x2="45" y1="48" y2="48"></line>
                    <line x1="65" x2="80" y1="48" y2="48"></line>
                  </g>
                </g>
                <g transform="translate(330, 330)">
                  <path d="M10 0 Q10 -25 30 -25 Q50 -25 50 0 L50 15 L10 15" fill="none" stroke="#111111" stroke-width="5"></path>
                  <rect fill="#facc15" height="50" rx="4" stroke="#111111" stroke-width="4" width="60" x="0" y="15"></rect>
                  <circle cx="30" cy="40" fill="#111111" r="5"></circle>
                  <path d="M30 40 L30 55" stroke="#111111" stroke-linecap="round" stroke-width="4"></path>
                </g>
              </g>
              <g fill="#8b5cf6" font-family="sans-serif" font-weight="bold">
                <text font-size="30" opacity="0" x="350" y="220">
                  Z
                  <animate attributeName="opacity" begin="0s" dur="4s" repeatCount="indefinite" values="0;1;0"></animate>
                  <animate attributeName="y" begin="0s" dur="4s" repeatCount="indefinite" values="220;140"></animate>
                  <animate attributeName="x" begin="0s" dur="4s" repeatCount="indefinite" values="350;380"></animate>
                </text>
                <text font-size="20" opacity="0" x="380" y="200">
                  z
                  <animate attributeName="opacity" begin="1s" dur="4s" repeatCount="indefinite" values="0;1;0"></animate>
                  <animate attributeName="y" begin="1s" dur="4s" repeatCount="indefinite" values="200;120"></animate>
                  <animate attributeName="x" begin="1s" dur="4s" repeatCount="indefinite" values="380;410"></animate>
                </text>
              </g>
            </svg>
          </div>
        </div>
        <!-- Locked Meta Info -->
        <h1 class="text-3xl font-black text-purple-700 tracking-tight leading-none mb-3" style="font-family: 'Syne', sans-serif;">WORKSPACE LOCKED</h1>
        <p class="text-sm text-gray-500 max-w-sm mx-auto mb-6">Nappy is fine-tuning your engine. Authenticate to unlock and join the active session.</p>
        <button id="ln-widget-unlock" class="paper-block-btn px-8 py-3 text-sm font-bold">
          [ AUTHENTICATE & JOIN ]
        </button>
      </div>
    </div>
  `;
  shadow.appendChild(container);

  // 4. Interaction logic setup
  const trigger = shadow.getElementById('ln-avatar-trigger');
  const primaryRing = shadow.getElementById('primary-ring');
  const secondaryRing = shadow.getElementById('secondary-ring');
  const mascotNode = shadow.getElementById('ln-avatar-trigger');

  // Sprites
  const spriteNappy = shadow.getElementById('sprite-nappy');
  const spriteWakey = shadow.getElementById('sprite-wakey');
  const spriteDrowsy = shadow.getElementById('sprite-drowsy');

  // Modals / Widgets
  const notificationWidget = shadow.getElementById('ln-notification-overlay');
  const masteryModal = shadow.getElementById('ln-mastery-hub-modal');
  const lockModal = shadow.getElementById('ln-workspace-locked-modal');

  let primaryOpen = false;
  let secondaryOpen = false;
  let currentState = 'nappy';

  function setState(state) {
    currentState = state;
    mascotNode.className = `mascot-center ${state}-theme`;
    
    // Hide all sprites first
    spriteNappy.classList.add('hidden');
    spriteWakey.classList.add('hidden');
    spriteDrowsy.classList.add('hidden');

    // Show correct sprite
    if (state === 'nappy') spriteNappy.classList.remove('hidden');
    if (state === 'wakey') spriteWakey.classList.remove('hidden');
    if (state === 'drowsy') spriteDrowsy.classList.remove('hidden');

    // Snap Animation
    mascotNode.classList.remove('awakened-snap');
    void mascotNode.offsetWidth; // force reflow
    mascotNode.classList.add('awakened-snap');

    // Color Glow
    const colorMap = {
      'wakey': '#FEF08A',
      'nappy': '#E9D5FF',
      'drowsy': '#BFDBFE'
    };
    mascotNode.style.boxShadow = `0 0 30px ${colorMap[state]}, 4px 4px 0px 0px rgba(0,0,0,1)`;
  }

  function togglePrimary() {
    primaryOpen = !primaryOpen;
    if (primaryOpen) {
      primaryRing.classList.add('active');
      mascotNode.classList.add('glow-active');
      if (currentState === 'nappy') setState('wakey');
    } else {
      primaryRing.classList.remove('active');
      secondaryRing.classList.remove('active');
      mascotNode.classList.remove('glow-active');
      secondaryOpen = false;
    }
  }

  function toggleSecondary() {
    secondaryOpen = !secondaryOpen;
    if (secondaryOpen) {
      secondaryRing.classList.add('active');
    } else {
      secondaryRing.classList.remove('active');
    }
  }

  // Click Trigger Event
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePrimary();
  });

  // Secondary Ring Trigger Toggle
  shadow.getElementById('settings-trigger').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSecondary();
  });

  // Radial item actions
  shadow.getElementById('btn-sync-check').addEventListener('click', (e) => {
    e.stopPropagation();
    notificationWidget.style.display = notificationWidget.style.display === 'none' ? 'block' : 'none';
  });

  shadow.getElementById('btn-volume').addEventListener('click', (e) => {
    e.stopPropagation();
    // Toggle theme just for a visual demo cycle
    if (currentState === 'wakey') setState('drowsy');
    else if (currentState === 'drowsy') setState('nappy');
    else setState('wakey');
  });

  shadow.getElementById('btn-dashboard').addEventListener('click', (e) => {
    e.stopPropagation();
    masteryModal.style.display = 'flex';
    togglePrimary(); // Collapse HUD
  });

  shadow.getElementById('btn-open-history').addEventListener('click', (e) => {
    e.stopPropagation();
    masteryModal.style.display = 'flex';
    togglePrimary(); // Collapse HUD
  });

  shadow.getElementById('btn-lock-workspace').addEventListener('click', (e) => {
    e.stopPropagation();
    lockModal.style.display = 'flex';
    togglePrimary(); // Collapse HUD
  });

  // Modal Closures
  shadow.getElementById('ln-close-mastery').addEventListener('click', () => {
    masteryModal.style.display = 'none';
  });

  shadow.getElementById('ln-close-lock-widget').addEventListener('click', () => {
    lockModal.style.display = 'none';
  });

  shadow.getElementById('ln-widget-unlock').addEventListener('click', () => {
    lockModal.style.display = 'none';
  });

  shadow.getElementById('ln-widget-close').addEventListener('click', () => {
    notificationWidget.style.display = 'none';
  });

  // Interactive hardware check mock input logic
  const meetInput = shadow.getElementById('ln-meet-input');
  const widgetStart = shadow.getElementById('ln-widget-start');
  const widgetStatus = shadow.getElementById('ln-widget-status');

  meetInput.addEventListener('input', (e) => {
    if (e.target.value.toLowerCase().includes('meet.google.com')) {
      // Unlock UI
      widgetStart.disabled = false;
      widgetStart.classList.remove('bg-gray-200', 'text-gray-500', 'opacity-60', 'cursor-not-allowed');
      widgetStart.classList.add('bg-purple-700', 'text-white', 'hover:scale-102', 'active:scale-95');
      // Hide lock icon, wait check
      widgetStart.querySelector('.material-symbols-outlined').style.display = 'none';
      widgetStatus.textContent = "All systems go! ✨";
      widgetStatus.classList.remove('text-gray-400');
      widgetStatus.classList.add('text-purple-700', 'font-bold');
    } else {
      // Lock UI
      widgetStart.disabled = true;
      widgetStart.classList.add('bg-gray-200', 'text-gray-500', 'opacity-60', 'cursor-not-allowed');
      widgetStart.classList.remove('bg-purple-700', 'text-white', 'hover:scale-102', 'active:scale-95');
      widgetStart.querySelector('.material-symbols-outlined').style.display = 'inline-block';
      widgetStatus.textContent = "Waiting for hardware unlock...";
      widgetStatus.classList.add('text-gray-400');
      widgetStatus.classList.remove('text-purple-700', 'font-bold');
    }
  });

  // Append host root directly to main document
  document.body.appendChild(root);
  
  // Set initial state to nappy (Sleeping)
  setState('nappy');
})();
