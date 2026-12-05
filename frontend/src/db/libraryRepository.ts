import { db, type TrackRecord } from './schema'

async function findTrackByYoutubeId(youtubeId: string): Promise<TrackRecord | undefined> {
  return db.tracks.where('youtubeId').equals(youtubeId).first()
}

export async function findDuplicateTracks(youtubeIds: string[]): Promise<TrackRecord[]> {
  const results = await Promise.all(youtubeIds.map((id) => findTrackByYoutubeId(id)))
  return results.filter((track): track is TrackRecord => Boolean(track))
}

export async function addTrack(track: TrackRecord): Promise<void> {
  await db.tracks.put(track)
}

export async function addDownloadHistory(entry: {
  id: string
  jobId: string
  trackId: string
  status: string
  completedAt: string
  error: string | null
}): Promise<void> {
  await db.downloadHistory.put(entry)
}

export async function getSetting(key: string, fallback = ''): Promise<string> {
  const record = await db.settings.get(key)
  return record?.value ?? fallback
}

export async function setSetting(key: string, value: string): Promise<void> {
  await db.settings.put({ key, value })
}

export async function exportLibrary(): Promise<string> {
  const tracks = await db.tracks.toArray()
  return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), tracks }, null, 2)
}

export async function importLibrary(json: string): Promise<number> {
  const parsed = JSON.parse(json) as { tracks?: TrackRecord[] }
  const tracks = parsed.tracks ?? []
  await db.tracks.bulkPut(tracks)
  return tracks.length
}
