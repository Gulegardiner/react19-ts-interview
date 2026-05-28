import type { BookResource, CourseInfo, NewsItem, SystemInfo, UserProfile } from '@/types/domain';

export const mockSystemInfo: SystemInfo = {
  tenantcode: 'ruc',
  systemTitle: '高校教参资源服务平台',
  themeColor: '#9b1c31',
  enrollMode: 'cas',
};

export const mockUser: UserProfile = {
  jobid: 'T2026001',
  nickname: '王老师',
  department: '马克思主义学院',
  role: 'teacher',
  telephone: '13800000000',
  email: 'teacher@example.edu.cn',
};

export const mockBooks: BookResource[] = [
  {
    id: 'b1',
    booknum: 'RUC-001',
    title: '中国社会思想史导论',
    author: '李明',
    isbn: '978-7-300-00001-1',
    press: '中国人民大学出版社',
    education: 'master',
    hasObject: true,
    courseName: '社会学理论',
    documentType: 'basic',
    publishYear: 2024,
  },
  {
    id: 'b2',
    booknum: 'RUC-002',
    title: '公共管理案例研究',
    author: '张华',
    isbn: '978-7-300-00002-8',
    press: '高等教育出版社',
    education: 'undergraduate',
    coverpath: '/assets/book-default.png',
    hasObject: false,
    courseName: '公共政策分析',
    documentType: 'intensive',
    publishYear: 2023,
  },
  {
    id: 'b3',
    booknum: 'RUC-003',
    title: '数字经济与平台治理',
    author: '陈晨',
    isbn: '978-7-300-00003-5',
    press: '机械工业出版社',
    education: 'master',
    hasObject: true,
    courseName: '数字治理专题',
    documentType: 'extensive',
    publishYear: 2025,
  },
];

export const mockCourses: CourseInfo[] = [
  {
    id: 'c1',
    kch: 'SOC501',
    kcm: '社会学理论',
    teacherName: '王老师',
    department: '社会学院',
    type: '专业核心课',
    textbookCount: 8,
    semester: '2025-2026 春季',
  },
  {
    id: 'c2',
    kch: 'MPA203',
    kcm: '公共政策分析',
    teacherName: '周老师',
    department: '公共管理学院',
    type: '专业必修课',
    textbookCount: 5,
    semester: '2025-2026 秋季',
  },
];

export const mockNews: NewsItem[] = [
  {
    id: 'n1',
    title: '新学期教参资源建设工作启动',
    summary: '支持课程绑定教材、教师荐购、阅读数据分析等业务流程。',
    publishedAt: '2026-05-18',
  },
  {
    id: 'n2',
    title: '专题书架支持按学科方向聚合',
    summary: '帮助研究生快速定位基础文献、精读文献与泛读文献。',
    publishedAt: '2026-05-20',
  },
];
