// "{Hover}" in copy reads "Tap" on screens that can't hover.
export function withPointerVerb(text: string) {
  const [before, after] = text.split("{Hover}");
  if (after === undefined) return text;
  return (
    <span>
      {before}
      <span className="touch:hidden">Hover</span>
      <span className="hidden touch:inline">Tap</span>
      {after}
    </span>
  );
}
