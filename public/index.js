"use strict";
document.getElementById('search').addEventListener('click', async () => {
    const artist = document.getElementById('theArtist').value;
    try {
        const response = await fetch(`/artists/${artist}`);
        const songs = await response.json();
        let html = "";
        songs.forEach((song) => {
            html += `Artist: ${song.artist} Song: ${song.title} Price: ${song.price}<br />`;
        });
        document.getElementById('htresults').innerHTML = html;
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
