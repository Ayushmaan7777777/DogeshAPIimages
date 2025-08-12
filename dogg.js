let b = document.getElementsByTagName("button")[0];
let c= document.getElementsByTagName("img")[0];
let gallery = document.getElementById("image-gallery");
let arr=[];
 b.addEventListener("click" , async () =>{
    try{
    let url = await axios.get("https://dog.ceo/api/breeds/image/random");
    let w= url.data.message;
    arr.push(w);
     c.setAttribute("src", w);
      let newImg = document.createElement("img");
        newImg.setAttribute("src", w);
        newImg.style.width = "250px";
        newImg.style.height= "250px";
        newImg.style.margin = "2px";
        gallery.appendChild(newImg);
    console.log("show image");
    } 
    catch{
        console.log("error");
    }
});
