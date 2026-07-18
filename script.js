async function updateSong() {

    try {

        const response = await fetch("song.txt?" + Date.now(), {
            cache: "no-store"
        });

        const text = (await response.text()).trim();

        if (text.length > 0) {

            const parts = text.split(" - ");

            if (parts.length >= 2) {

                document.getElementById("artist").textContent = parts[0];

                document.getElementById("title").textContent =
                    parts.slice(1).join(" - ");

            } else {

                document.getElementById("title").textContent = text;
                document.getElementById("artist").textContent = "";

            }
        }

        document.getElementById("cover").src =
            "cover.png?" + Date.now();

    }

    catch (err) {
        console.log(err);
    }

}

setInterval(updateSong, 500);

updateSong();