function handleUserForm(e) {
    e.preventDefault();
    const name = document.getElementById("username").value;
    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;
    const goal = document.getElementById("goal").value;
    alert(`Thanks ${name}! We've received your info: Height: ${height}cm, Weight: ${weight}kg, Goal: ${goal.replace('_', ' ')}`);
    document.querySelector("form").reset();
  }
  function handleUserForm(e) {
e.preventDefault();

const name = document.getElementById("username").value;
const height = parseFloat(document.getElementById("height").value);
const weight = parseFloat(document.getElementById("weight").value);
const goal = document.getElementById("goal").value;

const category = getWeightCategory(weight);
const recommendation = getGoalRecommendation(goal, category);

alert(`Hi ${name}, based on your weight (${weight} kg), you are in the "${category}" category.
Your goal is "${goal.replace('_', ' ')}".

👉 Recommendation: ${recommendation}`);

document.querySelector("#userform form").reset();
}

function getWeightCategory(weight) {
if (weight < 50) return "underweight";
if (weight >= 50 && weight < 75) return "normal";
if (weight >= 75 && weight < 95) return "overweight";
return "obese";
}

function getGoalRecommendation(goal, category) {
const plans = {
  muscle_gain: {
    underweight: "Focus on heavy compound lifts and increase calorie intake by 500/day.",
    normal: "Follow a progressive overload plan and consume 1.5g protein/kg.",
    overweight: "Build strength while keeping fat gain minimal with lean bulking.",
    obese: "Start with bodyweight strength training and slowly increase resistance."
  },
  fat_loss: {
    underweight: "Fat loss isn't recommended at your current weight.",
    normal: "Use a caloric deficit of ~300-500 and combine cardio with resistance training.",
    overweight: "Focus on cardio + strength 4x/week with a clean diet.",
    obese: "Begin with walking and light cardio, aiming for slow, steady weight loss."
  },
  maintenance: {
    underweight: "Increase protein intake and stabilize with moderate workouts.",
    normal: "Maintain 3–4 workouts/week and monitor calorie intake.",
    overweight: "Focus on clean eating and stay consistent with 3 weekly workouts.",
    obese: "Maintain basic activity level and focus on improving mobility and endurance."
  }
};

return plans[goal]?.[category] || "No recommendation available.";
}

  function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;
    alert(`Thank you, ${name}! Your message has been received. We'll get back to you at ${email}.`);
    document.querySelector("#contact form").reset();
  }