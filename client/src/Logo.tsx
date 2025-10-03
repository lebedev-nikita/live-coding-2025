import beaver from "./assets/beaver.svg";
import { useGlobalColor } from "./hooks/bg";

type Props = {
  className?: string;
  onClick: () => void;
};

export default function Logo({ className = "", onClick }: Props) {
  const color = useGlobalColor((s) => s.color);

  return (
    <button className={className} style={{ background: color }} onClick={onClick}>
      <img src={beaver} className="w-16 h-16 cursor-pointer" alt="beaver logo" />
    </button>
  );
}
