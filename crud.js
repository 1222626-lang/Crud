let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let submit = document.getElementById("submit");
let count = document.getElementById("count");
let category = document.getElementById("category");
let title = document.getElementById("title");
let temp;
function getTotal() {
    // نحول القيم لأرقام
    let priceValue = parseFloat(price.value) || 0;
    let taxesValue = parseFloat(taxes.value) || 0;
    let adsValue = parseFloat(ads.value) || 0;
    let discountValue = parseFloat(discount.value) || 0;

    if (price.value !== "") {
        let result = priceValue + taxesValue + adsValue - discountValue; 
        total.innerHTML = result;
        total.style.background = '#040'; // أخضر
        total.style.color = '#fff';
    } else {
        total.style.background = 'rgb(134, 16, 16)'; // أحمر
        total.innerHTML = '';
    }
}
    

let dataPro;
if(localStorage.product !=null)
{
    dataPro=JSON.parse(localStorage.product);
}
else{
    dataPro = [];
}
let mood='creat';
submit.onclick = function () {
    let NewPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),

    }
    if(NewPro.count>100){
    }
    if(title.value!='' && price.value!='' && category.value!=''&& NewPro.count<100)
    {
    if(mood==='creat'){
    if(NewPro.count>1)
    {
    for(let i =0;i<NewPro.count;i++)
    {
    dataPro.push(NewPro);
    }}
    else{
            dataPro.push(NewPro);
    }}
    else{
        dataPro[temp]=NewPro;
        mood='creat';
        submit.innerHTML='Creat';
        count.style.display='block';
    }
        clearData()

    }
    localStorage.setItem('product',JSON.stringify(dataPro));
    showData()
}

function clearData(){
    title.value='';
    price.value='';
    taxes.value='';
    discount.value='';
    ads.value='';
    count.value='';
    category.value='';
    total.innerHTML='';
}
function showData(){
    getTotal()
    let table='';
    for(let i=0;i<dataPro.length;i++){
        table+=`
           <tr>
                        <td>${i+1}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td><button id="update" onclick=updateData(${i})>update</button></td>
                        <td><button id="delete" onclick=deleteDate(${i})>delete</button></td>
                    </tr>`
        
    }
    document.getElementById("tbody").innerHTML=table;
        let btndelete=document.getElementById('deleteAll');
    
        if(dataPro.length>0){
            btndelete.innerHTML=`<button onclick="deleteAll()">deleteAll(${dataPro.length})</button>`
        }
        else{
            btndelete.innerHTML='';
        }
}
showData()

function deleteDate(i){
    dataPro.splice(i,1)
    localStorage.product=JSON.stringify(dataPro)
    showData()
}
function deleteAll(){
    localStorage.clear()
    dataPro.splice(0)
        showData()
}
function updateData(i){
                        title.value=dataPro[i].title;
                        price.value=dataPro[i].price;
                        taxes.value=dataPro[i].taxes;
                        ads.value=dataPro[i].ads;
                        discount.value=dataPro[i].discount;
                        getTotal()
                        //total.innerHTML=dataPro[i].total;
                         count.style.display='none';    
                        category.value=dataPro[i].category;
                       submit.innerHTML='Update';
                       mood='update';
                       temp=i;
                       scroll({
                        top:0,
                        behavior:'smooth',
                        
                       })

}
let searchMood='title'
function getSearch(id){
let search = document.getElementById('search');
if(id =='searchTitle'){
    searchMood='title';
    search.placeholder='Search By Title'
}
else{
    searchMood='category';    
    search.placeholder='Search By Category'
}
search.focus()
search.value=''
showData()

}
function searchData(value){
let table='';
    if(searchMood=='title')
    {
        for(let i =0;i<dataPro.length;i++)
        {
            if(dataPro[i].title.includes(value.toLowerCase()))
            {
                table+=`
                     <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td><button id="update" onclick=updateData(${i})>update</button></td>
                        <td><button id="delete" onclick=deleteDate(${i})>delete</button></td>
                    </tr>`
            }

        }
    }
    else{
        for(let i =0;i<dataPro.length;i++)
        {
            if(dataPro[i].category.includes(value.toLowerCase()))
            {
                table+=`
           <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td><button id="update" onclick=updateData(${i})>update</button></td>
                        <td><button id="delete" onclick=deleteDate(${i})>delete</button></td>
                    </tr>`
            }

        }

    }
    document.getElementById("tbody").innerHTML=table;

}