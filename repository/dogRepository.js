const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// 전체 조회
const getAllDogs = async () => {
  return await prisma.dogs.findMany(); // model 이름이 Dog이면 prisma.dog.findMany()
};

// 추가
const addDog = async (dog) => {
  // id는 SERIAL(자동 증가)이니까 넘기지 말고 name/breed/age만 전달
  const newDog = await prisma.dogs.create({
    data: {
      name: dog.name,
      breed: dog.breed,
      age: dog.age,
    },
  });
  return newDog;
};

// 삭제
const deleteDog = async (id) => {
  await prisma.dogs.delete({
    where: { id }, // id는 Int 타입
  });
};

// 수정
const updateDog = async (id, updatedData) => {
  try {
    const updatedDog = await prisma.dogs.update({
      where: { id },
      data: {
        name: updatedData.name,
        breed: updatedData.breed,
        age: updatedData.age,
      },
    });
    return updatedDog;
  } catch (err) {
    // 존재하지 않는 id인 경우 등
    return null;
  }
};

module.exports = { getAllDogs, addDog, deleteDog, updateDog };
