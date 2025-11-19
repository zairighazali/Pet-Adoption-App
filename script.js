const pets = [];

function addPet(){                                //button function (addPet())
  const name = prompt("Enter pet's name");    //user input, input added in variable 'name'
  const age = parseInt(prompt("Enter pet's age"));    //input added in variable 'age'
  const type = prompt("Enter type of pet") //input add in variable 'type'
  const pet = {                                   //object
    name : name,
    age : age,
    type : type
  };


pets.push(pet);                               //.push is for adding new value into pet variable
alert('Pet added!')                               //alert message
}

function viewPets(){                              //button function (viewPets())
  let petList = "List of pets:\n";            // start with title (showing list of pets added)
  for (const pet of pets) {                   // loop every pet inside "pets" array
    petList += `Name: ${pet.name} | Age: ${pet.age} years old | Type: ${pet.type}\n`;// add name,age and type to the list (each in new line)
  }
  alert(petList);                                 // show all pet list in popup alert
}

//parseInt = convert strings to integers
// \n = add new line
