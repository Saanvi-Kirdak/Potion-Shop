class Potion {
  ingredients = [];
  name;

  constructor(ingredients) {
      this.ingredients = ingredients;
      this.determineName();
  }

  determineName() {
    console.log("determineName, ingredients: " + this.ingredients);
      
    const recipes = [
      {
        ingredients: ["water", "brown sugar", "saffron", "mint"],
        name: "Sleep Potion"
      },
      {
        ingredients: ["eyes", "blood", "goo", "lizard"],
        name: "Death Potion"
      },
      {
        ingredients: ["blood", "brown sugar", "cinnamon", "saffron"],
        name: "Love Potion"
      },
      {
        ingredients: ["saffron", "cinnamon", "blood", "goo"],
        name: "Transformation Potion"
      },
      {
        ingredients: ["mint", "water", "goo"],
        name: "Health Potion"
      },
      {
        ingredients: ["water", "goo", "lizard"],
        name: "Invisibility Potion"
      },
      {
        ingredients: ["water", "mint"],
        name: "Holy Water"
      },
    ];

    //sort ingredients so their order doesn't matter
    const selected = [...this.ingredients].sort();

    const matchingRecipe = recipes.find(recipe => {
      const required = [...recipe.ingredients].sort();

      return selected.length === required.length &&
        selected.every((ingredient, index) =>
          ingredient === required[index]
        );
    });

    if (matchingRecipe) {
      this.name = matchingRecipe.name;
    } else {
      this.name = "Not a Potion";
    }

    console.log ("Potion created:", this.name);
  }
}    
    /*if(ingredients.includes("water") 
        && ingredients.includes("brown sugar") 
        && ingredients.includes("saffron") 
        && ingredients.includes("mint")) {
          this.name = "Sleep Potion";
      } else if(ingredients.includes("eyes")
        && ingredients.includes("blood") 
        && ingredients.includes("goo") 
        && ingredients.includes("lizard")) {
          this.name = "Death Potion";
      } else if(ingredients.includes("blood") 
        && ingredients.includes("brown sugar") 
        && ingredients.includes("cinnamon") 
        && ingredients.includes("saffron")) {
          this.name = "Love Potion";
      } else if(ingredients.includes("saffron") 
        && ingredients.includes("cinnamon") 
        && ingredients.includes("blood") 
        && this.ingredients.includes("goo")) {
          this.name = "Transformation Potion";
      } else if(ingredients.includes("mint") 
        && ingredients.includes("water") 
        && ingredients.includes("goo")) {
          this.name = "Health Potion";
      } else if(ingredients.includes("water") 
        && ingredients.includes("goo") 
        && ingredients.includes("lizard")) {
          this.name = "Invisibility Potion";
      } else if(ingredients.includes("water") 
        && ingredients.includes("mint")) {
          this.name = "Holy Water";
      } else {
          this.name = "Not a Potion";
      }
    }*/
