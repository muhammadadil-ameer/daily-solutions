import type { Tool } from "@/lib/types";

const healthRelated = ["health-calculator", "calorie-calculator", "bmi-calculator", "bmr-calculator", "tdee-calculator", "macro-calculator", "protein-calculator", "calorie-deficit-calculator", "ideal-weight-calculator"];
/** Every health tool links to every other one (including the hub) — no slice, so none get silently dropped. */
const rel = (self: string) => healthRelated.filter((s) => s !== self);

export const healthTools: Tool[] = [
  {
    slug: "health-calculator",
    category: "health",
    name: "Health & Fitness Calculator",
    h1: "Health & Fitness Calculator",
    title: "Health Calculator Hub – Calories, BMI, BMR, TDEE, Macros",
    updated: "2026-12-09",
    metaDescription:
      "Free health calculator hub: daily calories, BMI, BMR, TDEE, macros, protein, calorie deficit and ideal weight, in one place. Metric or imperial units.",
    short: "Calculate calories, BMI, BMR, TDEE and more.",
    intro:
      "Short answer: eight calculators live on this page — pick the tab for what you need (Calories, BMI, BMR, TDEE, Macros, Protein, Deficit or Ideal Weight), enter your numbers in metric or imperial units, and get your result instantly. Nothing you enter is stored or sent anywhere.",
    widget: { type: "health", hub: true, calc: "calorie" },
    primary: true,
    disclaimer: true,
    howTo: [
      "Choose a calculator tab.",
      "Pick your units (kg + cm, kg + feet or lb + feet) and enter your details.",
      "Press “Calculate” to see your results and what they mean.",
    ],
    sections: [
      {
        heading: "Which calculator should I use?",
        list: [
          "Calorie Calculator: how many calories to eat to maintain, lose or gain weight.",
          "BMI Calculator: a quick screening of weight relative to height.",
          "BMR Calculator: calories your body burns at complete rest.",
          "TDEE Calculator: total calories you burn per day including activity.",
          "Macro Calculator: daily protein, carbohydrate and fat targets.",
          "Protein Calculator: daily protein needs based on activity and goal.",
          "Calorie Deficit Calculator: daily calories for a chosen rate of weight loss.",
          "Ideal Weight Calculator: weight ranges from four common formulas and BMI.",
        ],
      },
      {
        heading: "Why the numbers won't match a friend's exactly",
        paragraphs: [
          "Every calculator on this page runs on population-level formulas, not a personal metabolic test. Two people of the same age, height and weight can genuinely burn a few hundred calories a day apart because of muscle mass, genetics or medication — so treat your first result as a starting point rather than a fixed number, then adjust after two or three weeks of real tracking.",
        ],
      },
    ],
    faqs: [
      { q: "Are these calculators accurate?", a: "They use well-established formulas, but they give estimates. Individual results vary." },
      { q: "Is my data saved?", a: "No. Calculations run in your browser and nothing you enter is stored or sent to us." },
      { q: "Can I use kg with feet, or pounds?", a: "Yes. Choose “kg + feet” to enter kilograms with height in feet and inches, or “lb + feet” for pounds." },
    ],
    related: ["calorie-calculator", "bmi-calculator", "tdee-calculator", "macro-calculator", "protein-calculator"],
    keywords: ["health", "fitness", "calculator", "calories", "bmi", "bmr", "tdee", "macros", "weight"],
  },
  {
    slug: "calorie-calculator",
    category: "health",
    name: "Calorie Calculator",
    h1: "Calorie Calculator",
    title: "Online Calorie Calculator – Lose or Gain Weight, Free",
    updated: "2026-12-09",
    metaDescription:
      "Online calorie calculator, free: enter age, height, weight and activity level for your maintenance calories plus weight-loss and weight-gain targets, kg or lbs.",
    short: "Find your daily calories to maintain, lose or gain weight.",
    intro:
      "Short answer: this works out your maintenance calories — roughly what keeps your weight steady today — from your age, sex, height, weight and activity level, then builds weight-loss and weight-gain targets from that number. No app or account needed; it runs right in this page.",
    widget: { type: "health", calc: "calorie" },
    popular: true,
    disclaimer: true,
    howTo: [
      "Enter your age, sex, height and weight.",
      "Choose the activity level that best matches a typical week.",
      "Press “Calculate” to see maintenance calories and weight loss or gain targets.",
    ],
    sections: [
      {
        heading: "How your daily calorie target is worked out",
        paragraphs: [
          "The calculator first works out your maintenance number — roughly how many calories keep your weight where it is today — from your age, sex, height, weight and how active you say you are. That maintenance figure, not some fixed average, is what the weight-loss and weight-gain targets below are then built from.",
        ],
      },
      {
        heading: "How many calories should I eat to lose or gain weight?",
        list: [
          "Maintain: eat roughly your maintenance number to hold your current weight steady.",
          "Mild weight loss: about 250 kcal below maintenance — around 0.25 kg (0.5 lb) a week.",
          "Weight loss: about 500 kcal below maintenance — around 0.5 kg (1 lb) a week, the pace most people find sustainable.",
          "Weight gain: 250–500 kcal above maintenance, paired with strength training so the gain leans toward muscle rather than fat.",
        ],
      },
      {
        heading: "Don't cut below a safe floor",
        paragraphs: [
          "Going too low makes it hard to get enough protein, vitamins and minerals from food, and tends to backfire with fatigue and muscle loss rather than faster results. As a rough floor, most guidance puts this around 1,200 kcal/day for women and 1,500 kcal/day for men unless a doctor is supervising something lower — the calculator flags it if your target dips under that.",
        ],
      },
    ],
    examples: [
      "A 30-year-old woman, 165 cm, 68 kg, moderately active: BMR ≈ 1,400 kcal, maintenance ≈ 2,170 kcal.",
      "A 40-year-old man, 180 cm, 90 kg, lightly active: BMR ≈ 1,830 kcal, maintenance ≈ 2,520 kcal.",
    ],
    faqs: [
      { q: "How many calories should I eat to gain weight?", a: "Eat about 250–500 kcal above your maintenance calories and combine it with strength training, so most of the gain is muscle rather than fat." },
      { q: "How many calories should I eat to lose weight?", a: "A common approach is about 500 kcal below your maintenance calories, which leads to roughly 0.5 kg (1 lb) of weight loss per week." },
      { q: "Which activity level should I choose?", a: "Be conservative. Most people with desk jobs who exercise 2–3 times a week fit “Lightly active”." },
      { q: "Why does my weight not change as predicted?", a: "Water, food volume and hormones cause day-to-day swings. Judge progress over 2–4 weeks and adjust by 100–200 kcal if needed." },
      { q: "Is this the same as a keto or intermittent fasting calculator?", a: "No — this tool sets a total daily calorie number only. How you split that number across meals, or whether you fast for part of the day, is up to you; the Macro Calculator can help once you have a calorie target." },
    ],
    related: rel("calorie-calculator"),
    keywords: ["calorie calculator", "online calorie calculator", "calorie calculator weight loss", "how many calories should i eat", "maintenance calories"],
  },
  {
    slug: "bmi-calculator",
    category: "health",
    name: "BMI Calculator",
    h1: "BMI Calculator",
    title: "BMI Calculator for Adults – kg/cm or lb/feet, Free",
    updated: "2026-12-09",
    metaDescription:
      "Free BMI calculator for adult men and women. Enter weight in kg or lbs and height in cm or feet/inches to find your Body Mass Index and weight category.",
    short: "Calculate your Body Mass Index and category.",
    intro:
      "Short answer: BMI = weight (kg) ÷ height (m)², and the WHO's adult categories are below 18.5 underweight, 18.5-24.9 healthy, 25.0-29.9 overweight, 30.0+ obesity. Enter your own numbers below, in kg+cm, kg+feet or lb+feet, for your exact BMI and category.",
    widget: { type: "health", calc: "bmi" },
    popular: true,
    disclaimer: true,
    howTo: ["Choose your units: kg + cm, kg + feet or lb + feet.", "Enter your height and weight.", "Press “Calculate” to see your BMI and category."],
    sections: [
      {
        heading: "BMI formula and categories",
        paragraphs: ["BMI = weight (kg) ÷ height (m)². The World Health Organization uses these adult categories:"],
        list: [
          "Below 18.5: underweight",
          "18.5 – 24.9: healthy weight",
          "25.0 – 29.9: overweight",
          "30.0 and above: obesity",
        ],
      },
      {
        heading: "BMI in kg and feet",
        paragraphs: [
          "Many people know their weight in kilograms but their height in feet and inches. Choose “kg + feet” to enter exactly that, or use “kg + cm” or “lb + feet” – the calculator converts everything for you. For example, 5 ft 6 in is 167.6 cm; at 70 kg that gives a BMI of 24.9.",
        ],
      },
      {
        heading: "BMI for men, women and different ages",
        paragraphs: [
          "For adults aged 18 and over, the same BMI categories apply to men and women and do not change with age. Women naturally carry more body fat than men at the same BMI, and older adults may carry more fat for the same BMI, which is why BMI is a screening number, not a diagnosis.",
          "For people of South Asian, Chinese and other Asian backgrounds, the WHO suggests extra cut-off points: 23 as increased risk and 27.5 as high risk.",
        ],
      },
      {
        heading: "What BMI does not tell you",
        paragraphs: [
          "BMI does not distinguish muscle from fat, so muscular people can have a high BMI while being healthy. It also does not show where fat is stored. Some health bodies use lower thresholds for people of Asian descent (for example 23 for overweight). BMI categories do not apply to children and teens, who need age-specific charts.",
        ],
      },
    ],
    faqs: [
      { q: "How do I calculate BMI with weight in kg and height in feet?", a: "Select “kg + feet”, enter your weight in kilograms and your height in feet and inches, then press “Calculate”. You can also use kg + cm or lb + feet." },
      { q: "Is BMI different for men and women?", a: "No. Adult BMI uses the same formula and categories for men and women, although body fat at the same BMI differs." },
      { q: "What is a healthy BMI?", a: "For most adults, a BMI between 18.5 and 24.9 is considered a healthy range." },
      { q: "Is BMI accurate for athletes?", a: "Not always. Muscle weighs more than fat, so athletes can have a high BMI without excess body fat." },
      { q: "Can children use this calculator?", a: "No. Children and teenagers need BMI-for-age percentile charts." },
    ],
    related: rel("bmi-calculator"),
    keywords: ["bmi calculator", "bmi calculator for adult", "body mass index bmi calculator", "bmi calculator for males", "normal bmi calculator"],
  },
  {
    slug: "bmr-calculator",
    category: "health",
    name: "BMR Calculator",
    h1: "BMR Calculator",
    title: "BMR Calculator Free – Mifflin-St Jeor Formula",
    updated: "2026-12-09",
    metaDescription:
      "Calculate your Basal Metabolic Rate (BMR), the calories your body burns at rest, using the Mifflin-St Jeor equation.",
    short: "Calories your body burns at complete rest.",
    intro: "Short answer: enter your age, sex, height and weight below and the Mifflin-St Jeor equation gives your BMR in kcal per day — the energy your body burns at complete rest just to keep breathing, circulating blood and repairing cells, before any movement is added.",
    widget: { type: "health", calc: "bmr" },
    disclaimer: true,
    howTo: ["Enter age, sex, height and weight.", "Press “Calculate” to see your BMR in kcal per day."],
    sections: [
      {
        heading: "The Mifflin-St Jeor equation",
        paragraphs: [
          "This calculator uses Mifflin-St Jeor, a 1990 equation that's generally considered the most accurate resting-metabolism estimate for healthy adults, ahead of the older Harris-Benedict formula it replaced. For men it's 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5; for women the same calculation minus 161 instead of plus 5.",
          "That sign difference at the end is the one place people transcribing the formula by hand tend to slip — mixing it up quietly overstates a woman's BMR by roughly 166 kcal, with no error message to catch it.",
        ],
      },
      {
        heading: "BMR is only the starting point",
        paragraphs: [
          "What this number does not include is anything you do: walking to the kitchen, a workout, even digesting the next meal. All of that sits on top of BMR and together they make up Total Daily Energy Expenditure — the TDEE Calculator carries this BMR forward and adds your activity level to it.",
        ],
      },
    ],
    faqs: [
      { q: "Should I eat my BMR in calories?", a: "Generally no. Eating only your BMR is below your total needs. Use the TDEE or Calorie Calculator for intake targets." },
      { q: "Why does BMR go down with age?", a: "Muscle mass tends to decrease with age, which lowers resting energy use." },
      { q: "Why is my BMR different from a friend's at the same weight?", a: "Age, height and sex all factor into Mifflin-St Jeor, and body composition that the formula can't see — more muscle burns more at rest than more fat does — explains most of the rest of the gap." },
      { q: "Is a BMR calculator for men different from one for women?", a: "Same equation, different constant: Mifflin-St Jeor adds 5 for men and subtracts 161 for women at the end of the calculation, which is why this tool asks for sex before giving a result — entering the wrong one skews the number by well over 100 kcal." },
    ],
    related: rel("bmr-calculator"),
    keywords: ["bmr calculator", "find bmr calculator", "basal metabolic rate calculator", "bmr calculator mifflin st jeor", "bmr calculator for men"],
  },
  {
    slug: "tdee-calculator",
    category: "health",
    name: "TDEE Calculator",
    h1: "TDEE Calculator",
    title: "TDEE Calculator Free – Maintenance Calories by Activity",
    updated: "2026-12-09",
    metaDescription:
      "Calculate your Total Daily Energy Expenditure (TDEE) and see calories burned at each activity level. Free TDEE calculator.",
    short: "Total calories you burn per day with activity.",
    intro: "Short answer: enter your details and activity level below and TDEE shows the total calories you burn in a day, including exercise and daily movement — eat at this number to maintain weight, below it to lose, above it to gain.",
    widget: { type: "health", calc: "tdee" },
    disclaimer: true,
    howTo: ["Enter your details and activity level.", "Press “Calculate” to see your TDEE and a comparison of all activity levels."],
    sections: [
      {
        heading: "TDEE = BMR × an activity multiplier",
        paragraphs: [
          "The calculator starts from your BMR Calculator result and multiplies it by a factor for how active a typical week actually is — not how active you'd like to be. Picking the wrong level here is the single most common reason TDEE numbers disappoint people: most desk workers overestimate themselves by a full tier.",
        ],
        list: [
          "Sedentary (×1.2): desk job, little or no deliberate exercise.",
          "Lightly active (×1.375): light exercise 1–3 days a week.",
          "Moderately active (×1.55): moderate exercise 3–5 days a week.",
          "Very active (×1.725): hard exercise 6–7 days a week.",
          "Extra active (×1.9): a physically demanding job on top of hard training.",
        ],
      },
      {
        heading: "Why this figure drifts over a few months",
        paragraphs: [
          "TDEE isn't fixed — it moves as your weight, muscle mass and even the season change, so the figure you get today is a snapshot, not a permanent target. If you've been eating at a steady calorie level for a few weeks without the expected weight change, that's a cue to recalculate rather than assume the formula was wrong from the start.",
        ],
      },
    ],
    faqs: [
      { q: "How do I use TDEE to lose weight?", a: "Eat below your TDEE. A 500 kcal daily deficit leads to about 0.5 kg (1 lb) loss per week." },
      { q: "Is TDEE the same as maintenance calories?", a: "Yes. Eating at your TDEE should keep your weight stable." },
      { q: "I picked \"moderately active\" but I'm not losing weight — what now?", a: "Drop to the activity level below it and recalculate. Most people sit a full tier lower than they think once they count an honest weekly average rather than their best days." },
    ],
    related: rel("tdee-calculator"),
    keywords: ["tdee calculator", "total daily energy expenditure calculator", "tdee calculator for weight loss", "maintenance calories calculator", "tdee activity multiplier"],
  },
  {
    slug: "macro-calculator",
    category: "health",
    name: "Macro Calculator",
    h1: "Macro Calculator",
    title: "Macro Calculator Online Free – Protein, Carbs, Fat",
    updated: "2026-12-09",
    metaDescription:
      "Calculate daily protein, carbohydrate and fat targets in grams for weight loss, maintenance or muscle gain.",
    short: "Daily protein, carbs and fat in grams for your goal.",
    intro: "Short answer: enter your details, activity level and goal (lose, maintain, gain) below and the calculator shows daily protein, carb and fat targets in grams — built on top of your TDEE, not a generic ratio.",
    widget: { type: "health", calc: "macro" },
    disclaimer: true,
    howTo: ["Enter your details and activity level.", "Choose your goal: lose, maintain or gain.", "Press “Calculate” to see grams and calories for each macro."],
    sections: [
      {
        heading: "How macros are calculated",
        list: [
          "Calories: your TDEE, minus 500 kcal to lose weight or plus 300 kcal to gain.",
          "Protein: 1.6 g per kg body weight (2.0 g/kg when losing weight, to help preserve muscle).",
          "Fat: 25% of calories (at least 0.6 g per kg).",
          "Carbohydrates: the remaining calories.",
          "Protein and carbohydrates have 4 kcal per gram; fat has 9 kcal per gram.",
        ],
      },
      {
        heading: "Treat the split as a starting ratio, not a contract",
        paragraphs: [
          "The 1.6–2.0 g/kg protein figure and 25% fat floor are reasonable defaults for most people training regularly, but a bodybuilder cutting for a show and someone just trying to eat a bit better don't need the same ratio. Nudge protein up if you're hungry between meals, or fat up if 25% leaves meals feeling unsatisfying — the calories matter more than hitting each gram exactly.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to hit my macros exactly?", a: "No. Staying within about 10% of each target on most days is enough for good results." },
      { q: "Is this suitable for keto?", a: "No. Keto diets use very low carbohydrate targets, which this calculator does not apply." },
      { q: "Why is my protein target higher than the general RDA?", a: "The RDA of 0.8 g/kg is a minimum to avoid deficiency, not an optimal intake for someone exercising. 1.6–2.2 g/kg is the range most sports-nutrition research supports for building or preserving muscle." },
    ],
    related: rel("macro-calculator"),
    keywords: ["macro calculator", "macro calculator online", "macro calculator for fat loss", "macro calculator iifym", "macro calculator by goal"],
  },
  {
    slug: "protein-calculator",
    category: "health",
    name: "Protein Calculator",
    h1: "Protein Calculator",
    title: "Protein Calculator Online – Daily Grams by Weight & Goal",
    updated: "2026-12-09",
    metaDescription:
      "Protein calculator online, free: enter weight, activity and goal to get a daily gram range from 0.8 to 2.2 g per kg — plus how to split it across meals.",
    short: "Daily protein needs for your weight and goal.",
    intro:
      "Short answer: a sedentary adult needs about 0.8 g of protein per kg of body weight daily (the RDA minimum); someone training regularly needs 1.2–1.6 g/kg; someone building muscle or cutting fat while training needs 1.6–2.2 g/kg. Enter your numbers below for an exact range tailored to your weight and goal.",
    widget: { type: "health", calc: "protein" },
    disclaimer: true,
    howTo: ["Enter your weight.", "Choose your activity and goal.", "Press “Calculate” to see your daily protein range."],
    sections: [
      {
        heading: "Protein guidelines used",
        list: [
          "Minimum for sedentary adults: 0.8 g per kg (the RDA).",
          "Regular exercise: 1.2–1.6 g per kg.",
          "Building muscle or losing fat while training: 1.6–2.2 g per kg.",
          "Older adults (65+): at least 1.0–1.2 g per kg is often recommended.",
        ],
      },
      {
        heading: "Spreading protein across meals",
        paragraphs: [
          "Dividing your protein across 3–5 meals of about 20–40 g each is a practical way to reach your target, rather than trying to eat it all at dinner. Good sources include eggs, dairy, fish, chicken, lentils, beans, tofu and Greek yogurt.",
        ],
      },
      {
        heading: "Protein calculator for weight loss specifically",
        paragraphs: [
          "This is where protein matters most and is easiest to under-eat. On a calorie deficit your body will pull from muscle as well as fat unless protein intake is high enough to protect it — which is why the calculator pushes the range up toward 2.0–2.2 g/kg specifically for a cutting goal, higher than the 1.6 g/kg that's enough just to maintain.",
        ],
      },
      {
        heading: "Why this differs from a generic online protein calculator",
        paragraphs: [
          "Many protein calculators online give one flat number regardless of activity, which overstates the need for a sedentary person and understates it for someone training hard. This one asks for both activity level and goal (maintain, build muscle, lose fat) before showing a range, because those two inputs move the target by more than a full gram per kilogram.",
        ],
      },
    ],
    faqs: [
      { q: "Can too much protein be harmful?", a: "Intakes up to about 2.2 g/kg are considered safe for healthy adults. People with kidney disease should consult a doctor." },
      { q: "Should I use my current or goal weight?", a: "If you have a lot of weight to lose, using your goal weight gives a more realistic target." },
      { q: "How much protein do I need to build muscle?", a: "Most research on resistance-trained adults points to 1.6–2.2 g per kg of body weight per day; eating well above that range hasn't been shown to build muscle any faster." },
      { q: "Is this protein target per day or per meal?", a: "Per day. Split it across your meals rather than trying to hit it in one sitting — see \"Spreading protein across meals\" above." },
      { q: "How much protein do I need per day to lose weight?", a: "Typically 1.6–2.2 g per kg of your goal weight — higher than maintenance level, because a calorie deficit otherwise pulls from muscle as well as fat." },
    ],
    related: rel("protein-calculator"),
    keywords: ["protein calculator", "protein calculator online", "intake protein calculator", "protein calculator lose weight", "protein calculator to lose weight"],
  },
  {
    slug: "calorie-deficit-calculator",
    category: "health",
    name: "Calorie Deficit Calculator",
    h1: "Calorie Deficit Calculator",
    title: "Free Calorie Deficit Calculator – Weight Loss Timeline",
    updated: "2026-12-09",
    metaDescription:
      "Find how many calories to eat to lose 0.25–1 kg (0.5–2 lb) per week and how long it takes to reach your goal weight.",
    short: "Daily calories and timeline to reach your goal weight.",
    intro: "Short answer: enter your details, activity level, goal weight and a weekly loss rate below, and the calculator shows your daily calorie target plus an estimated date to reach your goal — built from a roughly 550 kcal/day deficit per 0.5 kg of weekly loss.",
    widget: { type: "health", calc: "deficit" },
    popular: true,
    disclaimer: true,
    howTo: [
      "Enter your details, activity level and goal weight.",
      "Choose a weekly weight loss rate.",
      "Press “Calculate” to see daily calories, the deficit and an estimated timeline.",
    ],
    sections: [
      {
        heading: "How the deficit is calculated",
        paragraphs: [
          "About 7,700 kcal corresponds to 1 kg of body fat (3,500 kcal per pound). A weekly loss of 0.5 kg therefore requires an average deficit of about 550 kcal per day below your TDEE.",
          "Real weight loss slows over time because a lighter body needs fewer calories. Recalculate every 4–5 kg (10 lb) lost.",
        ],
      },
      {
        heading: "Choosing a safe rate",
        paragraphs: [
          "Losing about 0.5–1% of body weight per week is widely considered sustainable. Faster rates increase muscle loss and are harder to maintain. If a target falls below 1,200 kcal (women) or 1,500 kcal (men), the calculator shows a warning.",
        ],
      },
    ],
    faqs: [
      { q: "What is a good calorie deficit?", a: "300–500 kcal per day suits most people and leads to steady, sustainable weight loss." },
      { q: "Is the goal date exact?", a: "No. It is a simple projection. Water weight and metabolic adaptation make real progress uneven." },
    ],
    related: rel("calorie-deficit-calculator"),
    keywords: ["calorie deficit calculator", "online calorie deficit calculator", "free calorie deficit calculator", "calorie deficit calculator for weight loss", "calorie deficit calculator weight loss"],
  },
  {
    slug: "ideal-weight-calculator",
    category: "health",
    name: "Ideal Weight Calculator",
    h1: "Ideal Weight Calculator",
    title: "What Is My Ideal Weight? Calculator by Height (kg & lb)",
    updated: "2026-12-09",
    metaDescription:
      "What is my ideal weight? Enter your height and sex to see four medical formulas (Devine, Robinson, Miller, Hamwi) plus the healthy BMI range side by side.",
    short: "Healthy weight range for your height.",
    intro:
      "Short answer: there is no single \"ideal weight\" number — four widely used formulas (Devine, Robinson, Miller, Hamwi) each give a slightly different estimate for the same height, which is why this page shows all four side by side next to the healthy BMI range, rather than picking one.",
    widget: { type: "health", calc: "ideal-weight" },
    disclaimer: true,
    howTo: ["Enter your sex and height.", "Press “Calculate” to see results from each formula and the healthy BMI range."],
    sections: [
      {
        heading: "Formulas used",
        paragraphs: ["Each formula starts from a base weight at 5 feet (152.4 cm) and adds weight per inch above that:"],
        list: [
          "Devine (1974): men 50 kg + 2.3 kg/inch; women 45.5 kg + 2.3 kg/inch.",
          "Robinson (1983): men 52 kg + 1.9 kg/inch; women 49 kg + 1.7 kg/inch.",
          "Miller (1983): men 56.2 kg + 1.41 kg/inch; women 53.1 kg + 1.36 kg/inch.",
          "Hamwi (1964): men 48 kg + 2.7 kg/inch; women 45.5 kg + 2.2 kg/inch.",
        ],
      },
      {
        heading: "Why these formulas disagree with each other",
        paragraphs: [
          "All four were written decades ago to help dose medication by body weight, not to define fitness — none of them know whether a given kilogram is muscle or fat, or how broad someone's frame is. That's precisely why a single number from any one of them is worth less than seeing where all four land, alongside the healthy BMI range (18.5–24.9) as a broader, more practical target.",
        ],
      },
      {
        heading: "What to do if the range feels too low",
        paragraphs: [
          "Athletes and anyone who trains with weights regularly often sit comfortably above every formula here, simply because muscle weighs more than the fat it replaced — that's a sign to trust how you look and perform over the number, not a sign something is wrong with you. The healthy BMI range is the more forgiving check in that case.",
        ],
      },
    ],
    faqs: [
      { q: "What is my ideal weight?", a: "It depends on which formula you ask: Devine, Robinson, Miller and Hamwi each give a different number for the same height and sex. Enter your height above to see all four plus the healthy BMI range, instead of relying on one figure." },
      { q: "Which formula is best?", a: "None is clearly best. Looking at the range across formulas and the BMI range is more useful than any single result." },
      { q: "Does this work for very short people?", a: "The formulas are designed for heights above 5 feet (152 cm). Below that, use the BMI range." },
      { q: "I'm more muscular than average and my \"ideal weight\" looks too low — what should I do?", a: "Lean on the healthy BMI range (18.5–24.9) instead of any single formula's number; none of these formulas can tell muscle from fat, so a muscular build will naturally read above all four." },
      { q: "Is ideal weight the same for men and women at the same height?", a: "No. Every formula here gives a lower base weight for women than men at the same height, reflecting typical differences in frame and body composition." },
    ],
    related: rel("ideal-weight-calculator"),
    keywords: ["ideal weight calculator", "what is my ideal weight calculator", "ideal weight calculator women", "ideal weight calculator in kg", "ideal weight calculator men"],
  },
];
