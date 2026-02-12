interface Song {
	title: string;
	artist: string;
	price: number;
	year: number;
	id:number
}

document.getElementById('search')!.addEventListener('click', async()=> {

    const artist = (document.getElementById('theArtist') as HTMLInputElement).value;
    try {

        const response = await fetch(`/artists/${artist}`)
        const songs = await response.json();
		
		const result = document.getElementById('htresults')!;
		
		 songs.forEach ( (song:Song) => {
				const p = document.createElement("p")
		   
			    p.innerHTML= `Artist: ${song.artist} Song: ${song.title} Price: ${song.price}<br />`;
				
				const button = document.createElement("button");
				const textNode = document.createTextNode("Buy!");
				
				button.addEventListener ("click", async(e: Event) => { 
	
				    const response = await fetch(`/song/buy/${song.id}`,{
					    method: 'POST',
						headers: {
								'Content-Type' : 'application/json'
						},
						body: JSON.stringify(song)
					});
					alert(`You bought ${song.title}`);
				});
				
				
				button.appendChild(textNode);
				result.appendChild(p);
				p.appendChild(button);
				
         });
	

		  
		
		
 
       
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