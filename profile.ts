export type TextSegment = string | { text: string; url: string };

export interface ExperienceRole {
  title: string;
  period: string;
}

export interface WorkExperience {
  period: string;
  summary: TextSegment[];
  roles?: ExperienceRole[];
}

export interface AcademicProject {
  name: string;
  url: string;
  language: string;
  description: string;
}

export type ProjectStatus =
  | '🔧 Maintaining'
  | '⌨️ Developing'
  | '👀 Looking for maintainers'
  | '🏗️ Refactoring'
  | (string & {});

export interface HobbyProject {
  name: string;
  url: string;
  language: string;
  role: string;
  description: string;
  status: ProjectStatus;
}

export interface Profile {
  greeting: string;
  bio: string;
  githubUrl: string;
  blogUrl: string;
  workExperience: WorkExperience[];
  academicProjects: AcademicProject[];
  hobbyProjects: {
    active: HobbyProject[];
    inactive: HobbyProject[];
  };
}

const profile: Profile = {
  greeting: 'Hi there!',
  bio: '你好！我是魏飞扬，目前就读于清华大学物理系。',
  githubUrl: 'https://github.com/Wesley-Young',
  blogUrl: 'https://wesley-young.github.io/',
  workExperience: [
    {
      period: '2026-Present',
      summary: [
        '清华大学物理系',
        { text: '刘东', url: 'https://www.phys.tsinghua.edu.cn/info/1098/4212.htm' },
        '课题组，本科生科研训练（Seminar 制）',
      ],
    },
    {
      period: '2025-2026',
      summary: [
        '清华大学交叉信息研究院',
        { text: '徐勇', url: 'https://iiis.tsinghua.edu.cn/rydw/qzjs/xuyong.htm' },
        '课题组，本科生科研训练（Seminar 制）',
      ],
    },
    {
      period: '2024-Present',
      summary: ['清华大学物理系学生科学与技术协会'],
      roles: [
        { title: '技术组成员', period: '2024-2025' },
        { title: '副主席', period: '2025-2026' },
        { title: '主席', period: '2026-Present' },
      ],
    },
  ],
  academicProjects: [
    {
      name: 'Lauren',
      url: 'https://github.com/Wesley-Young/Lauren',
      language: 'C#',
      description: 'Stabilizer quantum circuit experimental platform',
    },
  ],
  hobbyProjects: {
    active: [
      {
        name: 'milky',
        url: 'https://github.com/SaltifyDev/milky',
        language: 'N/A',
        role: 'Main Developer',
        description: 'QQ 机器人应用接口标准',
        status: '🔧 Maintaining',
      },
      {
        name: 'acidify',
        url: 'https://github.com/LagrangeDev/acidify',
        language: 'Kotlin',
        role: 'Main Developer',
        description: 'NTQQ 协议的 Kotlin 实现',
        status: '🔧 Maintaining',
      },
      {
        name: 'saltify',
        url: 'https://github.com/SaltifyDev/saltify',
        language: 'Kotlin',
        role: 'Main Developer',
        description: 'Kotlin 聊天机器人框架',
        status: '⌨️ Developing',
      },
      {
        name: 'Fraq',
        url: 'https://github.com/fraqjs/fraq',
        language: 'TypeScript',
        role: 'Main Developer',
        description: 'TypeScript 聊天机器人框架',
        status: '⌨️ Developing',
      },
      {
        name: 'Lagrange.Core',
        url: 'https://github.com/LagrangeDev/Lagrange.Core',
        language: 'C#',
        role: 'Maintainer',
        description: 'NTQQ 协议的 C# 实现',
        status: '⌨️ Developing',
      },
      {
        name: 'Cecilia',
        url: 'https://github.com/Wesley-Young/Cecilia',
        language: 'TypeScript',
        role: 'Main Developer',
        description: 'Electron 即时聊天软件',
        status: '⌨️ Developing',
      },
    ],
    inactive: [
      {
        name: 'tanebi',
        url: 'https://github.com/SaltifyDev/tanebi',
        language: 'TypeScript',
        role: 'Main Developer',
        description: 'NTQQ 协议的 TypeScript 实现',
        status: '👀 Looking for maintainers',
      },
      {
        name: 'projectGDT',
        url: 'https://github.com/projectGDT/project-gdt',
        language: 'TypeScript',
        role: 'Main Developer',
        description: 'Minecraft 群服互通开放平台',
        status: '🏗️ Refactoring',
      },
    ],
  },
};

export default profile;
