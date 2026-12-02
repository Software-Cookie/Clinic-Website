import { Experience } from "@/components/Experience";
import { activeVertical } from "@/config/verticals";

export default function Home() {
  return <Experience vertical={activeVertical} />;
}
