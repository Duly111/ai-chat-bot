const apiKey = 'AIzaSyA7yTsYi5ebSEGuH10cr5W2fqMLOY8GXtQ';
const input = document.getElementById("user");
const button = document.querySelector(".input-area button");
const chat = document.querySelector(".chat");


async function sendMessage(){

    const value = input.value.trim(); 
    if(value === '') return;
    else if (value){
        const userMsg = document.createElement("div");
        userMsg.classList.add("user");
        userMsg.innerHTML = `<p>${value}</p>`;
        chat.appendChild(userMsg);
        chat.scrollTop = chat.scrollHeight;

        input.value = ""; 
    }

    const payload ={
        contents: [
            {
                role:'user',
                parts: [
                    {text: value},
                ],
            }
        ]
    };

    try{
        
        const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+apiKey,
            {
                method:"POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload)
            }
        );


        const data = await response.json();
        const content = data['candidates'][0]['content']['parts'][0]['text'];
        console.log(content);

        const modelMsg = document.createElement("div");
        modelMsg.classList.add("model");
        modelMsg.innerHTML = `<p>${content}</p>`;
        chat.appendChild(modelMsg);
        chat.scrollTop = chat.scrollHeight;
    } catch (err){
        console.error("Error: ", err);
    }
            
}

 input.addEventListener("keydown",(e) =>{
    if(e.key === "Enter"){
        sendMessage();
    }
});

button.addEventListener("click", () => sendMessage());
