import React from "react";
import {
  SiFlutter,
  SiDart,
  SiKotlin,
  SiJetpackcompose,
  SiAndroidstudio,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiSupabase,
  SiDotnet,
  SiSqlite,
  SiHtml5,
  SiCss,
  SiPython,
  SiScikitlearn,
  SiPandas,
  SiCplusplus,
  SiC,
  SiFigma,
  SiGit,
  SiGithub,
  SiTensorflow,
} from "react-icons/si";
import {
  Database,
  Layers,
  Cpu,
  Terminal,
  GitBranch,
  Plug,
  BarChart3,
  Code2,
  Brain,
} from "lucide-react";

export function TechIcon({
  name,
  className = "w-4 h-4",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Flutter":
      return <SiFlutter className={`${className} text-[#02569B] dark:text-[#54C5F8]`} />;
    case "Dart":
      return <SiDart className={`${className} text-[#0175C2] dark:text-[#40C4FF]`} />;
    case "Kotlin":
      return <SiKotlin className={`${className} text-[#7F52FF]`} />;
    case "Jetpack Compose":
      return <SiJetpackcompose className={`${className} text-[#4285F4]`} />;
    case "Android Studio":
      return <SiAndroidstudio className={`${className} text-[#3DDC84]`} />;
    case "Provider":
      return <Layers className={`${className} text-sky-500`} />;
    case "React.js":
      return <SiReact className={`${className} text-[#61DAFB]`} />;
    case "Node.js":
      return <SiNodedotjs className={`${className} text-[#5FA04E]`} />;
    case "Express.js":
      return <SiExpress className={`${className} text-gray-800 dark:text-gray-200`} />;
    case "MongoDB":
      return <SiMongodb className={`${className} text-[#47A248]`} />;
    case "MERN Stack":
      return <Layers className={`${className} text-emerald-500`} />;
    case "Socket.io":
      return <SiSocketdotio className={`${className} text-gray-900 dark:text-white`} />;
    case "Supabase":
      return <SiSupabase className={`${className} text-[#3ECF8E]`} />;
    case "ASP.NET Framework":
      return <SiDotnet className={`${className} text-[#512BD4] dark:text-[#8B6CFF]`} />;
    case "SQL":
      return <Database className={`${className} text-blue-500`} />;
    case "SQLite":
      return <SiSqlite className={`${className} text-[#003B57] dark:text-[#60A5FA]`} />;
    case "HTML":
      return <SiHtml5 className={`${className} text-[#E34F26]`} />;
    case "CSS":
      return <SiCss className={`${className} text-[#1572B6] dark:text-[#38BDF8]`} />;
    case "Python":
      return <SiPython className={`${className} text-[#3776AB] dark:text-[#FFD43B]`} />;
    case "Scikit-learn":
      return <SiScikitlearn className={`${className} text-[#F7931E]`} />;
    case "Pandas":
      return <SiPandas className={`${className} text-[#150458] dark:text-indigo-400`} />;
    case "Seaborn":
      return <BarChart3 className={`${className} text-teal-500`} />;
    case "Machine Learning":
      return <Brain className={`${className} text-pink-500`} />;
    case "MobileNetV2":
      return <SiTensorflow className={`${className} text-[#FF6F00]`} />;
    case "C++":
      return <SiCplusplus className={`${className} text-[#00599C] dark:text-[#60A5FA]`} />;
    case "C":
      return <SiC className={`${className} text-[#A8B9CC]`} />;
    case "Assembly":
      return <Cpu className={`${className} text-amber-500`} />;
    case "Figma":
      return <SiFigma className={`${className} text-[#F24E1E]`} />;
    case "Git":
      return <SiGit className={`${className} text-[#F05032]`} />;
    case "GitHub":
      return <SiGithub className={`${className} text-gray-900 dark:text-white`} />;
    case "API Integration":
      return <Plug className={`${className} text-violet-500`} />;
    case "Agile Development":
      return <GitBranch className={`${className} text-cyan-500`} />;
    case "Visual Studio":
      return <Code2 className={`${className} text-[#5C2D91] dark:text-[#A78BFA]`} />;
    case "DOSBOX":
      return <Terminal className={`${className} text-emerald-400`} />;
    default:
      return <Code2 className={`${className} text-gray-500 dark:text-gray-300`} />;
  }
}
