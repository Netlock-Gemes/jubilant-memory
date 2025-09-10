import { createClient } from 'redis';

const redis =  await createClient({ url: process.env.REDIS_URL }).connect();
// Example helpers
export const setFolderManifest = async (folderId: string, manifest: any) => {
  await redis.set(`folder:${folderId}:manifest`, JSON.stringify(manifest));
};

export const getFolderManifest = async (folderId: string) => {
  const data = await redis.get<string>(`folder:${folderId}:manifest`);
  return data ? JSON.parse(data) : null;
};
