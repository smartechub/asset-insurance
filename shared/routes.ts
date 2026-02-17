import { z } from 'zod';
import { insertClaimSchema, claims } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  claims: {
    list: {
      method: 'GET' as const,
      path: '/api/claims' as const,
      responses: {
        200: z.array(z.custom<typeof claims.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/claims/:id' as const,
      responses: {
        200: z.custom<typeof claims.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/claims' as const,
      input: insertClaimSchema,
      responses: {
        201: z.custom<typeof claims.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/claims/:id' as const,
      input: insertClaimSchema.partial(),
      responses: {
        200: z.custom<typeof claims.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
