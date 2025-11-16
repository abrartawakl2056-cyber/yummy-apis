"use strict";

let meals = [];
let mealNames = []; 
const Container = document.querySelector('.row');

function mealToObject(meal){
    let ingredients = [];
    let measurment = [];

    for (let i = 1; i <= 20; i++) {
        let ing = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (ing && ing.trim() !== "") {
            ingredients.push(ing);
            measurment.push(measure || "");
        }
    }

    return {
        name: meal.strMeal,
        img: meal.strMealThumb,
        id: meal.idMeal,
        instructions: meal.strInstructions,
        area: meal.strArea,
        category: meal.strCategory,
        ingredients: ingredients,
        source: meal.strSource,
        youtube: meal.strYoutube,
        measurments: measurment
    };
}

async function getMeals (){
    try{
       const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
       const data = await response.json();

       if (data && data.meals) {
           meals = data.meals.map(mealToObject);

          
           mealNames = meals.map(m => m.name);
           console.log("mealNames:", mealNames);
       } else {
           meals = [];
           mealNames = [];
       }

    } catch(err){
       console.log('error fetching meals', err);
    }

    displayData(); 
}
function displayData(dataArray){
    const list = Array.isArray(dataArray) ? dataArray : meals;
    const containerParent = document.querySelector('.container');

   

    let cartonaa = '';
    for(let i=0 ; i<list.length ; i++){
        const item = list[i];
        cartonaa += `
        <div class="col-sm-12 col-md-6 col-lg-3 text-white">
            <div class="card" style="width: 19rem; position-relative" data-id="${item.id}">
                <img src="${item.img}" class="card-img-top card-img-bottom" alt="meals">
                <div class="overlay position-absolute start-0 end-0 bottom-0">
                    <h5>${item.name}</h5>
                </div>
            </div>
        </div>`;
    }

    
    let rowDiv = containerParent.querySelector('.row');
    if (!rowDiv) {
        rowDiv = document.createElement('div');
        rowDiv.classList.add('row', 'g-4');
        containerParent.appendChild(rowDiv);
    }
    rowDiv.innerHTML = cartonaa;

   
    rowDiv.classList.remove('d-none');
    const searchInfo = document.querySelector('.search-info');
   
}


document.querySelector('.row').addEventListener('click', function(e) {
    let card = e.target.closest('.card');
    if (card) {
        let mealID = card.getAttribute("data-id");
       
        let meal = meals.find(m => m.id === mealID);
        if (!meal) return;

        let combinedList = meal.ingredients.map((ing, i) => {
            let measure = meal.measurments[i] || "";
            return `<li class="alert alert-info m-2 p-1">${measure} ${ing}</li>`;
        }).join("");

        Container.classList.add('d-none');

        document.querySelector('.container').innerHTML = `
         <div class="meal-info text-white">
           <div class="row">
             <div class="col-sm-12 col-lg-6 image-width">
               <div class="image-meal-info">
                 <img src="${meal.img}" alt="">
                 <h4>${meal.name}</h4>
               </div>
             </div>
             <div class="col-sm-12 col-lg-6 ms-4">
               <h2>Instructions</h2>
               <p>${meal.instructions}</p>
               <h3>Area : ${meal.area}</h3>
               <h3>Category : ${meal.category}</h3>
               <h3>Recipes :</h3>
               <ul>${combinedList}</ul>
               <h3>Tags :</h3>
               <a href="${meal.source}" target="_blank" class="btn btn-success">Source</a>
               <a href="${meal.youtube}" target="_blank" class="btn btn-danger">YouTube</a>
             </div>
           </div>
         </div>`;
    }
});


const menuBtn = document.querySelector('.menu-btn');
if (menuBtn) {
  menuBtn.addEventListener('click', function (){
      document.querySelector('.sidebar').classList.toggle('open');
      document.querySelector('.menu').classList.toggle('d-none');
      document.querySelector('.men').classList.toggle('d-none');
      document.querySelector('.close').classList.toggle('d-none');
  });
}

