class Student {
  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this._grades = [];
    this._attendance = 0;
    this.grades = [g1, g2, g3];
    this.attendance = attendance;
  }
  get grades() {
    return this._grades;
  }
  get attendance() {
    return this._attendance;
  }
  set grades(value) {
    for (let g of value) {
      if (g === ""||  g === null||  isNaN(g)) {
        throw new Error("من فضلك املأي كل الدرجات!");
      }
      if (g < 0 || g > 100) {
        throw new Error("الدرجة لازم تكون بين 0 و 100!");
      }
    }
    this._grades = value.map(Number);
  }
  set attendance(value) {
    if (value === ""||  value === null||  isNaN(value)) {
      throw new Error("من فضلك دخلي نسبة الحضور!");
    }
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور لازم تكون بين 0 و 100!");
    }
    this._attendance = Number(value);
  }
  getAverage() {
    let sum = this._grades.reduce((a, b) => a + b, 0);
    return sum / this._grades.length;
  }
}

let studentsList = [];
let nameInput = document.getElementById("studentName");
let g1Input = document.getElementById("grade1");
let g2Input = document.getElementById("grade2");
let g3Input = document.getElementById("grade3");
let attInput = document.getElementById("attendance");
let errorBox = document.getElementById("errorBox");

document.getElementById("addBtn").onclick = function () {
  try {
    if (nameInput.value.trim() === "") {
      throw new Error("من فضلك دخلي اسم الطالب!");
    }
    const s1 = new Student(nameInput.value, g1Input.value, g2Input.value, g3Input.value, attInput.value);
    studentsList.push(s1);
    errorBox.classList.add("d-none");
    console.log(` إضافة: ${s1.name} - المتوسط: ${s1.getAverage().toFixed(2)}`);
    document.getElementById("studentsListDiv").innerHTML += `<p>تم إضافة: ${s1.name} - المتوسط: ${s1.getAverage().toFixed(2)}</p>`;
    nameInput.value = ""; g1Input.value = ""; g2Input.value = ""; g3Input.value = ""; attInput.value = "";
  } catch (error) {
    console.log(error.message);
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
  }
};

document.getElementById("raffaBtn").onclick = function () {
  let struggling = studentsList.filter(s => s.getAverage() >= 40 && s.getAverage() < 50);
  let newAverages = struggling.map(s => s.getAverage() + 5);
  let total = newAverages.reduce((a, b) => a + b, 0);
  let generalAvg = struggling.length === 0 ? 0 : total / struggling.length;
  let names = struggling.map(s => s.name).join(" - ");
  console.log(` الطلاب المتعثرين: ${struggling.length}`);
  console.log(`أسمائم: ${names}`);
  console.log (`المتوسط العام بعد الرأفة: ${generalAvg.toFixed(2)}`);

  document.getElementById("reportDiv").innerHTML = `
    <p><b>عدد الطلاب المتعثرين:</b> ${struggling.length}</p>
    <p><b>أسمائهم:</b> ${names || "مفيش طلاب متعثرين"}</p>
    <p><b>المتوسط العام بعد الرأفة:</b> ${generalAvg.toFixed(2)}</p>`
  ;
};

