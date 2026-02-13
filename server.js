

const connectDB = require("./db");
const {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
} = require("./controllers/person.controller");


connectDB();


function done(err, data) {
  if (err) {
    console.error(" Error:", err);
  } else {
    console.log(" Result:", data);
  }
}




createAndSavePerson(done);
/*
createManyPeople(
  [
    { name: "Mary", age: 25, favoriteFoods: ["burritos", "pizza"] },
    { name: "John", age: 30, favoriteFoods: ["burger"] },
    { name: "Sarah", age: 28, favoriteFoods: ["burritos"] },
  ],
  done
);

*/

/*
findPeopleByName("Mary", done);
*/

/*
findOneByFood("pizza", done);
*/
/*
findPersonById("PUT_YOUR_PERSON_ID_HERE", done);
*/
/*
findEditThenSave("PUT_YOUR_PERSON_ID_HERE", done);
/*
findAndUpdate("John", done);
*/
/*
removeById("PUT_YOUR_PERSON_ID_HERE", done);
/*
/*
removeManyPeople(done);
*/

/*
queryChain(done);
*/