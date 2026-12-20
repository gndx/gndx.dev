import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchLatestVideos } from '../scripts/youtube.cjs';

test('YouTube keeps recorded videos between two and twenty minutes', async () => {
  const items = ['PT1M59S', 'PT2M', 'PT20M', 'PT20M1S', 'PT10M'].map((duration, index) => ({
    id: String(index),
    snippet: {
      title: 'Video ' + index,
      publishedAt: '2026-01-0' + (index + 1),
      liveBroadcastContent: index === 4 ? 'live' : 'none'
    },
    contentDetails: { duration }
  }));
  const videos = await fetchLatestVideos(async (resource, params) => {
    if (resource === 'search') return { items: items.map(({ id }) => ({ id: { videoId: id } })) };
    assert.equal(resource, 'videos');
    assert.equal(params.id, '0,1,2,3,4');
    return { items };
  });
  assert.deepEqual(videos.map(video => video.videoId), ['2', '1']);
});

test('Empty YouTube results do not trigger a details request', async () => {
  assert.deepEqual(await fetchLatestVideos(async resource => {
    assert.equal(resource, 'search');
    return { items: [] };
  }), []);
});
