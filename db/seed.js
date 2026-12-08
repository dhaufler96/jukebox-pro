import db from "#db/client";
import { createUser } from "#db/queries/users";
import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";

await db.connect();
const first = await createUser("user1", "password123");
const second = await createUser("user2", "password123");
const playlists = [];
const tracks = [];
for (let i = 1; i <= 20; i++) {
  playlists.push(await createPlaylist("Playlist " + i, "Playlist description", i <= 10 ? first.id : second.id));
  tracks.push(await createTrack("Track " + i, i * 50000));
}
for (let i = 0; i < 5; i++) {
  await createPlaylistTrack(playlists[0].id, tracks[i].id);
  await createPlaylistTrack(playlists[10].id, tracks[i + 5].id);
}
await db.end();
console.log("Database seeded.");
