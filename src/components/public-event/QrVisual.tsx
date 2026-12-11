/**
 * QrVisual.tsx — QR-style pattern shown on the success ticket.
 * It is a visual placeholder (deterministic per confirmation code), not a
 * scannable QR — a real QR library can replace this component without
 * changing anything else.
 */
interface Props {
  code: string; // participant confirmation code the pattern is derived from
  color: string; // event theme colour for the filled cells
}

export default function QrVisual({ code, color }: Props) {
  // Build 121 cells (11 x 11). Each cell is filled or empty based on the
  // confirmation code, so the same code always draws the same pattern.
  const cells = Array.from({ length: 121 }, (_, i) => {
    const charCode = code.charCodeAt(i % code.length);
    return (charCode * (i + 7)) % 3 !== 0; // pseudo-random but stable pattern
  });
  return (
    <div className="grid grid-cols-[repeat(11,1fr)] gap-0.5 rounded-lg bg-white p-2 ring-1 ring-gray-200" style={{ width: 132 }}>
      {cells.map((filled, i) => (
        <div key={i} className="h-2.5 w-2.5" style={{ backgroundColor: filled ? color : "#e5e7eb" }} />
      ))}
    </div>
  );
}
