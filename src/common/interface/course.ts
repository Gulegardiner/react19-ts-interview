import type { CourseInfo, PageResult } from '@/types/domain';
import { mockCourses } from '@/utils/mockData';
import { sleep } from '@/utils/sleep';

export interface CourseSearchParams {
  keyword?: string;
  page: number;
  pageSize: number;
}

export async function getCourseList(params: CourseSearchParams): Promise<PageResult<CourseInfo>> {
  await sleep(380);
  const keyword = params.keyword?.trim().toLowerCase();
  const list = mockCourses.filter((course) => {
    if (!keyword) return true;
    return [course.kch, course.kcm, course.teacherName, course.department].some((value) =>
      value.toLowerCase().includes(keyword),
    );
  });

  return {
    list: list.slice((params.page - 1) * params.pageSize, params.page * params.pageSize),
    total: list.length,
  };
}
