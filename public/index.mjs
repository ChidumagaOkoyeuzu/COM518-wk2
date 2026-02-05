document.getElementById('search').addEventListener('click', async()=> {

    const artist = document.getElementById('theArtist').value;
    try {

        const response = await fetch(`/artists/${artist}`)


        const songs = await response.json();


        let html = "";
        songs.forEach ( song => {
            html += `Artist: ${song.artist} Song: ${song.title} Price: ${song.price}<br />`;
        });
        document.getElementById('htresults').innerHTML = html;
       
    } catch(e) { 
        alert(e);
    }
});