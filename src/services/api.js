const BASE_URL = 'https://itunes.apple.com';

function art(url, size = 300) {
  if (!url) return '';
  return url.replace(/\/\d+x\d+bb\./, `/${size}x${size}bb.`);
}

function normalizeTrack(item) {
  return {
    id: String(item.trackId ?? item.collectionId ?? Math.random()),
    title: item.trackName ?? item.collectionName ?? 'Sem título',
    artist: item.artistName ?? 'Artista desconhecido',
    album: item.collectionName ?? '',
    artwork: art(item.artworkUrl100),
    preview: item.previewUrl ?? '',
    genre: item.primaryGenreName ?? '',
    durationMs: item.trackTimeMillis ?? 0,
    collectionId: item.collectionId ? String(item.collectionId) : null,
  };
}

async function request(path, params) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE_URL}${path}?${query}`);
  if (!res.ok) throw new Error(`iTunes API ${res.status}`);
  const data = await res.json();
  return data.results ?? [];
}

export const musicApi = {
  async search(term, entity = 'song', limit = 25) {
    const results = await request('/search', {
      term,
      entity,
      limit: String(limit),
      media: 'music',
    });
    return results.map(normalizeTrack);
  },

  async searchSongs(term, limit = 25) {
    return this.search(term, 'song', limit);
  },

  async searchAlbums(term, limit = 25) {
    return this.search(term, 'album', limit);
  },

  async lookupAlbum(collectionId) {
    const results = await request('/lookup', {
      id: String(collectionId),
      entity: 'song',
    });
    return results.map(normalizeTrack);
  },

  async featured() {
    const shelves = [
      { title: 'Pop em alta', term: 'pop hits' },
      { title: 'Clássicos do Rock', term: 'classic rock' },
      { title: 'Sertanejo', term: 'sertanejo' },
      { title: 'Eletrônica', term: 'electronic dance' },
      { title: 'Jazz & Blues', term: 'jazz blues' },
    ];
    const settled = await Promise.allSettled(
      shelves.map((s) => this.searchSongs(s.term, 12))
    );
    return shelves
      .map((shelf, i) => ({
        title: shelf.title,
        tracks:
          settled[i].status === 'fulfilled' ? settled[i].value : [],
      }))
      .filter((shelf) => shelf.tracks.length > 0);
  },
};