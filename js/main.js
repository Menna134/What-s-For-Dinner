


var recipes = [
    {
        prepTime : 15 ,
        CookTime : 12 ,
        Servings : '2 people' ,
        rate : 4.9 ,
        reviews : 623 ,
        imageUrl :'./images/chocolate-lava-cake.png',
        diff : 'intermediate' ,
        cusine : 'French' , 
        title : 'Chocolate Lava Cake' , 
        description : 'Warm chocolate cake with a rich molten center served with berries' ,

        ingredients : [
            '1/2 cup dark chocolate',
            '1/4 cup butter',
            '1/4 cup sugar',
            '2 eggs',
            '2 tbsp flour',
            '1 tsp vanilla extract',
        ],

        instructions : [
            'Preheat oven to 425°F (220°C).',
            'Melt chocolate and butter together.',
            'Whisk eggs and sugar until smooth.',
            'Add melted chocolate mixture.',
            'Fold in flour and vanilla extract.',
            'Pour batter into greased ramekins.',
            'Bake for 10-12 minutes.',
            'Serve warm.',
        ],

        nutrition : {
            Calories :'450',
            Carbohydrates : '42' , 
            Fiber : '4' ,
            Protein : '7' ,
            Fat : '26',
            Sodium : '26' ,
        },

        chefTips : [
            'Do not overbake the cake.',
            'Use high-quality dark chocolate.',
        ],

        over45Min : function(){
            return this.prepTime > 45
        },
    },

    {
        prepTime : 20 ,
        CookTime : 25 ,
        Servings : '4 people' ,
        rate : 4.7 ,
        reviews : 412 ,
        imageUrl :'./images/pasta-alfredo.png.jfif',
        diff : 'easy' ,
        cusine : 'Italian' , 
        title : 'Pasta Alfredo' , 
        description : 'Creamy Alfredo pasta with parmesan cheese' ,

        ingredients : [
            '250g pasta',
            '1 cup cream',
            '1/2 cup parmesan cheese',
            '2 garlic cloves',
        ],

        instructions : [
            'Boil pasta until tender.',
            'Cook garlic in butter.',
            'Add cream and parmesan cheese.',
            'Mix pasta with sauce.',
        ],

        nutrition : {
            Calories :'520',
            Carbohydrates : '58' , 
            Fiber : '3' ,
            Protein : '12' ,
            Fat : '30',
            Sodium : '18' ,
        },

        chefTips : [
            'Use fresh parmesan cheese.',
            'Serve immediately.',
        ],

        over45Min : function(){
            return this.prepTime > 45
        },
    },

    {
        prepTime : 10 ,
        CookTime : 8 ,
        Servings : '1 person' ,
        rate : 4.5 ,
        reviews : 210 ,
        imageUrl :'./images/chicken-burger.png.jfif',
        diff : 'easy' ,
        cusine : 'American' , 
        title : 'Chicken Burger' , 
        description : 'Crispy chicken burger with lettuce and cheese' ,

        ingredients : [
            'Burger buns',
            'Chicken fillet',
            'Cheese slices',
            'Lettuce',
            'Mayonnaise',
        ],

        instructions : [
            'Fry chicken fillet.',
            'Toast burger buns.',
            'Assemble burger ingredients.',
            'Serve hot.',
        ],

        nutrition : {
            Calories :'600',
            Carbohydrates : '40' , 
            Fiber : '2' ,
            Protein : '28' ,
            Fat : '35',
            Sodium : '22' ,
        },

        chefTips : [
            'Toast buns for better texture.',
            'Add pickles for extra flavor.',
        ],

        over45Min : function(){
            return this.prepTime > 45
        },
    },

    {
    prepTime : 30 ,
    CookTime : 35 ,
    Servings : '5 people' ,
    rate : 4.8 ,
    reviews : 742 ,
    imageUrl :'./images/grilled-salmon.png.jfif',
    diff : 'medium' ,
    cusine : 'Japanese' , 
    title : 'Grilled Salmon' , 
    description : 'Juicy grilled salmon served with lemon garlic sauce' ,

    ingredients : [
        '2 salmon fillets',
        '2 tbsp olive oil',
        '1 tsp garlic powder',
        '1 lemon',
        'Salt',
        'Black pepper',
    ],

    instructions : [
        'Preheat grill to medium heat.',
        'Season salmon with spices.',
        'Brush with olive oil.',
        'Grill salmon for 6 minutes each side.',
        'Serve with lemon sauce.',
    ],

    nutrition : {
        Calories :'520',
        Carbohydrates : '12' , 
        Fiber : '1' ,
        Protein : '38' ,
        Fat : '34',
        Sodium : '18' ,
    },

    chefTips : [
        'Do not overcook salmon.',
        'Use fresh lemon juice.',
        'Serve with vegetables.',
    ],

    over45Min : function(){
        return this.prepTime >45
    },
    },

    {
    prepTime : 18 ,
    CookTime : 20 ,
    Servings : '3 people' ,
    rate : 4.6 ,
    reviews : 387 ,
    imageUrl :'./images/beef-tacos.png.jfif',
    diff : 'easy' ,
    cusine : 'Mexican' , 
    title : 'Beef Tacos' , 
    description : 'Crispy tacos filled with spicy beef and fresh vegetables' ,

    ingredients : [
        '200g minced beef',
        '6 taco shells',
        '1 tomato',
        'Lettuce',
        'Cheddar cheese',
        'Taco seasoning',
    ],

    instructions : [
        'Cook beef with taco seasoning.',
        'Prepare vegetables.',
        'Fill taco shells with beef.',
        'Add vegetables and cheese.',
        'Serve immediately.',
    ],

    nutrition : {
        Calories :'610',
        Carbohydrates : '48' , 
        Fiber : '5' ,
        Protein : '25' ,
        Fat : '36',
        Sodium : '29' ,
    },

    chefTips : [
        'Heat taco shells before serving.',
        'Add sour cream for extra flavor.',
        'Use fresh lettuce.',
    ],

    over45Min : function(){
        return this.prepTime >45
    },
    },

    {
    prepTime : 60 ,
    CookTime : 15 ,
    Servings : '2 people' ,
    rate : 4.9 ,
    reviews : 918 ,
    imageUrl :'./images/strawberry-pancakes.png.jfif',
    diff : 'easy' ,
    cusine : 'American' , 
    title : 'Strawberry Pancakes' , 
    description : 'Soft pancakes topped with fresh strawberries and maple syrup' ,

    ingredients : [
        '1 cup flour',
        '1 egg',
        '1 cup milk',
        '2 tbsp sugar',
        'Fresh strawberries',
        'Maple syrup',
    ],

    instructions : [
        'Mix pancake ingredients together.',
        'Heat pan with butter.',
        'Cook pancakes until golden.',
        'Top with strawberries and syrup.',
        'Serve warm.',
    ],

    nutrition : {
        Calories :'430',
        Carbohydrates : '56' , 
        Fiber : '3' ,
        Protein : '9' ,
        Fat : '18',
        Sodium : '14' ,
    },

    chefTips : [
        'Do not overmix batter.',
        'Use fresh strawberries.',
        'Serve immediately.',
    ],

    over45Min : function(){
        return this.prepTime >45
    },
    },
];

