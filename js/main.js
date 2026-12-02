function check(value, label){
    if (value === "" || value < 0 || value > 100){
        throw new Error(label + "يجب ان تكون من 0 الي 100");
    }
    return Number(value);
}
class Student{
    #g1;
    #g2;
    #g3;
    #attendance;

    constructor(name,g1,g2,g3,attendance){
        if (name.trim() === "")throw new Error("اكتب اسم الطالب");
        this.name = name;
        this.g1 = g1;
        this.g2 = g2;
        this.g3 = g3;
        this.attendance = attendance;
    }
    set g1(v) {this.#g1 = check(v,"درجة مادة 1");}
    set g2(v) {this.#g2 = check(v,"درجة مادة 2");}
    set g3(v) {this.#g3 = check(v,"درجة مادة 3");}
    set attendance(v) {this.#attendance = check(v,"نسبة الحضور");}
    getaverage(){
        return(this.#g1 + this.#g2 + this.#g3)/3;
      }
    }
const studentslist = [];
const inputs = ["studentname","grade1","grade2","grade3","attendance"].map(
                    (id) => document.getElementById(id)
);
const errorbox = document.getElementById("errorbox");
const studentsbox = document.getElementById("studentbox");
const reportbox = document.getElementById("reportbox");


document.getElementById("addbtn").onclick = function (){
    errorbox.classList.add("d-none");
    try{
        const student = new Student(...inputs.map((i) => i.value));
        studentslist.push(student);
        studentsbox.innerHTML += `<p>${studentslist.length}. ${student.name}</p>`;
        inputs.forEach((i) => (i.value = ""));
    } catch(error){
        errorbox.textContent = error.message;
        errorbox.classList.remove("d-none");
    }
};
document.getElementById("mercybtn").onclick = function(){
    const weak = studentslist.filter((s) => s.getaverage() >= 40 && s.getaverage() < 50 );
    const newaverages = weak.map((s) => s.getaverage() + 5);
    const sum = newaverages.reduce((total,avg) => total + avg,0);
    const finalaverage = newaverages.length > 0 ? sum/newaverages.length : 0;
    const names = weak.map((s) => `<li>${s.name}</li>`).join("");
    reportbox.innerHTML =`<p> عدد الطلاب المتعثرين :<b>${weak.length}</b></p> <ul>${names}</ul> <p> المتوسط العام بعد الرأفة : <b>${finalaverage.toFixed(2)}</b></p>`;
};
