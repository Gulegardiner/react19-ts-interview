export type UserRole = 'master' | 'undergraduate' | 'teacher' | 'guest';

export interface UserProfile {
  jobid: string;
  nickname: string;
  department: string;
  role: UserRole;
  telephone?: string;
  email?: string;
}

export interface SystemInfo {
  tenantcode: string;
  systemTitle: string;
  themeColor: string;
  enrollMode: 'cas' | 'local';
}

export interface BookResource {
  id: string;
  booknum: string;
  title: string;
  author: string;
  isbn: string;
  press: string;
  education: 'master' | 'undergraduate';
  coverpath?: string;
  hasObject: boolean;
  courseName?: string;
  documentType: 'basic' | 'intensive' | 'extensive' | 'other';
  publishYear: number;
}

export interface CourseInfo {
  id: string;
  kch: string;
  kcm: string;
  teacherName: string;
  department: string;
  type: string;
  textbookCount: number;
  semester: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  publishedAt: string;
}

export interface PageResult<T> {
  list: T[];
  total: number;
}

export interface SearchParams {
  keyword?: string;
  page: number;
  pageSize: number;
  documentType?: BookResource['documentType'] | 'all';
}
