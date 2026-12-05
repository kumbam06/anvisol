export function PhoneMock() {
  return (
    <figure className="mx-auto w-full max-w-[345px]">
      <div aria-hidden="true" className="rounded-[2rem] border border-[#30323c] bg-[#191a23] p-4 text-[#faf8fd] shadow-card">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-xs font-semibold tracking-wide text-[#efeaf5]">Reel Studio</span>
          <span className="rounded-lg bg-[#f0e6fa] px-2 py-1 text-xs font-semibold text-[#282033]">Export</span>
        </div>
        <div className="relative mx-auto grid aspect-[9/16] w-[71%] place-items-center overflow-hidden rounded-xl bg-[linear-gradient(155deg,#30255f_5%,#8b4c78_58%,#ec967e_100%)]">
          <div className="absolute -bottom-12 -left-14 h-[52%] w-[155%] -rotate-12 rounded-[45%] bg-[#312b51]" />
          <div className="absolute -bottom-16 -right-14 h-[55%] w-[145%] rotate-12 rounded-[42%] bg-[#231e3f]" />
          <div className="relative px-3 text-center">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white">A weekend reel</p>
            <p className="font-display text-3xl leading-none text-white">The long<br />way home</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 text-[10px] tabular-nums text-[#b6b2c3]"><span>0:00</span><span className="text-center">0:04</span><span className="text-right">0:08</span></div>
        <div className="relative mt-2 space-y-2">
          <div className="absolute bottom-0 left-[47%] top-0 z-10 w-px bg-[#fef9ff]" />
          <div className="grid h-9 grid-cols-3 gap-1">
            <span className="rounded-md bg-[linear-gradient(120deg,#413277,#a46f9e)]" />
            <span className="rounded-md bg-[linear-gradient(120deg,#663c72,#df927d)]" />
            <span className="rounded-md bg-[linear-gradient(120deg,#413277,#6b6ca7)]" />
          </div>
          <div className="w-3/5 rounded-md bg-[#6143a0] px-2 py-1.5 text-[10px] font-medium">Opening title</div>
          <div className="w-[92%] rounded-md bg-[#244f86] px-2 py-1.5 text-[10px] font-medium">Soundtrack</div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-mute">Illustration of a Reel Studio edit</figcaption>
    </figure>
  );
}
