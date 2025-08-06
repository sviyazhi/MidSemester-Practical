const language = "chichewa"; 

function greetUser(lang) {
    switch (lang.toLowerCase()) {
        case "chichewa":
            console.log("Muli bwanji");
            break;
        case "yao":
            console.log("Muli uli");
            break;
        default:
            console.log("Muli wuli");
    }
}

greetUser(lang);


//
if (language.toLowerCase() === "chichewa") {
    console.log("Muli bwanji");
} else if (language.toLowerCase() === "tumbuka") {
    console.log("Monile");
} 
 else {
    language.toLowerCase() === "yao";
     {
    console.log("Muli uli");}
}