const li1 = document.querySelector('#li1');
if (li1) {
  li1.addEventListener('click', function(){
      Container.classList.add('d-none');
      document.querySelector('.search-info').classList.remove('d-none');
      document.querySelector('.category').classList.add('d-none');
      document.querySelector('.area').classList.add('d-none');
    document.querySelector('.meals-image').classList.remove('d-none');
    document.querySelector('form.form').classList.add('d-none');
    document.querySelector('.ingrediant').classList.add('d-none');

  });
}


let searchName = document.querySelector('#exampleInputEmail1'); 
let searchLetter = document.querySelector('#exampleInputPassword1'); 

function searchByName(){
    const q = searchName.value.trim().toLowerCase();
    if (!q) {
        displayData(meals);
        return;
    }
    const searchResult = meals.filter(m => m.name.toLowerCase().includes(q));
    displayData(searchResult);
}

function searchByLetter(){
    const q = searchLetter.value.trim().toLowerCase();
    if (!q) {
        displayData(meals);
        return;
    }
    const searchResult = meals.filter(m => m.name.toLowerCase().startsWith(q));
    displayData(searchResult);
}


getMeals().then(() => {
    if (searchName) searchName.addEventListener('input', searchByName);
    if (searchLetter) searchLetter.addEventListener('input', searchByLetter);
});

let data2;
let categoryArray = [];
let catdisc = [];
let strCategoryDescription = [];


async function getCategory() {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
        data2 = await response.json();

        for (let i = 0; i < data2.categories.length; i++) {
            categoryArray.push(data2.categories[i].strCategoryThumb);
            catdisc.push(data2.categories[i].strCategory);
            strCategoryDescription.push(data2.categories[i].strCategoryDescription);
        }

    } catch (err) {
        console.error("Error fetching categories:", err);
    }
    displayCategory();
}


let carcategory = '';
function displayCategory() {
    for (let i = 0; i < categoryArray.length; i++) {
        carcategory += `
        <div class="col-sm-12 col-md-6 col-lg-3">
            <div class="image-category position-relative text-white" data-name="${catdisc[i]}">
                <img src="${categoryArray[i]}" alt="${catdisc[i]}" class="w-100">
                <div class="overlays position-absolute start-0 end-0 bottom-0 p-2 bg-dark bg-opacity-50">
                    <h2>${catdisc[i]}</h2>
                    <p>${strCategoryDescription[i]}</p>
                </div>
            </div>
        </div>`;
    }
    document.querySelector('.carcateg').innerHTML = carcategory;
}

getCategory();


document.querySelector('#li2').addEventListener('click', function() {
    document.querySelector('.category').classList.remove('d-none');
    document.querySelector('.meals-image').classList.add('d-none');
    document.querySelector('.search-info').classList.add('d-none');
    document.querySelector('form.form').classList.add('d-none');
    document.querySelector('.area').classList.add('d-none');
    document.querySelector('.ingrediant').classList.add('d-none');

});


function convertCategoryMeals(list) {
    return list.map(m => ({
        id: m.idMeal,
        name: m.strMeal,
        img: m.strMealThumb
    }));
}

document.querySelector('.carcateg').addEventListener('click', async function(e) {
    let selected = e.target.closest('.image-category');
    if (!selected) return;

    let categoryName = selected.getAttribute("data-name");
    console.log("Selected Category:", categoryName);

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);
        const data = await response.json();
        console.log(data);

        const mealsList = convertCategoryMeals(data.meals);

        displayData(mealsList);

        document.querySelector('.category').classList.add('d-none');
        document.querySelector('.meals-image').classList.remove('d-none');
        document.querySelector('.search-info').classList.add('d-none');
        document.querySelector('form.form').classList.add('d-none');

    } catch (err) {
        console.error("Error filtering category:", err);
    }
});

document.querySelector('#li4').addEventListener('click',function(){
    document.querySelector('form.form').classList.remove('d-none');
    document.querySelector('.meals-image').classList.add('d-none');
    document.querySelector('.search-info').classList.add('d-none');
    document.querySelector('.area').classList.add('d-none');
    document.querySelector('.ingrediant').classList.add('d-none');

})

