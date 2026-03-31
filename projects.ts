/**
 * 项目数据类型定义
 */
export interface Project {
  name: string
  description: string
  tech: string[]
  link: string
}

/**
 * 项目列表数据
 * 可以根据需要添加更多项目
 */
export const projects: Project[] = [
  {
    name: '项目一',
    description: '这是一个多智能体旅行规划系统，可以帮助你更好的计划旅行！',
    tech: ['Agent', 'Prompt'],
    link: 'https://www.coze.cn/store/agent/7615940979450953769?from=store_search_suggestion&bid=6jisd6ij80g1m',
  },
  {
    name: '项目二',
    description: '另一个示例项目，展示你在不同领域的开发经验。',
    tech: ['Vue', 'JavaScript', 'SCSS'],
    link: 'https://github.com',
  },
  {
    name: '项目三',
    description: '第三个示例项目，展示你的全栈开发能力。',
    tech: ['Next.js', 'Node.js', 'MongoDB'],
    link: 'https://github.com',
  },
]
