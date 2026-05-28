import { z } from 'zod';

export const recommendationSchema = z.object({
  title: z.string().min(2, '请输入至少 2 个字的书名'),
  author: z.string().min(2, '请输入作者'),
  isbn: z.string().regex(/^[\d-]{10,20}$/, 'ISBN 只能包含数字和短横线'),
  reason: z.string().min(10, '推荐理由不少于 10 个字'),
});

export type RecommendationFormValues = z.infer<typeof recommendationSchema>;
