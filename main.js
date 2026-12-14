const productDiv=document.getElementById('product')
const products=[
    {title:'Kaktus Plants',idr:85000, image:'./img/flowers.5.svg'},
    {title:'Kandak Plants', idr:105000,image:'./img/flowers.1.svg'},
    {title:'Kecubung Plants', idr:85000,image:'./img/flowers.2.svg'},
    {title:'Kecubung Plants',idr:85000,image:'./img/flowers.3.svg'},
    {title:'Kecubung Plants',idr:85000,image:'./img/flowers.4.svg'},
]
products.forEach((item) => {
    productDiv.innerHTML+=`
    <div class="item">
    <img src="${item.image}" alt="">
    <h1>"${item.title}"</h1>
    <p>idr:${item.idr}</p>
    </div>`
})
    
