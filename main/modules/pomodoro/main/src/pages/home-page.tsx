import { PomodoroContainer } from "../containers/pomodoro-container";

function HomePage() {
  return (
    <main className="h-full">
      <section className="max-w-5xl lg:mx-auto h-[inherit] flex flex-col items-center justify-between lg:flex-row gap-12">
        <PomodoroContainer />
      </section>
    </main>
  );
}

export default HomePage;
