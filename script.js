
const url = "https://fakestoreapi.com/products"

let allproducts = []
const section = document.querySelector(".card-container")
const loader = document.getElementById("loader");
const searchinput = document.getElementById("searchvalue")

async function getdata() {

      try {

            loader.style.display = "block";


            const response = await fetch(url)
            const data = await response.json()

            allproducts = data
            renderproducts()

      }

      catch (error) {
            section.innerHTML = `<p style="color:red; font-size:18px;">404 Not Found</p>`;
      }
      loader.style.display = "none";
}

function renderproducts(products = allproducts) {

      section.innerHTML = " "
      for (let i = 0; i < products.length; i++) {

            const id = products[i].id
            const image = products[i].image
            const title = products[i].title.slice(0, 30)
            const category = products[i].category
            const rating = products[i].rating
            const description = products[i].description
            const price = Math.round(products[i].price)

            let card = document.createElement("div")
            card.classList.add("card");

            let imgparent = document.createElement("div")
            imgparent.classList.add("card-image")

            let content = document.createElement("div")
            content.classList.add("card-content")

            let img = document.createElement('img')
            img.classList.add("child-image")
            img.src = image
            imgparent.appendChild(img)

            const h2 = document.createElement('h4')
            h2.classList.add("title")
            h2.innerText = title
            content.appendChild(h2)

            const div = document.createElement('div')
            div.classList.add("card-content-child-div")
            content.appendChild(div)

            const pric = document.createElement('p')
            pric.classList.add("price")
            pric.innerText = "$ " + price
            div.appendChild(pric)

            const cartbtn = document.createElement('button')
            cartbtn.classList.add("card-button")
            cartbtn.innerText = "cart"
            div.appendChild(cartbtn)
            cartbtn.addEventListener("click", () => {
                  
                  addtocart(id)
            })

            card.appendChild(imgparent)
            card.appendChild(content)
            section.appendChild(card)
      }


}

function addtocart(id) {

      const product = allproducts.find(p => p.id === id);
      let quantity = 1
      let price = product.price
      let priceperitm = price

      const removeall = document.getElementById("Remove-all-btn")
      const cartbody = document.getElementById("cart-body")

      const exist = [...cartbody.querySelectorAll(".cart-item")].find(item=>
            item.dataset.id == id) ;

      if (exist) {
          const addbtn = exist.querySelector(".fa-plus").parentElement;
          addbtn.click();
          return;  
      }
      else {
            const cartitem = document.createElement("div")
      cartitem.classList.add("cart-item")
            cartitem.dataset.id = product.id
      const firstdiv = document.createElement("div")
      firstdiv.classList.add("firstdiv")
      const secdiv = document.createElement("div")
      secdiv.classList.add("secdiv")
      const thrdiv = document.createElement("div")
      thrdiv.classList.add("thrdiv")

      const cardimg = document.createElement("img")
      cardimg.classList.add("cart-img")
      cardimg.src = product.image
      firstdiv.appendChild(cardimg)

      const carttitle = document.createElement("p")

      let pricetag = document.createElement("p")
      pricetag.classList.add("pricetag") 
      pricetag.setAttribute("data-price", priceperitm);

      let quantitytag = document.createElement("p")

      carttitle.innerHTML = product.title.slice(0, 16)
      pricetag.innerHTML = "Price: $" + price.toFixed(2)
      quantitytag.innerHTML = "quantity: " + quantity


      secdiv.appendChild(carttitle)
      secdiv.appendChild(pricetag)
      secdiv.appendChild(quantitytag)

      const btnparent = document.createElement("div")
      btnparent.classList.add("btnparent")
      const add = document.createElement("button")
      const sub = document.createElement("button")
      const remove = document.createElement("button")

      add.innerHTML = `<i class="fa-solid fa-plus"></i>`;
      sub.innerHTML = `<i class="fa-solid fa-minus"></i>`;
      remove.innerHTML = ` <i class="fa-regular fa-trash-can"></i> `;

      btnparent.appendChild(add)
      btnparent.appendChild(sub)
      btnparent.appendChild(remove)
      thrdiv.appendChild(btnparent)

      cartitem.appendChild(firstdiv)
      cartitem.appendChild(secdiv)
      cartitem.appendChild(thrdiv)

      cartbody.appendChild(cartitem)

      

      function updateprice() {
            let totalprice = 0
            document.querySelectorAll(".pricetag").forEach((p) => {
                  totalprice += parseFloat(p.getAttribute("data-price"))
            })
            document.getElementById("total-price").innerText = "Total: $" + totalprice.toFixed(2);
      }


      updateprice()
      add.addEventListener("click", () => {
            if (quantity >= 1) {

                  quantity = quantity + 1
                  priceperitm = price * quantity
                  quantitytag.innerHTML = "quantity: " + quantity
                  pricetag.innerHTML = "Price: $" + priceperitm
                  pricetag.setAttribute("data-price", priceperitm);
                  updateprice()
            }
      })

      sub.addEventListener("click", () => {
            if (quantity > 1) {

                  quantity = quantity - 1
                  priceperitm = price * quantity

                  quantitytag.innerHTML = "quantity: " + quantity
                  pricetag.innerHTML = "Price: $" + priceperitm
                  pricetag.setAttribute("data-price", priceperitm);
        updateprice();
            }
      })
      remove.addEventListener("click", () => {
            cartbody.removeChild(cartitem)
            updateprice()
      })

      removeall.addEventListener("click", () => {
            cartbody.removeChild(cartitem)
            updateprice()
      })
      }
}

function searchprod() {

      const input = searchinput.value.toLowerCase().slice(0, 30)

      let result = allproducts.filter((products) => {
            return products.title.toLowerCase().includes(input)
      })
      if (result.length > 0) {
            renderproducts(result)
      }
      else {
            console.log("not found");
      }
}
searchinput.addEventListener("input", searchprod)


function category() {
      const setcategories = document.getElementById("category");
      setcategories.innerHTML = "";

      const allOption = document.createElement("option");
      allOption.value = "";
      allOption.textContent = "All";
      setcategories.appendChild(allOption);

      let uniquecategories = [...new Set(allproducts.map(p => p.category))];

      uniquecategories.forEach(cat => {
            const option = document.createElement("option");
            option.value = cat;
            option.textContent = cat;
            setcategories.appendChild(option);
      });

      setcategories.addEventListener("change", function () {
            const selectedCategory = this.value;
            if (selectedCategory) {
                  const filtered = allproducts.filter(p => p.category === selectedCategory);
                  renderproducts(filtered);
            } else {
                  renderproducts(allproducts);
            }
      });
}


function toggle() {
      document.body.classList.toggle("dark-mode")
      const nav = document.querySelector("nav")
      nav.classList.toggle("dark-mode")
      const cards = document.querySelectorAll(".card")
      cards.forEach(card => card.classList.toggle("dark-mode"));

      const i = document.querySelector(".toogle-icon")

      if (i.classList.contains("fa-toggle-off")) {
            i.classList.remove("fa-toggle-off")
            i.classList.add("fa-toggle-on")
            
      }
      else {
            i.classList.remove("fa-toggle-on")
            i.classList.add("fa-toggle-off")
      }
}





function carttoggle() {
  const cart = document.getElementById("cart");
  cart.classList.toggle("close-cart");
}




getdata()
