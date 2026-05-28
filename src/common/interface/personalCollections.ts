import type { BookResource } from '@/types/domain';
import { mockBooks } from '@/utils/mockData';
import { sleep } from '@/utils/sleep';

let collectionIds = new Set(['b1']);

export async function getCollectionList(): Promise<BookResource[]> {
  await sleep(260);
  return mockBooks.filter((book) => collectionIds.has(book.id));
}

export async function addCollection(bookId: string): Promise<BookResource[]> {
  await sleep(260);
  collectionIds = new Set(collectionIds).add(bookId);
  return getCollectionList();
}

export async function deleteCollection(bookId: string): Promise<BookResource[]> {
  await sleep(260);
  const next = new Set(collectionIds);
  next.delete(bookId);
  collectionIds = next;
  return getCollectionList();
}
