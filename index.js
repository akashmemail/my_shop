const product = document.getElementById("productitem");
async function loded() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=100");
    const data = await res.json();
    console.log(data);
    data.products.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add = "card";
      card.innerHTML = `
         <div class="container" id="productitem">
         <div class="card">
        <img src="${item.thumbnail}" alt="" />
        <h2>${item.title}</h2>
        <h2>Price :${item.price} <i class="fa-solid fa-dollar-sign"></i></h2>
        <h2>rating : <i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i>${item.rating}</h2>

        <a href="productss.html?id=${item.id}"> view details </a>
    </div>
        </div>
        `;
      product.appendChild(card);
    });
  } catch (error) {
    console.log(error);
  }
}
loded();
