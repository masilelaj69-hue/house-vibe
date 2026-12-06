const MUSICBRAINZ_URL = "https://musicbrainz.org/ws/2";
const ITUNES_URL = "https://itunes.apple.com/search";

/**
 * Search MusicBrainz for music artists.
 */
export async function searchMusicBrainz(artist) {
    const url = `${MUSICBRAINZ_URL}/artist/?query=${encodeURIComponent(artist)}&fmt=json&limit=5`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("MusicBrainz search failed.");
    }

    const data = await response.json();

    return (data.artists || []).map((item) => ({
        name: item.name,
        country: item.country || "Not available",
        type: item.type || "Artist",
        source: "MusicBrainz"
    }));
}

/**
 * Search Apple's iTunes music catalogue.
 */
export async function searchITunes(artist) {
    const url = `${ITUNES_URL}?term=${encodeURIComponent(artist)}&entity=musicArtist&limit=5`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("iTunes search failed.");
    }

    const data = await response.json();

    return (data.results || []).map((item) => ({
        name: item.artistName,
        genre: item.primaryGenreName || "Music",
        source: "iTunes"
    }));
}