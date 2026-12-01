import { z } from "zod";

export const RESOURCE_TYPE = { WARTA: "warta", KOTBAH: "kotbah" } as const;
export type ResourceType = (typeof RESOURCE_TYPE)[keyof typeof RESOURCE_TYPE];

const RESOURCE_TYPES = [RESOURCE_TYPE.WARTA, RESOURCE_TYPE.KOTBAH] as const;

export const resourceSchema = z.object({
  id: z.string(),
  type: z.enum(RESOURCE_TYPES),
  judul: z.string(),
  tanggal: z.string(),
  youtubeUrl: z.string(),
  thumbnailUrl: z.string(),
});

export type Resource = z.output<typeof resourceSchema>;
