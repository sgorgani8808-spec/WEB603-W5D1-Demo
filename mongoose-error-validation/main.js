const mongoose = require("mongoose");

// connect to DB
mongoose
  .connect("mongodb://127.0.0.1:27017/event_db")
  .then(() => console.log("Connected to database"))
  .catch((err) => console.log(err));

// schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true,
    min: [18, "Age must be 18 or above"]
  }
});

const Person = mongoose.model("Person", personSchema);

async function runDemo() {
  // ❌ STEP 1: Missing name
  try {
    const p1 = new Person({});
    await p1.save();
  } catch (err) {
    console.log("STEP 1 ERROR:");
    console.log(err.message);
  }

  // ❌ STEP 2: Age < 18
  try {
    const p2 = new Person({ age: 16 });
    await p2.save();
  } catch (err) {
    console.log("STEP 2 ERROR:");
    console.log(err.message);
  }

  // ✅ STEP 3: Valid data
  try {
    const p3 = new Person({
      name: "Jack",
      age: 21
    });

    await p3.save();

    console.log("SUCCESS:");
    console.log(p3);
  } catch (err) {
    console.log(err);
  } finally {
    mongoose.connection.close();
  }
}

runDemo();