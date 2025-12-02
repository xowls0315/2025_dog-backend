let dogs = [
  { id: 1, name: "Buddy", breed: "Golden Retriever", age: 3 },
  { id: 2, name: "Max", breed: "Beagle", age: 5 },
  { id: 3, name: "Bella", breed: "Poodle", age: 2 },
  { id: 4, name: "Charlie", breed: "Bulldog", age: 4 },
  { id: 5, name: "Lucy", breed: "Labrador", age: 6 },
];

const getAllDogs = () => dogs;

const addDog = (dog) => {
  const newDog = { id: Date.now(), ...dog };
  dogs.push(newDog);
  return newDog;
};

const deleteDog = (id) => {
  dogs = dogs.filter((dog) => dog.id !== id);
};

const updateDog = (id, updatedData) => {
  const index = dogs.findIndex((dog) => dog.id === id);
  if (index === -1) return null;
  dogs[index] = { ...dogs[index], ...updatedData };
  return dogs[index];
};

module.exports = { getAllDogs, addDog, deleteDog, updateDog };
