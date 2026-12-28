import { portfolio } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <SectionHeading hideOnDesktop>Who I Am</SectionHeading>
      <div className="prose-width">
        <p className="text-body">{portfolio.profile.summary}</p>
      </div>
    </section>
  );
}
