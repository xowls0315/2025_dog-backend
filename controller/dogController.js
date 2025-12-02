const dogRepository = require("../repository/dogRepository");

// GET: /dogs
const getDogs = async (req, res) => {
  try {
    const dogs = await dogRepository.getAllDogs();
    res.json(dogs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch dogs" });
  }
};

// POST: /dogs
const addDog = async (req, res) => {
  try {
    const newDog = await dogRepository.addDog(req.body);
    res.status(201).json(newDog);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add dog" });
  }
};

// DELETE: /dogs/:id
const deleteDog = async (req, res) => {
  try {
    const dogId = parseInt(req.params.id, 10);
    await dogRepository.deleteDog(dogId);
    res.status(200).json({
      message: `${dogId}번 강아지가 성공적으로 삭제되었습니다.`,
      deletedId: dogId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete dog" });
  }
};

// PUT: /dogs/:id
const updateDog = async (req, res) => {
  try {
    const dogId = parseInt(req.params.id, 10);
    const updatedDog = await dogRepository.updateDog(dogId, req.body);
    if (!updatedDog) {
      return res.status(404).json({ error: "Dog not found" });
    }
    res.json(updatedDog);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update dog" });
  }
};

module.exports = { getDogs, addDog, deleteDog, updateDog };
