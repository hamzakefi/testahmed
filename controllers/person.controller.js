

const Person = require("../models/Person");


function createAndSavePerson(done) {
  const person = new Person({
    name: "Hamza",
    age: 23,
    favoriteFoods: ["couscous", "pizza"],
  });

  person
    .save()
    .then((data) => done(null, data))
    .catch((err) => done(err));
}


function createManyPeople(arrayOfPeople, done) {
  Person.create(arrayOfPeople)
    .then((data) => done(null, data))
    .catch((err) => done(err));
}


function findPeopleByName(personName, done) {
  Person.find({ name: personName })
    .then((data) => done(null, data))
    .catch((err) => done(err));
}


function findOneByFood(food, done) {
  Person.findOne({ favoriteFoods: food })
    .then((data) => done(null, data))
    .catch((err) => done(err));
}


function findPersonById(personId, done) {
  Person.findById(personId)
    .then((data) => done(null, data))
    .catch((err) => done(err));
}


function findEditThenSave(personId, done) {
  Person.findById(personId)
    .then((person) => {
      if (!person) throw new Error("Person not found");

     
      person.favoriteFoods.push("hamburger");

      return person.save();
    })
    .then((updatedPerson) => done(null, updatedPerson))
    .catch((err) => done(err));
}


function findAndUpdate(personName, done) {
  Person.findOneAndUpdate({ name: personName }, { age: 20 }, { new: true })
    .then((updatedDoc) => done(null, updatedDoc))
    .catch((err) => done(err));
}


function removeById(personId, done) {
  Person.findByIdAndDelete(personId)
    .then((removedDoc) => done(null, removedDoc))
    .catch((err) => done(err));
}


function removeManyPeople(done) {
  Person.deleteMany({ name: "Mary" })
    .then((result) => done(null, result))
    .catch((err) => done(err));
}


function queryChain(done) {
  Person.find({ favoriteFoods: "burritos" })
    .sort("name")
    .limit(2)
    .select("-age")
    .then((data) => done(null, data))
    .catch((err) => done(err));
}

module.exports = {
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
};
