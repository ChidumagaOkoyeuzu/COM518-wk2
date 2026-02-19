"use strict";
document.getElementById('search').addEventListener('click', async () => {
    const artist = document.getElementById('theArtist').value;
    try {
        const response = await fetch(`/artists/${artist}`);
        const songs = await response.json();
        const result = document.getElementById('htresults');
		result.innerHTML = "";
        songs.forEach((song) => {
            const p = document.createElement("p");
            p.innerHTML = `Artist: ${song.artist} Song: ${song.title} Price: ${song.price}<br />`;
            const button = document.createElement("button");
            const textNode = document.createTextNode("Buy!");
            button.addEventListener("click", async (e) => {
                const response = await fetch(`/song/buy/${song.id}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(song)
                });
                alert(`You bought ${song.title}`);
            });
            button.appendChild(textNode);
            result.appendChild(p);
            p.appendChild(button);
			result.appendChild(button);
        });
    }
    catch (e) {
        alert(e);
    }
});
document.getElementById('addasong').addEventListener('click', async () => {
    const song = {
        artist: document.getElementById('adsa').value,
        title: document.getElementById('addsong').value,
        year: Number(document.getElementById('yearads').value),
        downloads: Number(document.getElementById('downadds').value),
        price: Number(document.getElementById('paddsong').value),
        quantity: Number(document.getElementById('qaddsong').value)
    };
    try {
        const response = await fetch(`/song/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(song)
        });
        const result = await response.json();
        alert(`Song added with ID ${result.id}`);
    }
    catch (e) {
        alert(e);
    }
});
