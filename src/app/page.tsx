import Timeline from "@/features/timeline/ui/Timeline";
import TeamProjects from "@/features/projects/ui/TeamProjects";
import AiPractice from "@/features/ai-practice/ui/AiPractice";
import Profile from "@/features/profile/ui/Profile";

export default function Home() {
  return (
    <main id="main">
      <Timeline />
      <TeamProjects />
      <AiPractice />
      <Profile />
    </main>
  );
}
