import { getAssessments } from "@/actions/interview";
import StatsCards from "./_components/stats-cards";
import PerformanceChart from "./_components/performace-chart";
import QuizList from "./_components/quiz-list";

export default async function InterviewPrepPage() {
  const assessments = await getAssessments();

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
  <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-teal-400 to-indigo-600 bg-clip-text text-transparent drop-shadow-2xl tracking-tight animate-fadeUp">
    Interview Preparation
  </h1>
  
</div>

      <div className="space-y-6">
        <StatsCards assessments={assessments} />
        <PerformanceChart assessments={assessments} />
        <QuizList assessments={assessments} />
      </div>
    </div>
  );
}
