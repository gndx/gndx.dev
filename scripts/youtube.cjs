const fs = require('fs/promises');
const path = require('path');
if (require('node:fs').existsSync('.env')) process.loadEnvFile();

const API_KEY = process.env.API_KEY;
const CHANNEL_ID = process.env.CHANNEL_ID || 'UCw05fUBPwmpu-ehXFMqfdMw';

async function request(resource, params) {
  const url = new URL(resource, 'https://www.googleapis.com/youtube/v3/');
  url.search = new URLSearchParams(params);
  const response = await fetch(url, {
    headers: { 'X-Goog-Api-Key': API_KEY },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`YouTube HTTP ${response.status}`);
  return response.json();
}

const outputPath = path.join(__dirname, '..', 'src', 'config', 'youtube.json');

const searchParams = {
  channelId: CHANNEL_ID,
  order: 'date',
  part: 'snippet',
  maxResults: 15,
  type: 'video',
};

function parseDuration(duration) {
  if (!duration) {
    return Number.POSITIVE_INFINITY;
  }

  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

  if (!match) {
    return Number.POSITIVE_INFINITY;
  }

  const hours = parseInt(match[1] || 0, 10);
  const minutes = parseInt(match[2] || 0, 10);
  const seconds = parseInt(match[3] || 0, 10);

  return hours * 3600 + minutes * 60 + seconds;
}

async function fetchLatestVideos(load = request) {
  const searchData = await load('search', searchParams);
  const items = searchData.items ?? [];

  const videoIds = items.map((item) => item.id?.videoId).filter(Boolean);

  if (videoIds.length === 0) {
    return [];
  }

  const videoData = await load('videos', {
    part: 'snippet,contentDetails',
    id: videoIds.join(','),
  });

  const videos = videoData.items ?? [];

  return videos
    .filter((video) => {
      if (!video.id || !video.snippet?.title) return false;
      const liveStatus = video.snippet?.liveBroadcastContent;
      if (liveStatus && liveStatus !== 'none') {
        return false;
      }

      const durationSeconds = parseDuration(video.contentDetails?.duration);
      return Number.isFinite(durationSeconds) && durationSeconds >= 120 && durationSeconds <= 1200;
    })
    .sort((a, b) => new Date(b.snippet?.publishedAt || 0) - new Date(a.snippet?.publishedAt || 0))
    .slice(0, 5)
    .map((video) => ({
      title: video.snippet?.title,
      description: video.snippet?.description,
      channelId: video.snippet?.channelId,
      channelTitle: video.snippet?.channelTitle,
      videoId: video.id,
      thumbnails: video.snippet?.thumbnails,
      publishedAt: video.snippet?.publishedAt,
      duration: video.contentDetails?.duration,
    }));
}

async function main() {
  if (!API_KEY) {
    console.warn('API_KEY no definida, se usará youtube.json existente.');
    return;
  }

  try {
    const videos = await fetchLatestVideos();
    if (!videos.length) throw new Error('Sin videos válidos');
    await fs.writeFile(outputPath, JSON.stringify(videos, null, 2));
    console.log('Los datos se han guardado en youtube.json');
  } catch (error) {
    console.error('Error al obtener datos de YouTube:', error.message);
    try {
      await fs.access(outputPath);
      console.warn('Usando youtube.json existente como fallback.');
    } catch {
      await fs.writeFile(outputPath, JSON.stringify([], null, 2));
      console.warn('Se creó youtube.json vacío como fallback.');
    }
  }
}

if (require.main === module) main();
module.exports = { fetchLatestVideos };
