console.log(`%c
      _                       _       _     
 ___ | | __ _ _   _  ___ _ __| | __ _| |__  ___ 
/ __|| |/ _\` | | | |/ _ \\ '__| |/ _\` | '_ \\/ __|
\\__ \\| | (_| | |_| |  __/ |  | | (_| | |_) \\__ \\
|___/|_|\\__,_|\\__, |\\___|_|  |_|\\__,_|_.__/|___/
              |___/                             

%c> Hey kiddo! Poking around the code?
> You seem like the perfect fit. Join us! @
> https://clubs.hackclub.com/auth/member?join=9SKZX4
`, "color: #ec3750; font-weight: bold; font-family: monospace;", "color: #33d6a6; font-family: monospace; font-size: 12px;");

const COLOR_THEMES = {
  red: {
    border: 'hover:border-[#ec3750]/50',
    badge: 'bg-[#ec3750]/15 border-[#ec3750]/30 text-[#ec3750]',
    title: 'group-hover:text-[#ec3750]',
  },
  yellow: {
    border: 'hover:border-yellow-400/50',
    badge: 'bg-yellow-400/15 border-yellow-400/30 text-yellow-400',
    title: 'group-hover:text-yellow-400',
  },
  mint: {
    border: 'hover:border-[#33d6a6]/50',
    badge: 'bg-[#33d6a6]/15 border-[#33d6a6]/30 text-[#33d6a6]',
    title: 'group-hover:text-[#33d6a6]',
  },
  orange: {
    border: 'hover:border-[#ff8c37]/50',
    badge: 'bg-[#ff8c37]/15 border-[#ff8c37]/30 text-[#ff8c37]',
    title: 'group-hover:text-[#ff8c37]',
  },
};

async function loadMembers() {
  const grid = document.getElementById('members-grid');
  if (!grid) return;

  let members = [];
  try {
    const res = await fetch('https://api.tanzeem.xyz/api/members');
    if (!res.ok) throw new Error();
    members = await res.json();
  } catch {
    const res = await fetch('/members.json');
    members = await res.json();
  }

  const countEl = document.getElementById('members-count');
  if (countEl) countEl.textContent = members.length;

  const activeCountEl = document.getElementById('active-members-count');
  if (activeCountEl) activeCountEl.textContent = String(members.length).padStart(2, '0');

  const nextEl = document.getElementById('next-member-number');
  if (nextEl) nextEl.textContent = String(members.length + 1).padStart(2, '0');

  const cardsHtml = members.map((member) => {
    const theme = COLOR_THEMES[member.color] || COLOR_THEMES.red;
    return `
      <div class="p-6 rounded-2xl bg-white/5 border border-white/10 ${theme.border} transition-all duration-300 group ${member.extraClass || ''}">
        <div class="flex items-center justify-between mb-6">
          <div class="w-12 h-12 rounded-xl border overflow-hidden flex items-center justify-center font-bold text-lg ${theme.badge}">
            ${member.avatar
              ? `<img src="${member.avatar}" alt="${member.handle}" class="w-full h-full object-cover">`
              : member.number}
          </div>
        </div>
        <h3 class="text-2xl font-bold tracking-tight text-white ${theme.title} transition">
          ${member.handle}
        </h3>
        <div class="inline-block mt-2 px-2 py-0.5 rounded text-[11px] bg-white/10 text-white/80">
          ${member.role}
        </div>
        <p class="text-white/60 text-xs mt-4 leading-relaxed">
          Skills: ${member.skills}
        </p>
        <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/40">
          ${(member.stats || []).map((s) => `<span>${s.label}: ${s.value}</span>`).join('')}
        </div>
      </div>
    `;
  }).join('');

  grid.insertAdjacentHTML('afterbegin', cardsHtml);
}

loadMembers();
