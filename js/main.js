import {
    searchMusicBrainz,
    searchITunes
} from "./api.js";

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Footer year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Artist discovery
const searchForm = document.getElementById("artist-search-form");
const searchInput = document.getElementById("artist-search");
const searchStatus = document.getElementById("search-status");
const artistResults = document.getElementById("artist-results");

function createArtistCard(artist, source) {
    const card = document.createElement("article");
    card.className = "artist-card";

    const heading = document.createElement("h3");
    heading.textContent = artist.name || "Unknown artist";

    const details = document.createElement("p");

    if (source === "MusicBrainz") {
        details.textContent =
            `Country: ${artist.country || "Not available"} | Type: ${artist.type || "Artist"}`;
    } else {
        details.textContent =
            `Genre: ${artist.genre || "Not available"}`;
    }

    const sourceLabel = document.createElement("small");
    sourceLabel.textContent = `Source: ${source}`;

    card.append(heading, details, sourceLabel);

    return card;
}

if (searchForm && searchInput && searchStatus && artistResults) {
    searchForm.addEventListener("submit", async (event) => {
        // Stop the form from refreshing the page
        event.preventDefault();

        const artistName = searchInput.value.trim();

        if (artistName.length < 2) {
            searchStatus.textContent =
                "Please enter at least two characters.";
            return;
        }

        searchStatus.textContent = "Searching for artists...";
        artistResults.replaceChildren();

        const searchButton = searchForm.querySelector(
            'button[type="submit"]'
        );

        if (searchButton) {
            searchButton.disabled = true;
            searchButton.textContent = "Searching...";
        }

        try {
            const musicBrainzResults =
                await searchMusicBrainz(artistName);

            const itunesResults =
                await searchITunes(artistName);

            if (
                musicBrainzResults.length === 0 &&
                itunesResults.length === 0
            ) {
                searchStatus.textContent =
                    "No artists found. Try another name.";
                return;
            }

            const heading = document.createElement("h2");
            heading.textContent = "Artist Search Results";
            artistResults.appendChild(heading);

            musicBrainzResults.forEach((artist) => {
                artistResults.appendChild(
                    createArtistCard(artist, "MusicBrainz")
                );
            });

            itunesResults.forEach((artist) => {
                artistResults.appendChild(
                    createArtistCard(artist, "iTunes")
                );
            });

            searchStatus.textContent =
                `Found ${musicBrainzResults.length + itunesResults.length} results.`;

        } catch (error) {
            console.error("Artist search error:", error);

            searchStatus.textContent =
                "Sorry, the search failed. Please try again.";
        } finally {
            if (searchButton) {
                searchButton.disabled = false;
                searchButton.textContent = "Search";
            }
        }
    });
}

console.log("House Vibe is ready!");