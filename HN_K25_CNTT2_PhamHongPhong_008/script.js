let pokemon = [
  { id: "P01", name: "Pikachu", type: "Electric", level: 40, hp: 45 },

  { id: "P02", name: "Cat", type: "Fire", level: 50, hp: 35 },

  { id: "P03", name: "Dog", type: "Grass", level: 80, hp: 55 },

  { id: "P04", name: "Fish", type: "Water", level: 40, hp: 45 },
];

const addCharacter = () => {
  let id = prompt(`Nhập ID:`);
  let checkID = pokemon.find((value) => value.id === id);
  if (checkID) return console.log(`ID đã tồn tại, vui lòng chọn ID khác.`);

  let name = prompt(`Nhập tên:`);
  let checkName = pokemon.find(
    (value) => value.name.toLowerCase() === name.toLowerCase(),
  );
  if (checkName) return console.log(`Tên Pokémon đã có trong đội.`);

  let level = parseInt(prompt(`Nhập level:`));
  if (isNaN(level) || level < 1 || level > 100)
    return console.log(`Cấp độ phải là số nguyên từ 1 đến 100.`);

  let hp = parseInt(prompt(`Nhập HP:`));
  if (isNaN(hp) || hp < 0) return console.log(`HP phải là số và lớn hơn 0`);

  let type = prompt(`Nhập hệ (Electric/Fire/Water/Grass/Psychic/Normal):`);
  if (
    type !== "Electric" &&
    type !== "Fire" &&
    type !== "Water" &&
    type !== "Grass" &&
    type !== "Psychic" &&
    type !== "Normal"
  )
    return console.log(
      `Hệ không hợp lệ. Phải là một trong các giá trị: 'Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'.`,
    );

  let newCharacter = {
    id,
    name,
    level,
    hp,
    type,
  };
  pokemon.push(newCharacter);
  console.log(`Đã thêm Pokémon: ${newCharacter.name} vào đội hình!`);
};

const deleteCharacter = () => {
  let findName = prompt(`Nhập tên pokemon muốn xóa:`);
  let check = pokemon.find(
    (value) =>
      value.name.trim().toLowerCase() === findName.trim().toLowerCase(),
  );
  if (!check) return console.log(`Pokemon ${find} không có trong đội!`);

  let input = prompt(
    `Tìm thấy pokemon ${findName}. Bạn có chắc chắn muốn xóa không? (yes/no)`,
  );
  if (input === "yes") {
    pokemon.filter((value) => value.name !== find);
    console.log(`Đã xóa Pokemon ${findName} thành công!`);
  } else if (input === "no") {
    console.log(`Đã hủy thao tác xóa!`);
  } else {
    console.log(`Thao tác không hợp lệ!`);
  }
};

const display = () => {
  let show = pokemon
    .map(
      (value) =>
        `Mã: ${value.id} - Tên: ${value.name} - Level: ${value.level} - HP: ${value.hp} - Hệ: ${value.type}`,
    )
    .join("\n");
  console.log(show);
};

const update = () => {
  let findName = prompt(`Nhập tên pokemon muốn cập nhật:`);
  let check = pokemon.find(
    (value) =>
      value.name.trim().toLowerCase() === findName.trim().toLowerCase(),
  );
  if (!check) return console.log(`Pokemon ${find} không có trong đội!`);

  let updateLevel = +prompt(`Nhập level muốn cập nhật (1-100):`);
  if (isNaN(updateLevel) || updateLevel < 1 || updateLevel > 100)
    return console.log(`Cấp độ phải là số nguyên từ 1 đến 100.`);
  check.level = updateLevel;

  let updateHp = +prompt(`Nhập HP cần cập nhật:`);
  if (isNaN(updateHp) || updateHp < 0)
    return console.log(`HP phải là số và lớn hơn 0`);
  check.hp = updateHp;

  alert(`Đã cập nhật Pokemon: ${findName}`);
};

const find = () => {
  let input = prompt(`Nhập tên của pokemon bạn muốn tìm kiếm:`);

  let check = pokemon.find(
    (value) => value.name.toLowerCase() === input.toLowerCase(),
  );

  if (check) {
    console.log(
      `Pokemon tìm thấy: ${check.name} - Hệ: ${check.type} - Cấp: ${check.level} - HP: ${check.hp}`,
    );
  } else {
    console.log(`Không tìm thấy pokemon có tên ${input}`);
  }
};

const filtered = () => {
  let input = prompt(`Nhập hệ (Electric/Fire/Water/Grass/Psychic/Normal):`);
  if (
    input !== "Electric" &&
    input !== "Fire" &&
    input !== "Water" &&
    input !== "Grass" &&
    input !== "Psychic" &&
    input !== "Normal"
  )
    return console.log(`Hiện tại đội chưa có Pokemon hệ ${input}`);

  let show = pokemon.filter((value) => value.type === input);

  if (show)
    return console.log(
      `${show.id} - ${show.name} - ${show.type} - ${show.level} - ${show.hp}`,
    );
};
let choice;
do {
  choice = parseInt(
    prompt(`---Pokemon Team Manager---
        1. Thêm Pokemon
        2. Xóa Pokemon
        3. Hiển thi danh sách đội hình
        4. Cập nhật thông tin Pokemon
        5. Tìm Pokemon
        6. Lọc Pokemon theo hệ
        7. Tính tổng sức mạnh đội hình
        8. Sắp xếp theo cấp độ
        9. Kiểm tra độ cân bằng đội hình theo hệ
        Nhập lựa chọn của bạn:`),
  );

  switch (choice) {
    case 1:
      addCharacter();
      break;

    case 2:
      deleteCharacter();
      break;

    case 3:
      display();
      break;

    case 4:
      update();
      break;

    case 5:
      find();
      break;

    case 6:
      filtered();
      break;

    case 7:
      break;

    case 8:
      break;

    case 9:
      break;

    default:
      break;
  }
} while (isNaN(choice) || choice < 1 || choice > 9);
