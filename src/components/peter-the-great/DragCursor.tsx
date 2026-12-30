const assets = "/peter-the-great/seats";

type Props = {
  pointer: { x: number; y: number };
  cursor: "arrow" | "grab" | "grabbing";
  opacity: number;
};

export default function DragCursor({ pointer, cursor, opacity }: Props) {
  return (
    <g transform={`translate(${pointer.x + 22} ${pointer.y + 38})`} opacity={opacity}>
      <image href={`${assets}/arrow@2x.png`} width="72" height="72" opacity={Number(cursor === "arrow")} />
      <image href={`${assets}/grab@2x.png`} x="-24" y="-36" width="84" height="84" opacity={Number(cursor === "grab")} />
      <image href={`${assets}/grabbing@2x.png`} x="-24" y="-24" width="78" height="78" opacity={Number(cursor === "grabbing")} />
    </g>
  );
}
