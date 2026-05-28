import type { BookResource, NewsItem, PageResult, SearchParams, SystemInfo } from '@/types/domain';
import { mockBooks, mockNews, mockSystemInfo } from '@/utils/mockData';
import { sleep } from '@/utils/sleep';

function filterBooks(params: SearchParams) {
  const keyword = params.keyword?.trim().toLowerCase();
  const filtered = mockBooks.filter((book) => {
    const matchKeyword =
      !keyword ||
      [book.title, book.author, book.isbn, book.press, book.courseName]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(keyword));
    const matchType =
      !params.documentType || params.documentType === 'all' || book.documentType === params.documentType;
    return matchKeyword && matchType;
  });

  return filtered.slice((params.page - 1) * params.pageSize, params.page * params.pageSize);
}

export async function getGlobalSetting(): Promise<SystemInfo> {
  await sleep(260);
  return mockSystemInfo;
}

export async function getHotBookList(params: SearchParams): Promise<PageResult<BookResource>> {
  await sleep(420);
  const list = filterBooks(params);
  return {
    list,
    total: mockBooks.length,
  };
}

export async function getHomeNews(): Promise<NewsItem[]> {
  await sleep(320);
  return mockNews;
}
