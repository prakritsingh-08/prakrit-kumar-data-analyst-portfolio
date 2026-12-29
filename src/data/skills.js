// src/data/skills.js
import { SiPython, SiMysql, SiPandas, SiNumpy, SiGit } from "react-icons/si";
import { FaChartBar, FaChartLine, FaChartPie, FaFileExcel } from "react-icons/fa";

export const skills = [
  { name: "Python",     level: 90, category: "Language",       icon: SiPython,     color: "#3776AB" },
  { name: "SQL",        level: 85, category: "Language",       icon: SiMysql,      color: "#4479A1" },
  { name: "Power BI",   level: 85, category: "Visualization",  icon: FaChartPie,   color: "#F2C811" },
  { name: "Excel",      level: 90, category: "Visualization",  icon: FaFileExcel,  color: "#217346" },
  { name: "Pandas",     level: 85, category: "Data Wrangling", icon: SiPandas,     color: "#E70488" },
  { name: "NumPy",      level: 85, category: "Data Wrangling", icon: SiNumpy,      color: "#4DABCF" },
  { name: "Matplotlib", level: 80, category: "Visualization",  icon: FaChartLine,  color: "#FF7F0E" },
  { name: "Git",        level: 70, category: "Tooling",        icon: SiGit,        color: "#F05032" },
  { name: "Statistics", level: 70, category: "Core",           icon: FaChartBar,   color: "#A78BFA" },
];