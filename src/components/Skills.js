import {
  FaAws,
  FaCode,
  FaCss3Alt,
  FaCubes,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaLayerGroup,
  FaPuzzlePiece,
  FaShieldAlt,
  FaSitemap,
  FaTachometerAlt,
} from "react-icons/fa";
import { IoLogoJavascript, IoLogoNodejs } from "react-icons/io5";
import {
  SiChartdotjs,
  SiExpress,
  SiGraphql,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiRedux,
  SiTypescript,
} from "react-icons/si";
import { RiReactjsFill } from "react-icons/ri";

export default function Skills() {
  const commonStyle = {
    color: "#0099fe",
  };

  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: [
        ["HTML", FaHtml5, "text-orange-500"],
        ["CSS", FaCss3Alt, "text-blue-500"],
        ["JavaScript", IoLogoJavascript, "text-yellow-500"],
        ["TypeScript", SiTypescript, "text-blue-500"],
        ["React.js", RiReactjsFill, "text-blue-500"],
        ["Redux", SiRedux, "text-purple-500"],
        ["Chart.js", SiChartdotjs, "text-red-500"],
      ],
    },
    {
      title: "Backend and Database",
      skills: [
        ["Node.js", IoLogoNodejs, "text-green-500"],
        ["Express.js", SiExpress, "text-black"],
        ["MongoDB", SiMongodb, "text-green-500"],
        ["PostgreSQL", SiPostgresql, "text-blue-600"],
        ["Prisma ORM", SiPrisma, "text-indigo-600"],
        ["Mongoose", SiMongoose, "text-red-700"],
        ["REST APIs", FaCode, "text-blue-500"],
        ["GraphQL", SiGraphql, "text-pink-500"],
        ["Redis", SiRedis, "text-red-500"],
        ["JWT", SiJsonwebtokens, "text-blue-600"],
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        ["AWS", FaAws, "text-orange-500"],
        ["EC2", FaAws, "text-orange-500"],
        ["VPC", FaAws, "text-orange-500"],
        ["S3", FaAws, "text-orange-500"],
        ["SES", FaAws, "text-orange-500"],
        ["Lambda", FaAws, "text-orange-500"],
        ["IAM", FaAws, "text-orange-500"],
        ["ALB", FaAws, "text-orange-500"],
        ["NAT Gateway", FaAws, "text-orange-500"],
        ["Docker", FaDocker, "text-blue-500"],
        ["CI/CD", FaCode, "text-blue-500"],
        ["Git", FaGitAlt, "text-orange-600"],
        ["GitHub Packages", FaGithub, "text-gray-800"],
      ],
    },
    {
      title: "Software Engineering",
      skills: [
        ["System Design (HLD & LLD)", FaSitemap, "text-blue-500"],
        ["OOP", FaCubes, "text-purple-500"],
        ["SOLID Principles", FaLayerGroup, "text-indigo-500"],
        ["Design Patterns", FaPuzzlePiece, "text-orange-500"],
        ["Microservices", FaCubes, "text-blue-500"],
        ["Software Architecture", FaSitemap, "text-indigo-500"],
        ["Authentication & Authorization", FaShieldAlt, "text-green-600"],
        ["API Rate Limiting", FaTachometerAlt, "text-red-500"],
      ],
    },
  ];

  return (
    <div id="Skills" class="flex flex-col items-center p-8">
      <div class="mb-10">
        <h2 class="text-3xl font-bold" style={commonStyle}>
          SKILLS
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl">
        {skillCategories.map(({ title, skills }) => (
          <div class="w-full p-4 flex flex-col">
            <h3 class="text-2xl font-bold mb-4">{title}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {skills.map(([name, Icon, iconClass]) => (
                <div class="flex items-center gap-3">
                  <Icon className={`${iconClass} text-2xl shrink-0`} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
