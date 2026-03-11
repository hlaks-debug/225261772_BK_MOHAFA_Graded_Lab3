document.getElementById("Execute").addEventListener("click", runProgram);

function runProgram(){
    let sentence = document.getElementById("sentence").value;

    sentence = sentence.replace(/[^a-zA-Z0-9 ]/g, "");

    let words = sentence.split(" ");

    let count = 0;
    let output = "";

    for(let i = 0; i < words.length; i++){

        if(words[i] !== ""){ 
            count++;
            output += "<u>" + words[i] + "</u> ";
        }

    }

    document.getElementById("sent-count").value = count;
    document.getElementById("words").innerHTML = output;
}

