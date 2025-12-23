const mybutton = document.getElementById("button");
const tableau = document.querySelector(".tableau");
const container = document.querySelector(".container1")
const result = document.getElementById("result");
const total = document.getElementById("total");
let id = 0;
let c = 0;
const ProductnameInput = document.querySelector(".Product_name") ;
const productpriceInput = document.querySelector(".Product_price");
const categorieInput = document.querySelector(".cc");
mybutton.addEventListener("click" , event => {
    event.preventDefault()
    
    let Product_name = ProductnameInput.value ;
    let product_price = productpriceInput.value;
    let categorie = categorieInput.value;
     
    console.log(Product_name)
    console.log(product_price)
    console.log(categorie)
    if(Product_name != "" && product_price != "" &&  categorie != ""){
        id++ 
        const tr = document.createElement("tr")
    
    const td1 = document.createElement("td")
    const td2= document.createElement("td")
    const td3 = document.createElement("td")
    const td4 = document.createElement("td")
    const td5 = document.createElement("td")
    const button1 = document.createElement("button")
    const button2 = document.createElement("button")
    button1.textContent = "edit"
    
    button2.textContent = "delete"
    
    td1.textContent = id
    td2.textContent = Product_name
    td3.textContent = product_price
    td4.textContent = categorie
    button1.addEventListener("click", () => edit(tr,td2,td3,td4))
    //td5.innerHTML = `<button onclick="edit()"> Edit </button> <button onclick="delete()"> Delete </button> `
    button2.addEventListener("click", () => deletes(tr))
    
    
    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(td3)
    tr.appendChild(td4)
    tr.appendChild(td5)
    td5.appendChild(button1)
    td5.appendChild(button2)
    tableau.appendChild(tr)
    result.textContent = "The Prodact added With Success"
    c++
    total.textContent = `Total Products : ${c}`
    ProductnameInput.value = ""
    productpriceInput.value = ""
    categorieInput.value = ""
    }
    else {
        result.textContent = "You didint type any thing"
    }
    
})
const modified_name = document.querySelector(".modified_name");
const modified_price = document.querySelector(".modified_price");
const modifie = document.querySelector(".modifie")
const modified_categoris = document.querySelector(".tcc");
const button_edit = document.getElementById("edit_data")
function edit(tr,td2,td3,td4){
    //let name = window.prompt("enter new product name")
    //let price = window.prompt("price")
    //let categorie = window.prompt("enter ca")
    //td2.textContent = name
    //td3.textContent = price
    //td4.textContent = categorie
    modifie.style.display = ""
    modified_name.value = td2.textContent
   modified_price.value = td3.textContent
   modified_categoris.value = td4.textContent
    button_edit.addEventListener("click", event => {
        td2.textContent = modified_name.value
        td3.textContent = modified_price.value
        td4.textContent = modified_categoris.value
        modifie.style.display = "none"
    })

}
function deletes(tr){
    tr.remove()
    c--
    id--
    total.textContent = `Total Products : ${c}`
}
const dark_mode = document.getElementById("dark_mode");
const h2 = document.getElementById("h2")
let f = false
dark_mode.addEventListener("click", event => {
        if(f == false){
        document.body.style.backgroundColor = "black"
        h2.style.color = "white"
        f = true
        dark_mode.textContent = "white"
        }
        else {
            document.body.style.backgroundColor = "white"
            f = false
            dark_mode.textContent = "black"
        }
})