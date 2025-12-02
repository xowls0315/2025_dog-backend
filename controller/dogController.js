const dogRepository = require("../repository/dogRepository");

// GET: /dogs
const getDogs = (req, res) => {
  const dogs = dogRepository.getAllDogs();
  res.json(dogs);
};

// POST: /dogs
const addDog = (req, res) => {
  const newDog = dogRepository.addDog(req.body);
  res.status(201).json(newDog);
};

// DELETE: /dogs/:id
const deleteDog = (req, res) => {
  const dogId = parseInt(req.params.id, 10);
  dogRepository.deleteDog(dogId);
  res.status(204).send();
};

// PUT: /dogs/:id
const updateDog = (req, res) => {
  const dogId = parseInt(req.params.id, 10);
  const updatedDog = dogRepository.updateDog(dogId, req.body);
  if (!updatedDog) {
    return res.status(404).json({ error: "Dog not found" });
  }
  res.json(updatedDog);
};

module.exports = { getDogs, addDog, deleteDog, updateDog };
