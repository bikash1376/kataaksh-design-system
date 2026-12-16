import { useEffect, type ReactNode } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/kataaksh/kit";
import { AiFill, Conversation } from "@/components/kataaksh/ai";
import { Accordion, AnnouncementPill, AppGrid, FeatureCard, Footer, Navbar, SectionHeader, ShowcaseTabs, SplitSection } from "@/components/kataaksh/site";
import { CtaCentred } from "@/components/kataaksh/cta";
import { ProductFrame, TASKS, TaskCard, TaskList } from "@/components/kataaksh/work";

const Band = ({ children, id }: { children: ReactNode; id?: string }) => <section id={id} className="mx-auto max-w-[1120px] scroll-mt-16 px-5 pt-[var(--k-section)]">{children}</section>;

/** Sample landing page, composed only from documented components (formats/web-pages.md, "Home"). */
export function Demo() {
  useEffect(() => { document.title = "Kataaksh, sample landing page"; window.scrollTo(0, 0); }, []);
  return (
    <>
      <Navbar sticky />
      <main id="main">
        <section className="mx-auto max-w-[1120px] px-5 pt-14 sm:pt-20">
          <AnnouncementPill>Meet Scout, the agent that sorts new tasks</AnnouncementPill>
          <h1 className="k-hero mt-6 max-w-[14ch]">See what's stuck at a glance</h1>
          <p className="k-lead mt-5 max-w-[38ch]">Tasks, docs and chat in one workspace, with AI that has read all of it.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button size="xl">Start a workspace</Button><Button size="xl" variant="secondary" onClick={() => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })}>See how it works</Button></div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-14"><ProductFrame id="demo" /></motion.div>
        </section>
        <Band id="how"><SectionHeader fade title="Everything the work needs, in one grid" /><AppGrid /></Band>
        <Band>
          <SplitSection title="Find the blocker before standup" demo={<div className="w-full"><TaskList tasks={TASKS.slice(0, 6)} statuses={["blocked", "progress", "review"]} addable={false} /></div>}>Late and blocked work rises to the top, next to the person who can clear it.</SplitSection>
          <SplitSection flip title="Let AI fill in the boring fields" demo={<AiFill />}>Priority, team and due date, set from what the task says. You can change any of it.</SplitSection>
        </Band>
        <Band><SectionHeader title="One workspace, seen from your seat" /><ShowcaseTabs /></Band>
        <Band>
          <div className="grid gap-5 md:grid-cols-2">
            <FeatureCard wash="warm" title="Boards that show the jam" demo={<div className="mx-auto w-[300px] space-y-2"><TaskCard task={TASKS[4]} /><TaskCard task={TASKS[2]} /></div>}>See which stage is full before it becomes a deadline.</FeatureCard>
            <FeatureCard wash="pink" title="Answers from your own work" demo={<Conversation />}>Ask a question and get the task it came from.</FeatureCard>
          </div>
        </Band>
        <Band><div className="grid gap-8 md:grid-cols-[1fr_2fr]"><div><h2 className="k-h3">Before you ask</h2></div><Accordion /></div></Band>
        <div className="mx-auto max-w-[1224px] px-3 py-[var(--k-section)]"><CtaCentred title="See what's stuck at a glance" action="Start a workspace" /></div>
      </main>
      <Footer />
    </>
  );
}
