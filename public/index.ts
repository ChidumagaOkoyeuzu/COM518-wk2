interface Song {
	title: string;
	artist: string;
	price: number;
	year: number;
}

document.getElementById('search')!.addEventListener('click', async()=> {

    const artist = (document.getElementById('theArtist') as HTMLInputElement).value;
    try {

        const response = await fetch(`/artists/${artist}`)


        const songs = await response.json();


        let html = "";
        songs.forEach ( (song:Song) => {
            html += `Artist: ${song.artist} Song: ${song.title} Price: ${song.price}<br />`;
        });
        document.getElementById('htresults')!.innerHTML = html;
       
    } catch(e) { 
        alert(e);
    }
});

document.getElementById('addasong')!.addEventListener('click', async()=> {

	const song = {
		artist: (document.getElementById('adsa') as HTMLInputElement).value,
		title: (document.getElementById('addsong') as HTMLInputElement).value,
        year: Number((document.getElementById('yearads') as HTMLInputElement).value),
        downloads: Number((document.getElementById('downadds') as HTMLInputElement).value),
        price: Number((document.getElementById('paddsong') as HTMLInputElement).value),
        quantity: Number((document.getElementById('qaddsong') as HTMLInputElement).value)
    };
	
    try {

        const response = await fetch(`/song/create`,{
			   method: 'POST',
				headers: {
						'Content-Type' : 'application/json'
				},
			body: JSON.stringify(song)
			});
		


		const result = await response.json();
		alert(`Song added with ID ${result.id}`);

      
    } catch(e) { 
        alert(e);
    }
});