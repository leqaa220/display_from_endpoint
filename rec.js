const list = document.querySelector(".list");
    let mydata;

    fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        console.log("Data = ", data); 
        mydata = data;
        displayData(mydata);
    });

    function displayData(data){
        data.forEach(element => {
        list.innerHTML+= `<h1>${element.title}</h1>`;
    });
    }