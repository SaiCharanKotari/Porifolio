function ClipFlowVisual({ expanded }) {
  return (
    <div className="relative flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40 font-mono text-[11px] text-slate-300 select-none overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2 py-0.5 text-[10px] text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          FFmpeg.wasm (Browser)
        </span>
        <span className="rounded bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] text-emerald-300">
          CF Workers · ~$0/mo
        </span>
      </div>

      <div className="my-2.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-[9.5px] sm:text-[10px] text-slate-400">
          <span className="shrink-0">00:00</span>
          <span className="truncate text-cyan-300 font-semibold">Clip 01:42:10–20 (10s)</span>
          <span className="shrink-0">05:00:00</span>
        </div>
        <div className="relative h-5 rounded-md bg-slate-800/90 border border-white/10 overflow-hidden flex items-center">
          <div className="absolute inset-y-0 left-[34%] w-[14%] bg-cyan-400/30 border-x-2 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.45)]" />
          <div className="w-full flex justify-between px-2 text-[9px] text-slate-500">
            <span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-2">
        <span>Fetched: <strong className="text-emerald-300">2.4 MB</strong> <span className="line-through text-slate-500">4.8 GB</span></span>
        {expanded ? (
          <span className="text-cyan-300">yt-dlp CDN + Extension IP Relay</span>
        ) : (
          <span className="text-cyan-300">m3u8 + CDN</span>
        )}
      </div>
    </div>
  );
}

function GptGoVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 font-mono text-[11px] text-slate-300 select-none overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-1 text-[10px] text-slate-400">gpt-go — CDP + Burp</span>
        </div>
        <span className="text-[10px] text-indigo-300">localhost:3000</span>
      </div>

      <div className="my-2 space-y-1 text-[10.5px] leading-snug">
        <p className="text-cyan-300">$ gpt-go --prompt &quot;stream response&quot;</p>
        <p className="text-slate-400">[CDP] Attached to browser WebSocket</p>
        <p className="text-amber-300">[Burp] X-Conduit &amp; Sentinel synced</p>
        <p className="text-emerald-300">POST /v1/chat/completions → 200 OK</p>
      </div>

      {expanded && (
        <div className="text-[10px] text-slate-400 border-t border-white/10 pt-1.5 flex justify-between">
          <span>Browser UI → Terminal CLI</span>
          <span className="text-indigo-300">Custom JSON API</span>
        </div>
      )}
    </div>
  );
}

function IdorVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-rose-950/20 to-slate-900 font-mono text-[11px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="rounded bg-rose-500/15 border border-rose-400/30 px-2 py-0.5 text-[10px] text-rose-300">
          Burp Repeater · IDOR
        </span>
        <span className="rounded bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] text-emerald-300">
          HackerOne Reported
        </span>
      </div>

      <div className="my-2 grid grid-cols-2 gap-2 text-[10px]">
        <div className="rounded-lg bg-slate-900/90 border border-rose-500/30 p-2">
          <div className="text-rose-400 mb-1">Original Payload</div>
          <code className="text-slate-300 block">{'{'}</code>
          <code className="text-rose-300 block pl-2">- &quot;role&quot;: &quot;user&quot;</code>
          <code className="text-slate-300 block">{'}'}</code>
        </div>
        <div className="rounded-lg bg-slate-900/90 border border-emerald-500/30 p-2">
          <div className="text-emerald-400 mb-1">Tampered Payload</div>
          <code className="text-slate-300 block">{'{'}</code>
          <code className="text-emerald-300 block pl-2">+ &quot;role&quot;: &quot;prime&quot;</code>
          <code className="text-slate-300 block">{'}'}</code>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-1.5">
        <span>Backend role validation bypassed</span>
        {expanded && <span className="text-emerald-300">Target: Lovable</span>}
      </div>
    </div>
  );
}

function MinHookVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/25 font-mono text-[10.5px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-amber-300 font-semibold">WinAPI Trampoline Flow</span>
        <span className="text-[10px] text-slate-400">x64dbg · C++</span>
      </div>

      <div className="my-2 flex items-center justify-between gap-1 text-center">
        <div className="flex-1 rounded-md bg-slate-900 border border-white/10 px-1.5 py-2 text-slate-200">
          Target App
        </div>
        <span className="text-amber-400">→</span>
        <div className="flex-1 rounded-md bg-amber-500/15 border border-amber-400/40 px-1.5 py-2 text-amber-200 font-semibold">
          MinHook DLL
        </div>
        <span className="text-amber-400">→</span>
        <div className="flex-1 rounded-md bg-cyan-500/15 border border-cyan-400/40 px-1.5 py-2 text-cyan-200">
          Detour Hook
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-1.5">
        <span>JMP 0x7FF8A410 → Redirected Call</span>
        {expanded && <span className="text-amber-300">Anti-Tamper Audit</span>}
      </div>
    </div>
  );
}

function DeepFakeVisual({ expanded }) {
  const frames = [
    { id: 'F-01', score: '96% FAKE' },
    { id: 'F-12', score: '94% FAKE' },
    { id: 'F-24', score: '98% FAKE' },
  ];
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-violet-950/30 to-slate-900 font-mono text-[10.5px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-violet-300">Xception CNN (.pkl)</span>
        <span className="rounded bg-rose-500/20 border border-rose-400/40 px-2 py-0.5 text-[10px] text-rose-300">
          VERDICT: FAKE (96%)
        </span>
      </div>

      <div className="my-2 grid grid-cols-3 gap-2">
        {frames.map((f) => (
          <div key={f.id} className="rounded-lg bg-slate-900/90 border border-violet-400/25 p-2 text-center">
            <div className="mx-auto mb-1 h-6 w-6 rounded border-2 border-dashed border-cyan-400/70 flex items-center justify-center text-[9px] text-cyan-300">
              FACE
            </div>
            <div className="text-[9px] text-slate-400">{f.id}</div>
            <div className="text-[9.5px] text-rose-300 font-semibold">{f.score}</div>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-slate-400 border-t border-white/10 pt-1.5 flex justify-between">
        <span>Frame Extraction → Face Crop → Aggregation</span>
        {expanded && <span className="text-violet-300">1 Verdict / Video</span>}
      </div>
    </div>
  );
}

function TwinHealthVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-emerald-950/25 to-slate-900 font-mono text-[10.5px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-emerald-300 font-semibold">TWIN Health Dual-Portal</span>
        <span className="text-[10px] text-cyan-300">Predictive ML</span>
      </div>

      <div className="my-2 grid grid-cols-2 gap-2 text-[10px]">
        <div className="rounded-lg bg-slate-900/90 border border-cyan-400/30 p-2">
          <div className="text-cyan-300 font-semibold mb-0.5">Doctor Portal</div>
          <div className="text-slate-300">Habit Plan Verified ✓</div>
          <div className="text-slate-500 text-[9px]">Risk Index: Moderate</div>
        </div>
        <div className="rounded-lg bg-slate-900/90 border border-emerald-400/30 p-2">
          <div className="text-emerald-300 font-semibold mb-0.5">Patient Portal</div>
          <div className="text-slate-300">Adherence: 88%</div>
          <div className="text-slate-500 text-[9px]">Daily Tasks: 4/5 Done</div>
        </div>
      </div>

      {expanded && (
        <div className="text-[10px] text-slate-400 border-t border-white/10 pt-1.5 flex justify-between">
          <span>Actionable Habit Recommendations</span>
          <span className="text-emerald-300">Closed-Loop Care</span>
        </div>
      )}
    </div>
  );
}

function CrawlerVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950/25 font-mono text-[10.5px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-rose-300">OWASP Recon → Cleanup</span>
        <span className="text-[10px] text-emerald-300">Anti-Bot Evasion</span>
      </div>
      <div className="my-2 grid grid-cols-3 gap-1.5 text-center text-[10px]">
        <div className="rounded bg-slate-900 border border-white/10 p-2 text-cyan-300">Token Pool</div>
        <div className="rounded bg-slate-900 border border-white/10 p-2 text-violet-300">Workers</div>
        <div className="rounded bg-slate-900 border border-white/10 p-2 text-emerald-300">Proxy Mesh</div>
      </div>
      <div className="text-[10px] text-slate-400 border-t border-white/10 pt-1.5 flex justify-between">
        <span>Decoupled Crawl Architecture</span>
        {expanded && <span className="text-rose-300">End-to-End Audit</span>}
      </div>
    </div>
  );
}

function JobMailerVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-sky-950/25 to-slate-900 font-mono text-[10.5px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-sky-300">1-Click Recruiter Outreach</span>
        <span className="text-[10px] text-emerald-300">JWT + Nodemailer</span>
      </div>
      <div className="my-2 flex items-center justify-between gap-1.5 text-[10px] text-center">
        <div className="flex-1 rounded bg-slate-900 border border-white/10 p-2">Resume + Pitch</div>
        <span className="text-sky-400">→</span>
        <div className="flex-1 rounded bg-sky-500/15 border border-sky-400/30 p-2 text-sky-200">1-Click Send</div>
        <span className="text-emerald-400">→</span>
        <div className="flex-1 rounded bg-emerald-500/15 border border-emerald-400/30 p-2 text-emerald-300">Delivered ✓</div>
      </div>
      {expanded && (
        <div className="text-[10px] text-slate-400 border-t border-white/10 pt-1.5">
          React · Express · MongoDB Vault
        </div>
      )}
    </div>
  );
}

function NexusVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-indigo-950/30 to-slate-900 font-mono text-[10.5px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-indigo-300">Discord Gateway · Nexus</span>
        <span className="text-[10px] text-emerald-300">Role-Gated</span>
      </div>
      <div className="my-2 rounded-lg bg-slate-900/95 border-l-4 border-indigo-400 p-2 space-y-1 text-[10px]">
        <div className="text-slate-200 font-semibold">/download mod-pack-v2</div>
        <div className="text-emerald-300">Role Check: @VerifiedModder ✓</div>
        <div className="text-slate-400">Dispatching signed mod archive...</div>
      </div>
      {expanded && (
        <div className="text-[10px] text-slate-400 border-t border-white/10 pt-1.5">
          Real-time events + external API sync
        </div>
      )}
    </div>
  );
}

function RobloxVisual({ expanded }) {
  return (
    <div className="flex flex-col justify-between h-full w-full p-3.5 bg-gradient-to-br from-slate-950 via-teal-950/25 to-slate-900 font-mono text-[10.5px] select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-teal-300">Luau + Rojo Studio Pipeline</span>
        <span className="text-[10px] text-amber-300">Creator Hub Ads</span>
      </div>
      <div className="my-2 grid grid-cols-3 gap-1.5 text-center text-[10px]">
        <div className="rounded bg-slate-900 border border-white/10 p-2 text-cyan-300">Luau Code</div>
        <div className="rounded bg-slate-900 border border-white/10 p-2 text-teal-300">Rojo Sync</div>
        <div className="rounded bg-slate-900 border border-white/10 p-2 text-amber-300">Ad Funnel</div>
      </div>
      {expanded && (
        <div className="text-[10px] text-slate-400 border-t border-white/10 pt-1.5">
          Blox-Scapes &amp; Bid-to-Survive · Custom Thumbnails &amp; Targeting
        </div>
      )}
    </div>
  );
}

const VISUAL_MAP = {
  clipflow: ClipFlowVisual,
  gptgo: GptGoVisual,
  idor: IdorVisual,
  minhook: MinHookVisual,
  deepfake: DeepFakeVisual,
  twinhealth: TwinHealthVisual,
  crawler: CrawlerVisual,
  jobmailer: JobMailerVisual,
  nexus: NexusVisual,
  roblox: RobloxVisual,
};

function ProjectVisual({ visualType, expanded = false }) {
  const VisualComponent = VISUAL_MAP[visualType] || ClipFlowVisual;
  return (
    <div className={`w-full overflow-hidden rounded-xl border border-white/10 ${expanded ? 'min-h-[168px]' : 'h-40'}`}>
      <VisualComponent expanded={expanded} />
    </div>
  );
}

export default ProjectVisual;