let area=[];
var data3;

async function getArea (){
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
        data3 = await response.json();

        console.log(data3); 
        console.log(data3.meals[0].strArea);
        
        for (let i = 0; i < data3.meals.length; i++) {
            area.push(data3.meals[i].strArea);
        }

        console.log(area);

      
        displayArea();

    } catch (err) {
        console.error("Error ");
    }
}

getArea();

var cararea=''

function displayArea(){
    for (let i = 0; i < area.length; i++) {
        cararea+=`<div class="col-sm-12 col-md-6 col-lg-3">
                  <div class="image-category position-relative text-white" data-name="${area[i]}">

                   <i class="fa-solid fa-house-laptop fs-1 text-white"></i>
                     
                     <h2 >${area[i]}</h2>

                  </div>
                </div>`;
    }
    document.querySelector('.row.areas').innerHTML = cararea;
}
document.querySelector('#li3').addEventListener('click',function(){
    document.querySelector('.area').classList.remove('d-none');
    document.querySelector('.meals-image').classList.add('d-none');
    document.querySelector('.search-info').classList.add('d-none');
    document.querySelector('form.form').classList.add('d-none');
    document.querySelector('.category').classList.add('d-none');
    document.querySelector('.ingrediant').classList.add('d-none');


})


document.querySelector('.row.areas').addEventListener('click', async function(e) {

    let selectedArea = e.target.closest('.image-category');
    if (!selectedArea) return;

    let areaName = selectedArea.getAttribute('data-name');
    console.log("Selected area:", areaName);

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
        const data = await response.json();
        console.log(data);

        
        const converted = data.meals.map(m => ({
            id: m.idMeal,
            name: m.strMeal,
            img: m.strMealThumb
        }));

        displayData(converted);

        document.querySelector('.area').classList.add('d-none');
        document.querySelector('.meals-image').classList.remove('d-none');

    } catch (err) {
        console.error("Error ");
    }
});

let ingredients = [];
let dataIngredients;


async function getIngredients() {
    try {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list');
        dataIngredients = await response.json();

        for (let i = 0; i < dataIngredients.meals.length && i<=25; i++) {
            ingredients.push(dataIngredients.meals[i].strIngredient);
        }
        
        console.log(ingredients);
        displayIngredients();
    } catch (err) {
        console.error("Error ");
    }
}


function displayIngredients() {
    let html = '';
    for (let i = 0; i < ingredients.length; i++) {
        html += `<div class="col-sm-12 col-md-6 col-lg-3">
                    <div class="image-category position-relative text-white" data-name="${ingredients[i]}">
                        <i class="fa-solid fa-drumstick-bite fs-1"></i>
                        <h2>${ingredients[i]}</h2>
                    </div>
                 </div>`;
    }
    document.querySelector('.row.ingred').innerHTML = html;
}

getIngredients();

document.querySelector('#li5').addEventListener('click', function() {
    document.querySelector('.ingrediant').classList.remove('d-none');
    document.querySelector('.meals-image').classList.add('d-none');
    document.querySelector('.search-info').classList.add('d-none');
    document.querySelector('form.form').classList.add('d-none');
    document.querySelector('.category').classList.add('d-none');
    document.querySelector('.area').classList.add('d-none');
});


document.querySelector('.row.ingred').addEventListener('click', async function(e) {
    let selected = e.target.closest('.image-category');
    if (!selected) return;

    let ingredientName = selected.getAttribute('data-name');
    console.log("Selected Ingredient:", ingredientName);

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`);
        const data = await response.json();

        if (!data.meals) {
            alert("No meals found with this ingredient!");
            return;
        }

        const mealsList = data.meals.map(m => ({
            id: m.idMeal,
            name: m.strMeal,
            img: m.strMealThumb
        }));

        displayData(mealsList);

        document.querySelector('.ingrediant').classList.add('d-none');
        document.querySelector('.meals-image').classList.remove('d-none');

    } catch (err) {
        console.error("Error fetching meals by ingredient:", err);
    }
});
