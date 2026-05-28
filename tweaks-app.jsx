// Tweaks app for Mati Redfilms
const { useEffect } = React;

function TweaksApp(){
  const [t, setTweak] = useTweaks(window.__TWEAK_DEFAULTS);

  useEffect(()=>{
    const r = document.documentElement.style;
    r.setProperty('--accent', t.accent);
    r.setProperty('--bg', t.bg);
    r.setProperty('--fg', t.fg);
    r.setProperty('--grain', String(t.grainIntensity));
    document.body.setAttribute('data-cursor', t.cursorMode);
    // Hide timecodes
    document.querySelectorAll('.sec-tc, #tc-live, #tc-foot').forEach(el=>{
      el.style.display = t.showTimecodes ? '' : 'none';
    });
    // Update hero headline
    const h1 = document.getElementById('h1');
    const h2 = document.getElementById('h2');
    if(h1) h1.textContent = t.heroHeadline;
    if(h2) h2.textContent = t.heroSub;
  }, [t]);

  return (
    <TweaksPanel>
      <TweakSection label="Color" />
      <TweakColor label="Acento"      value={t.accent} onChange={v=>setTweak('accent', v)} />
      <TweakColor label="Fondo"       value={t.bg}     onChange={v=>setTweak('bg', v)} />
      <TweakColor label="Texto"       value={t.fg}     onChange={v=>setTweak('fg', v)} />

      <TweakSection label="Textura & cursor" />
      <TweakSlider label="Grain" value={t.grainIntensity} min={0} max={1} step={.05}
                   onChange={v=>setTweak('grainIntensity', v)} />
      <TweakRadio  label="Cursor" value={t.cursorMode}
                   options={['play','minimal']}
                   onChange={v=>setTweak('cursorMode', v)} />
      <TweakToggle label="Mostrar timecodes" value={t.showTimecodes}
                   onChange={v=>setTweak('showTimecodes', v)} />

      <TweakSection label="Hero copy" />
      <TweakText label="Titular" value={t.heroHeadline}
                 onChange={v=>setTweak('heroHeadline', v)} />
      <TweakText label="Subtítulo" value={t.heroSub}
                 onChange={v=>setTweak('heroSub', v)} />

      <TweakSection label="Presets" />
      <TweakButton label="🔥 Sunset (default)" onClick={()=>{
        setTweak('accent','#ff4820'); setTweak('bg','#0a0907'); setTweak('fg','#f2ece0');
      }} />
      <TweakButton label="🏔 Glacier" onClick={()=>{
        setTweak('accent','#5ec489'); setTweak('bg','#0c1114'); setTweak('fg','#e6efe9');
      }} />
      <TweakButton label="📼 VHS Yellow" onClick={()=>{
        setTweak('accent','#ffd400'); setTweak('bg','#07070a'); setTweak('fg','#f5f3ea');
      }} />
      <TweakButton label="📰 Editorial light" onClick={()=>{
        setTweak('accent','#d64520'); setTweak('bg','#f4f1eb'); setTweak('fg','#1a1a1a');
      }} />
    </TweaksPanel>
  );
}

const __twkMount = document.createElement('div');
document.body.appendChild(__twkMount);
ReactDOM.createRoot(__twkMount).render(<TweaksApp />);
