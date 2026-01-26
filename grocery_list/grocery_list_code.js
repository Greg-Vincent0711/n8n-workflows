const foods = {
  /**
    all the weights here are based on my personal preferences
  **/
  proteins: [
    { item: 'Chicken Thighs', weight: 5 },
    { item: 'Ground Turkey', weight: 5 },
    { item: 'Ground Chicken', weight: 3 },
    { item: 'Ground Beef (90%+ lean)', weight: 2 },
  ],
  minor_proteins: [
    { item: 'Lunch Meat', weight: 2 },
    { item: 'Eggs', weight: 5 },
    { item: 'Tuna Packets', weight: 5 },
    { item: 'Canned Salmon', weight: 2 },
  ],
  carbs: [
    {item: "Sourdough Bread", weight: 5},
    {item: "Tortillas", weight: 4},
    {item: "Quinoa", weight: 3},
    {item: "Brown Rice", weight: 3},
    {item: "Sweet Potatoes", weight: 3},
    {item: "Potatoes", weight: 1},
    {item: "Pasta", weight: 2},
  ],

  breakfast_carbs: [
    {item: "Granola", weight: 5},
    {item: "Sorghum", weight: 3},
    {item: "Almond Milk", weight: 2},
    {item: "Oat Milk", weight: 2}
  ],
  
  fruits: [
    {item: "Watermelon", weight: 2},
    {item: "Cucumber", weight: 1},
    {item: "Blueberries", weight: 3},
    {item: "Strawberries", weight: 2},
    {item: "Clementines", weight: 4},
    {item: "Grapes", weight: 3},
    {item: "Apples", weight: 1},
    {item: "Bananas", weight: 2},
    {item: "Pineapple", weight: 3},
    {item: "Nectarines", weight: 3},
    {item: "Grapefruits", weight: 5}
  ],
  vegetables: [
    { item: 'Carrots', weight: 5 },
    { item: 'Beetroot', weight: 5 },
    { item: 'Onions', weight: 3 },
    { item: 'Broccoli', weight: 2 },
    { item: 'Spinach', weight: 2 },
    { item: 'Kale', weight: 2 },
    { item: 'Brussels sprouts', weight: 2 },
    { item: 'Cauliflower', weight: 2 },
    { item: 'Asparagus', weight: 2 },
    { item: 'Bell peppers', weight: 3 },
    { item: 'Zucchini', weight: 2 },
    { item: 'Mushrooms', weight: 2 },
    { item: 'Green beans', weight: 2 },
    { item: 'Garlic', weight: 3 },
    { item: 'Celery', weight: 1 },
    { item: 'Eggplant', weight: 1 },
    { item: 'Tomatoes', weight: 2 }
  ], 
  cooking_fats: [
    {item: 'Olive Oil', weight: 5},
    {item: 'Coconut Oil', weight: 5},
  ],

  edible_fats: [
    {item: 'Almond Butter', weight: 3},
    {item: 'Cashew Butter', weight: 2},
    {item: 'Peanut Butter', weight: 4},
    {item: 'Oat Butter', weight: 4},
    {item: 'Avocados', weight: 2},
  ],
  
  seasonings: [
    {item: "Garlic Powder", weight: 5},
    {item: "Onion Powder", weight: 5},
    {item: "Black Pepper", weight: 5},
    {item: "Ginger Powder", weight: 3},
    {item: "Tumeric", weight: 2},
    {item: "Curry Powder", weight: 2},
    {item: "Lemon Pepper", weight: 2},
    {item: "Mrs.Dash", weight: 2}
    
  ]
};

const mealTemplate = {
    name: "This week's recipe.",
    recipe: (p, c, v, f) => `${p} with ${c}, ${v[0]}, ${v[1]}, finished with ${f} on top.`
  };

// every food group is weighted, but this fn is still good to have as my tastes change
function getRandom(arr, count = 1) {
  if (arr.length > 0 && typeof arr[0] === 'object' && arr[0].weight !== undefined) {
    return getWeightedRandom(arr, count);
  }
  
  /**
    sort a copy of the array...not a fair sort, but useful for something trivial like this
    shuffle randomly
  */
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return count === 1 ? shuffled[0] : shuffled.slice(0, count);
}

function getWeightedRandom(weightedArr, count) {
  const selected = [];
  const available = [...weightedArr];
  
  for (let i = 0; i < count && available.length > 0; i++) {
    // add up all the weights in the parameter array, starting from 0
    const totalWeight = available.reduce((sum, item) => sum + item.weight, 0);
    
    let random = Math.random() * totalWeight;
    
    let selectedIndex = 0;
    /*
      We're randomly choosing weights in the total range and then subtracting. 
      WHen zero is reached, the value for that index 
      is removed from the list of possible items(splice()),
      and added to the list of selected foods.
    **/
    for (let j = 0; j < available.length; j++) {
      random -= available[j].weight;
      if (random <= 0) {
        selectedIndex = j;
        break;
      }
    }
    
    selected.push(available[selectedIndex].item);
    available.splice(selectedIndex, 1);
  }
  
  return count === 1 ? selected[0] : selected;
}

