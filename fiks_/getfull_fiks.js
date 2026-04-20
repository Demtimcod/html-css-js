class Dinglemouse {
  full = "";
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.full = this.firstName + " " + this.lastName;
  }

  getFullName() {
    return this.full.trim();
  }
}

console.log(new Dinglemouse("Clint", "Eastwood").getFullName());
