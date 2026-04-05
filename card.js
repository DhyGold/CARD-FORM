const form = document.getElementById("form");
const complete = document.getElementById("complete");

const name = document.getElementById("name");
const number = document.getElementById("number");
const month = document.getElementById("month");
const year = document.getElementById("year");
const cvc = document.getElementById("cvc");

const cardName = document.getElementById("card-name");
const cardNumber = document.getElementById("card-number");
const cardExp = document.getElementById("card-exp");
const cardCvc = document.getElementById("card-cvc");


name.oninput = () => cardName.textContent = name.value || "";

number.oninput = () => {
  let val = number.value.replace(/\D/g, "").slice(0,16);
  val = val.replace(/(.{4})/g,"$1 ").trim();
  number.value = val;
  cardNumber.textContent = val || "0000 0000 0000 0000";
};

function updateDate() {
  cardExp.textContent = `${month.value || "00"}/${year.value || "00"}`;
}
month.oninput = updateDate;
year.oninput = updateDate;

cvc.oninput = () => cardCvc.textContent = cvc.value || "000";


form.onsubmit = (e) => {
  e.preventDefault();

  let valid = true;

  document.querySelectorAll("small").forEach(e => e.textContent="");

  if (!name.value.trim()) {
    document.getElementById("name-error").textContent = "Can't be blank";
    valid = false;
  }

  if (!/^\d{16}$/.test(number.value.replace(/\s/g,''))) {
    document.getElementById("number-error").textContent = "Wrong format";
    valid = false;
  }

  if (!/^\d{2}$/.test(month.value) || !/^\d{2}$/.test(year.value)) {
    document.getElementById("date-error").textContent = "Invalid date";
    valid = false;
  }

  if (!/^\d{3}$/.test(cvc.value)) {
    document.getElementById("cvc-error").textContent = "Invalid CVC";
    valid = false;
  }

  if (valid) {
    form.classList.add("hidden");
    complete.classList.remove("hidden");
  }
};


document.getElementById("continue").onclick = () => {
  form.reset();

  cardName.textContent = "";
  cardNumber.textContent = "0000 0000 0000 0000";
  cardExp.textContent = "00/00";
  cardCvc.textContent = "000";

  complete.classList.add("hidden");
  form.classList.remove("hidden");
};