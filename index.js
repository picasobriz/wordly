// method used .getElementBytId()
//user input
const searchForm = document.getElementById("search-form");
const SearchInput = document.getElementById("search-input");
// selecting the result container 
//to replace place holder text with the results
const resultsContainer = document.getElementById("resultscontainer");

//event listner for user click
searchForm.addEventListener("submit", (event) => {

    //preventing default state of html
    event.preventDefault();

    // searchInput.value gets the text input by the user 
    //.trim shaves off accidental spacing
    const word = SearchInput.value.trim(); 
    //if the user has submitted a word we 
    //console.log it for debbuging  
    if (word){
        console.log(`user searched for : ${word}`);
        // function fetch word to call the aoi
        fetchWord(word);

        //else if the user submitted nothing or spaces 
        // console.log th check worked 
    } else {
        console.log('empty search submitted');
    }
});



//fetching data from the api
// arrow function that fetches thr meaning of the word from the api
const fetchWord = (word) => {
    
//resu
    resultsContainer.innerHTML = '<p class="hereyougo">searching...</p>';

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    console.log("fetching data");

    fetch(url)
        .then(response => {
            
            if (!response.ok) throw new Error("word not found ");
            return response.json();
        }) 
        .then(data => {
            console.log("successfully found:", data);
            displayData(data[0]);
        })
        .catch(error => {
            console.log('word not found:', error.message);
            //inner html is used to display the error message in the html
            resultsContainer.innerHTML = `<p class="hereyougo" style="color: red;">word not found "${word}".</p>`;
        });
};

//parsind and display of data
const displayData = (data) => {
    // Fixed spelling to resultsContainer
    resultsContainer.innerHTML = "";

    // quick search for voice pronounciation
    let audioUrl = "";
    for (const p of data.phonetics) {
        if (p.audio) {
            audioUrl = p.audio;
            break;
        }
    }
    
    let html = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
            <div>
                <h2>${data.word}</h2>
                <p style="color: rgb(107, 63, 5);">${data.phonetic || ""}</p>
            </div>
    `;

    // Only render audio button if audioUrl exists
    if (audioUrl) {
        html += `<button class="play-btn" onclick="new Audio('${audioUrl}').play()">🔊 Play</button>`;
    }
    html += `</div>`;

    // For...of loop to parse and display definitions and synonyms
    for (const meaning of data.meanings) {
        // Safe check for synonyms: slice to show maximum of 3, or fallback text
        const synonymText = meaning.synonyms.length > 0 
            ? meaning.synonyms.slice(0, 3).join(", ") 
            : "none found";

        html += `
            <div class="meaning-card">
                <p class="part-of-speech">${meaning.partOfSpeech}</p>
                <p class="definition-item">${meaning.definitions[0].definition}</p>
                <p class="synonym-list" style="margin-top: 5px; font-size: 0.85rem;">
                    <strong>Synonyms:</strong> ${synonymText}
                </p>
            </div>
        `;
    }

    // Fixed spelling to resultsContainer
    resultsContainer.innerHTML = html;
}; // Fixed: Closed the displayData function at the very end of the file so all display code runs inside it






