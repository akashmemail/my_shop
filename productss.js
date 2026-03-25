const params = new URLSearchParams(window.location.search);
console.log(params);
const like = params.get("id");
console.log(like);

async function lodeddata() {
  try {
    const responce = await fetch("https://dummyjson.com/products?limit=100");
    const datass = await responce.json();
    console.log(datass);

    const displaydata = document.getElementById("lodeddata");
    const product = datass.products.find((item) => item.id === Number(like));
    displaydata.innerHTML = `
    <div class="containers" id="lodeddata">
      <div class="cards">
        <img src="${product.thumbnail}" alt="" />
        <h2>${product.title}</h2>
        <h2>price : ${product.price}<i class="fa-solid fa-dollar-sign"></i></h2>
        <h2>rating:⭐⭐⭐⭐${product.rating}</h2>
           <h2>category:${product.category}</h2>
              <h2>discountPercentage:${product.discountPercentage}</h2>
                 <h2>Stock:${product.stock}</h2>
                    <h2>Brand:${product.brand}</h2>
                       <h2>Weight:${product.weight}</h2>
                          <h2 class="des">${product.description}</h2>
                       
      </div>
    </div>
    
    `;
  } catch (error) {
    console.log(error);
  }
}
lodeddata();