function generateMealPlan() {
  /**
    Probably better to use getWeightedRandom...
    this script went through a couple iterations though so its fine
  */
  const selectedProteins = getRandom(foods.proteins, 2);
  const selectedMinorProteins = getRandom(foods.minor_proteins, 2)
  const selectedCarbs = getRandom(foods.carbs, 3);
  const selectedBreakfastCarbs = getRandom(foods.breakfast_carbs, 3)
  const selectedFruits = getRandom(foods.fruits, 3);
  const selectedVegetables = getRandom(foods.vegetables, 4);
  const selectedFats = getRandom(foods.cooking_fats, 2);
  const selectedSeasonings = getRandom(foods.seasonings, 4);
  const selectedEdibleFats = getRandom(foods.edible_fats, 3)

  // recipe() formats the randomly chosen foods nicely
  const meal = mealTemplate.recipe(
    /*
      notice that not every food type is represented here.
      Some don't really make sense in meal format from my testing. 
    **/
    selectedProteins[0],
    selectedCarbs[0],
    selectedVegetables.slice(0, 2),
    selectedFats[0]
  );
  
  const shoppingList = {
    proteins: selectedProteins,
    minor_proteins: selectedMinorProteins,
    carbs: selectedCarbs,
    breakfast_carbs: selectedBreakfastCarbs,
    fruits: selectedFruits,
    vegetables: selectedVegetables,
    cooking_fats: selectedFats,
    edible_fats: selectedEdibleFats,
    seasonings: selectedSeasonings
  };
  
  return {
    meal: {
      name: mealTemplate.name,
      description: meal
    },
    shoppingList: shoppingList,
    html: formatHTML(mealTemplate.name, meal, shoppingList)
  };
}

function formatHTML(mealName, mealDesc, list) {

  // this entire date block just formats output nicely
  // "For the week of January 25th to February 1st." for example 
  const today = new Date();
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  
  const getOrdinalSuffix = (day) => {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };
  
  const formatDate = (date) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    const day = date.getDate();
    return `${months[date.getMonth()]} ${day}${getOrdinalSuffix(day)}`;
  };
  
  const weekRange = `${formatDate(today)} to ${formatDate(nextWeek)}`;
  
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333; }
    h1 { color: #2c5f2d; border-bottom: 3px solid #2c5f2d; padding-bottom: 10px; }
    h2 { color: #4a7c4e; margin-top: 25px; }
    h3 { color: #5a8c5e; margin-top: 20px; margin-bottom: 10px; }
    .week-range { color: #666; font-size: 16px; margin-bottom: 20px; font-style: italic; }
    .meal-box { background: #f0f8f0; border-left: 4px solid #2c5f2d; padding: 15px; margin: 20px 0; }
    .meal-name { font-weight: bold; font-size: 18px; color: #2c5f2d; margin-bottom: 8px; }
    .meal-desc { color: #555; line-height: 1.5; }
    ul { list-style: none; padding-left: 0; }
    li { padding: 5px 0; padding-left: 20px; position: relative; }
    li:before { content: "•"; color: #2c5f2d; font-weight: bold; position: absolute; left: 0; }
    .section { margin-bottom: 20px; }
  </style>
</head>
<body>
  <h1>🥗 Weekly Meal Prep</h1>
  <div class="week-range">Here's your groceries for the week of ${weekRange}.</div>
  
  <div class="meal-box">
    <div class="meal-name">${mealName}</div>
    <div class="meal-desc">${mealDesc}</div>
  </div>
  
  <h2>🛒 Shopping List</h2>
  
  <div class="section">
    <h3>Main Proteins</h3>
    <ul>${list.proteins.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>

  <div class="section">
    <h3>Minor Proteins</h3>
    <ul>${list.minor_proteins.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
  
  <div class="section">
    <h3>Carbs</h3>
    <ul>${list.carbs.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
  
  <div class="section">
    <h3>Breakfast Carbs</h3>
    <ul>${list.breakfast_carbs.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
  
  <div class="section">
    <h3>Fruits</h3>
    <ul>${list.fruits.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
  
  <div class="section">
    <h3>Vegetables</h3>
    <ul>${list.vegetables.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
  
  <div class="section">
    <h3>Cooking Fats</h3>
    <ul>${list.cooking_fats.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>

  <div class="section">
    <h3>Edible Fats</h3>
    <ul>${list.edible_fats.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
  
  <div class="section">
    <h3>Seasonings</h3>
    <ul>${list.seasonings.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
  
  <p style="margin-top: 30px; color: #888; font-size: 14px;"> Daily Targets: ~Min 130g protein | ~300g carbs | ~65g fats | ~2300 cal</p>
</body>
</html>
  `;
}


const result = generateMealPlan();
return result;