var lastIndex;
var showIndexes = [];

function generateRandomIndex(){
    if(showIndexes.length === recipes.length ){
        showIndexes = [];
    }

    var randomIndex = Math.floor(Math.random() * recipes.length);
    if (lastIndex === randomIndex || showIndexes.includes(randomIndex)) {
        return generateRandomIndex();
    }
    console.log(lastIndex);
    lastIndex = randomIndex;
    showIndexes.push(randomIndex);
    return displayRecipe(randomIndex);
}

function displayRecipe(index){
    var imgSection = document.getElementById("imgSection");
    var infoSection = document.getElementById("infoSection");
    var ingredientsList = document.getElementById("ingredientsList");
    var instructionsList = document.getElementById("instructionsList");
    var nutritionGrid = document.getElementById("nutritionGrid");
    var chifsTips = document.getElementById ("tipsList"); 

    var myRecipe = recipes[index];
    // console.log(myRecipe);

    var imgContent = `
        <img src="${myRecipe.imageUrl}" alt="${myRecipe.title}"/>
                    <div class="rate">
                        <span><i class="fa-solid fa-star"></i>${myRecipe.rate} (${myRecipe.reviews} reviews)</span>
                    </div>
                    <div class="all-info-item d-flex justify-content-around align-items-center">
                        <div class="info-item">
                            <span class="text-center"><i class="fa-solid fa-clock"></i></span>
                            <p class="text-center">Prep Time</p>
                            <h4 class="text-center">${myRecipe.prepTime} min</h4>
                        </div>
                        <div class="info-item">
                            <span class="text-center"><i class="fa-solid fa-clock"></i></span>
                            <p class="text-center">Cook Time</p>
                            <h4 class="text-center">${myRecipe.CookTime} min</h4>
                        </div>
                        <div class="info-item">
                            <span class="text-center"><i class="fa-solid fa-users"></i></span>
                            <p class="text-center">Servings</p>
                            <h4 class="text-center">${myRecipe.Servings}</h4>
                        </div>
                    </div>
    `

    var infoContent = `
        <div class="d-flex justify-content-between align-items-center mt-5">
                        <div class="types ">
                            <span class="intermediate difficulty me-2">${myRecipe.diff}</span>
                            <span class="french cusine">${myRecipe.cusine}</span>
                        </div>
                        <div class="buttons">
                            <button class="me-1"><i class="fa-regular fa-bookmark"></i></button>
                            <button><i class="fa-solid fa-share-nodes"></i></button>
                        </div>
                    </div>
                    <h2 class="mt-2">${myRecipe.title}</h2>
                    <p>${myRecipe.description}</p>
                    <div class="custom-alert ${myRecipe.over45Min() ? 'd-flex align-items-center' : 'd-none'}  text-bg-danger rounded-3">
                        <i class="fa-solid fa-triangle-exclamation fs-4" me-3></i>
                        <div>
                            <span class="alert-title">Extended Preparation Time</span>  <br/>
                            <span class="alert-text">This recipe requires more than 45 minutes to prepare. Planaccordingly!</span>
                        </div>
                    </div>
    `

    var myIngredients = '';
    for( var i=0 ; i<myRecipe.ingredients.length ; i++){
        myIngredients +=`
        <li class="ingredient-content d-flex align-items-center">
        <div class="number me-2">${i + 1}</div>
        ${myRecipe.ingredients[i]}
        </li>
        `
    }

    var myInstructions = '';
    for( var i=0 ; i<myRecipe.instructions.length ; i++){
        myInstructions +=`
        <li class="instruction-content">
        <div class="number me-2">${i + 1}</div>
        ${myRecipe.instructions[i]}
        </li>
        `
    }

    var myNutrition = `
        <div class="row g-3"> <div class="col-6"> <div class="nutrition-card d-flex align-items-center justify-content-between p-3">
                <div class="left d-flex align-items-center">
                    <div class="icon yellow">
                        <i class="fa-solid fa-fire"></i>
                    </div>
                    <div class="title">Calories</div>
                </div>
                <div class="value font-weight-bold">${myRecipe.nutrition.Calories} kcal</div>
            </div>
        </div>
        
        <div class="col-6">
            <div class="nutrition-card d-flex align-items-center justify-content-between p-3">
                <div class="left d-flex align-items-center">
                    <div class="icon blue">
                        <i class="fa-solid fa-dumbbell"></i>
                    </div>
                    <div class="title">Protein</div>
                </div>
                <div class="value font-weight-bold">${myRecipe.nutrition.Protein}g</div>
            </div>
        </div>
        
        <div class="col-6">
            <div class="nutrition-card d-flex align-items-center justify-content-between p-3">
                <div class="left d-flex align-items-center">
                    <div class="icon carbo">
                        <i class="fa-solid fa-wheat-awn"></i>
                    </div>
                    <div class="title">Carbohydrates</div>
                </div>
                <div class="value font-weight-bold">${myRecipe.nutrition.Carbohydrates}g</div>
            </div>
        </div>
        
        <div class="col-6">
            <div class="nutrition-card d-flex align-items-center justify-content-between p-3">
                <div class="left d-flex align-items-center">
                    <div class="icon red">
                        <i class="fa-solid fa-droplet"></i>
                    </div>
                    <div class="title">Fat</div>
                </div>
                <div class="value font-weight-bold">${myRecipe.nutrition.Fat}g</div>
            </div>
        </div>
        
        <div class="col-6">
            <div class="nutrition-card d-flex align-items-center justify-content-between p-3">
                <div class="left d-flex align-items-center">
                    <div class="icon green">
                        <i class="fa-solid fa-leaf"></i>
                    </div>
                    <div class="title">Fiber</div>
                </div>
                <div class="value font-weight-bold">${myRecipe.nutrition.Fiber}g</div>
            </div>
        </div>
        
        <div class="col-6">
            <div class="nutrition-card d-flex align-items-center justify-content-between p-3">
                <div class="left d-flex align-items-center">
                    <div class="icon gray">
                        <i class="fa-solid fa-cube"></i>
                    </div>
                    <div class="title">Sodium</div>
                </div>
                <div class="value font-weight-bold">${myRecipe.nutrition.Sodium}mg</div>
            </div>
        </div>
    </div> 
    `

    var myTibs = '';
    for(var i=0 ; i<myRecipe.chefTips.length; i++){

        myTibs += `
        <div class="tip-card d-flex align-items-center">
                                <div class="check-icon">
                                    <i class="fa-solid fa-circle-check"></i>
                                </div>
                                <div class="tip-text">${myRecipe.chefTips[i]}</div>
                            </div>
        `
    }

    imgSection.innerHTML = imgContent;
    infoSection.innerHTML = infoContent;
    ingredientsList.innerHTML = myIngredients;
    instructionsList.innerHTML = myInstructions;
    nutritionGrid.innerHTML = myNutrition;
    chifsTips.innerHTML = myTibs;

}


generateRandomIndex();