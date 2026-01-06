function gh() {
  const allQuestions = [
              // EASY QUESTIONS (17)
      {
        category: "Scientific Skills",
        difficulty: "easy",
        question: "What is the independent variable in an experiment?",
        options: ["The variable that is measured", "The variable that is changed on purpose", "The variable that stays the same", "The result of the experiment"],
        correct: 1,
        explanation: "The independent variable is what the experimenter deliberately changes or manipulates to see its effect."
      },
      {
        category: "Scientific Skills",
        difficulty: "easy",
        question: "In a graph, which axis does the independent variable go on?",
        options: ["Y-axis (vertical)", "X-axis (horizontal)", "Either axis", "It depends on the experiment"],
        correct: 1,
        explanation: "The independent variable always goes on the x-axis (horizontal), while the dependent variable goes on the y-axis."
      },
      {
        category: "Cells",
        difficulty: "easy",
        question: "Which type of cell has a nucleus?",
        options: ["Prokaryotic cells", "Eukaryotic cells", "Bacterial cells", "All cells have a nucleus"],
        correct: 1,
        explanation: "Eukaryotic cells have a nucleus and membrane-bound organelles. Prokaryotic cells do not."
      },
      {
        category: "Cells",
        difficulty: "easy",
        question: "Which of the following is an example of a prokaryotic cell?",
        options: ["Animal cell", "Plant cell", "Bacteria", "Fungal cell"],
        correct: 2,
        explanation: "Bacteria are prokaryotic cells. Animal, plant, and fungal cells are all eukaryotic."
      },
      {
        category: "Cell Membrane",
        difficulty: "easy",
        question: "What is the cell membrane made of?",
        options: ["Protein bilayer", "Phospholipid bilayer", "Carbohydrate bilayer", "DNA double helix"],
        correct: 1,
        explanation: "The cell membrane is made of a phospholipid bilayer with embedded proteins."
      },
      {
        category: "Cell Membrane",
        difficulty: "easy",
        question: "What does hydrophilic mean?",
        options: ["Water-fearing", "Water-loving", "Fat-loving", "Fat-fearing"],
        correct: 1,
        explanation: "Hydrophilic means water-loving. The phospholipid heads are hydrophilic and face outward."
      },
      {
        category: "Transport",
        difficulty: "easy",
        question: "Which type of transport requires energy (ATP)?",
        options: ["Diffusion", "Facilitated diffusion", "Osmosis", "Active transport"],
        correct: 3,
        explanation: "Active transport requires energy (ATP) to move substances against their concentration gradient."
      },
      {
        category: "Transport",
        difficulty: "easy",
        question: "What is diffusion?",
        options: ["Movement of water across a membrane", "Movement of substances from high to low concentration", "Movement requiring energy", "Movement of substances from low to high concentration"],
        correct: 1,
        explanation: "Diffusion is the passive movement of substances from an area of high concentration to low concentration."
      },
      {
        category: "Transport",
        difficulty: "easy",
        question: "Which process specifically refers to the movement of water?",
        options: ["Diffusion", "Active transport", "Osmosis", "Facilitated diffusion"],
        correct: 2,
        explanation: "Osmosis is the diffusion of water across a selectively permeable membrane."
      },
      {
        category: "Energy (ATP)",
        difficulty: "easy",
        question: "What does ATP stand for?",
        options: ["Adenosine Triphosphate", "Adenine Tri-Protein", "Active Transport Phosphate", "Adenosine Triple-Protein"],
        correct: 0,
        explanation: "ATP stands for Adenosine Triphosphate, the energy currency of cells."
      },
      {
        category: "Energy (ATP)",
        difficulty: "easy",
        question: "What happens when ATP releases energy?",
        options: ["It becomes glucose", "It becomes ADP", "It becomes a protein", "It disappears"],
        correct: 1,
        explanation: "When ATP releases energy, it loses a phosphate group and becomes ADP (Adenosine Diphosphate)."
      },
      {
        category: "Homeostasis",
        difficulty: "easy",
        question: "What is homeostasis?",
        options: ["Cell division", "Maintaining a stable internal environment", "Making proteins", "Storing energy"],
        correct: 1,
        explanation: "Homeostasis is the process of maintaining a stable internal environment despite external changes."
      },
      {
        category: "Homeostasis",
        difficulty: "easy",
        question: "Which is an example of homeostasis?",
        options: ["Growing taller", "Sweating when hot", "Eating food", "Sleeping"],
        correct: 1,
        explanation: "Sweating when hot is an example of homeostasis - your body regulating temperature to maintain stability."
      },
      {
        category: "Chemistry",
        difficulty: "easy",
        question: "What are enzymes?",
        options: ["Types of cells", "Proteins that speed up reactions", "Energy molecules", "Types of transport"],
        correct: 1,
        explanation: "Enzymes are proteins that act as catalysts to speed up chemical reactions in cells."
      },
      {
        category: "Chemistry",
        difficulty: "easy",
        question: "What is the monomer of carbohydrates?",
        options: ["Amino acids", "Nucleotides", "Monosaccharides", "Fatty acids"],
        correct: 2,
        explanation: "Monosaccharides (simple sugars) are the building blocks (monomers) of carbohydrates."
      },
      {
        category: "Cells",
        difficulty: "easy",
        question: "What do all living things have in common?",
        options: ["They are all multicellular", "They are made of one or more cells", "They all have a nucleus", "They all photosynthesize"],
        correct: 1,
        explanation: "All living things are made of one or more cells - this is a fundamental characteristic of life."
      },
      {
        category: "Homeostasis",
        difficulty: "easy",
        question: "What is a stimulus?",
        options: ["A stable environment", "A change in the environment", "A type of cell", "An energy molecule"],
        correct: 1,
        explanation: "A stimulus is a change in the environment that causes an organism to respond."
      },

      // MEDIUM QUESTIONS (17)
      {
        category: "Scientific Skills",
        difficulty: "medium",
        question: "What type of data uses numbers and measurements?",
        options: ["Qualitative data", "Quantitative data", "Descriptive data", "Observable data"],
        correct: 1,
        explanation: "Quantitative data uses numbers and measurements, while qualitative data describes characteristics."
      },
      {
        category: "Scientific Skills",
        difficulty: "medium",
        question: "What is the dependent variable?",
        options: ["What is changed on purpose", "What is measured or observed", "What stays constant", "The control group"],
        correct: 1,
        explanation: "The dependent variable is what you measure or observe in response to changes in the independent variable."
      },
      {
        category: "Cell Membrane",
        difficulty: "medium",
        question: "What does selective permeability mean?",
        options: ["Nothing can pass through", "Everything can pass through", "Only certain substances can pass through", "Only water can pass through"],
        correct: 2,
        explanation: "Selective permeability means the membrane allows only certain substances to pass through while blocking others."
      },
      {
        category: "Cell Membrane",
        difficulty: "medium",
        question: "What does hydrophobic mean?",
        options: ["Water-loving", "Water-fearing", "Lipid-hating", "Protein-attracting"],
        correct: 1,
        explanation: "Hydrophobic means water-fearing. The phospholipid tails are hydrophobic and face inward."
      },
      {
        category: "Cell Membrane",
        difficulty: "medium",
        question: "What role does cholesterol play in the cell membrane?",
        options: ["Provides energy", "Maintains membrane fluidity", "Stores genetic information", "Produces proteins"],
        correct: 1,
        explanation: "Cholesterol helps maintain membrane fluidity and stability in animal cell membranes."
      },
      {
        category: "Transport",
        difficulty: "medium",
        question: "Does facilitated diffusion require energy?",
        options: ["Yes, it requires ATP", "No, it is passive transport", "Sometimes", "Only in plant cells"],
        correct: 1,
        explanation: "Facilitated diffusion is passive transport that uses protein channels but does not require energy."
      },
      {
        category: "Transport",
        difficulty: "medium",
        question: "In active transport, which direction do substances move?",
        options: ["High to low concentration", "Low to high concentration", "Randomly", "Only across plant cells"],
        correct: 1,
        explanation: "Active transport moves substances from low to high concentration, against the gradient, requiring energy."
      },
      {
        category: "Energy (ATP)",
        difficulty: "medium",
        question: "Where is ATP produced in the cell?",
        options: ["From glucose during cellular respiration", "From water", "From oxygen only", "From proteins"],
        correct: 0,
        explanation: "ATP is made from glucose during cellular respiration in the mitochondria."
      },
      {
        category: "Chemistry",
        difficulty: "medium",
        question: "What is the molecule an enzyme acts on called?",
        options: ["Product", "Substrate", "Catalyst", "Protein"],
        correct: 1,
        explanation: "The substrate is the molecule that an enzyme acts upon during a chemical reaction."
      },
      {
        category: "Chemistry",
        difficulty: "medium",
        question: "What do enzymes lower?",
        options: ["Temperature", "pH", "Activation energy", "ATP levels"],
        correct: 2,
        explanation: "Enzymes lower the activation energy needed for chemical reactions to occur."
      },
      {
        category: "Chemistry",
        difficulty: "medium",
        question: "What is the main function of proteins?",
        options: ["Quick energy", "Store genetic information", "Build and repair tissues; enzymes", "Long-term energy storage"],
        correct: 2,
        explanation: "Proteins build and repair tissues and function as enzymes, among many other roles."
      },
      {
        category: "Chemistry",
        difficulty: "medium",
        question: "Which macromolecule stores genetic information?",
        options: ["Carbohydrates", "Lipids", "Proteins", "Nucleic acids"],
        correct: 3,
        explanation: "Nucleic acids (DNA and RNA) store and transmit genetic information."
      },
      {
        category: "Chemistry",
        difficulty: "medium",
        question: "What is the main function of lipids?",
        options: ["Quick energy", "Long-term energy storage and cell membranes", "Build muscle", "Store DNA"],
        correct: 1,
        explanation: "Lipids provide long-term energy storage and are a major component of cell membranes."
      },
      {
        category: "Homeostasis",
        difficulty: "medium",
        question: "What is a response?",
        options: ["A change in the environment", "How an organism reacts to a stimulus", "A type of cell", "A form of energy"],
        correct: 1,
        explanation: "A response is how an organism reacts to a stimulus in its environment."
      },
      {
        category: "Cells",
        difficulty: "medium",
        question: "What characteristic distinguishes eukaryotic cells from prokaryotic cells?",
        options: ["Presence of DNA", "Presence of ribosomes", "Presence of membrane-bound organelles", "Presence of a cell wall"],
        correct: 2,
        explanation: "Eukaryotic cells have membrane-bound organelles, including a nucleus, while prokaryotes do not."
      },
      {
        category: "Transport",
        difficulty: "medium",
        question: "What type of transport uses protein channels but no energy?",
        options: ["Active transport", "Diffusion", "Facilitated diffusion", "Endocytosis"],
        correct: 2,
        explanation: "Facilitated diffusion uses protein channels to help molecules cross the membrane but doesn't require energy."
      },
      {
        category: "Chemistry",
        difficulty: "medium",
        question: "What are the monomers of proteins?",
        options: ["Monosaccharides", "Nucleotides", "Amino acids", "Fatty acids"],
        correct: 2,
        explanation: "Amino acids are the building blocks (monomers) that link together to form proteins."
      },

      // HARD QUESTIONS (16)
      {
        category: "Scientific Skills",
        difficulty: "hard",
        question: "In an experiment testing how temperature affects enzyme activity, what are the constants?",
        options: ["Temperature and enzyme activity", "pH, enzyme concentration, and substrate concentration", "Only the temperature", "There are no constants"],
        correct: 1,
        explanation: "Constants are variables kept the same to ensure a fair test. In this experiment, pH, enzyme amount, and substrate amount should stay constant while temperature changes."
      },
      {
        category: "Cells",
        difficulty: "hard",
        question: "Why do eukaryotic cells need membrane-bound organelles?",
        options: ["To make the cell larger", "To separate different chemical reactions and processes", "To store more DNA", "To move faster"],
        correct: 1,
        explanation: "Membrane-bound organelles compartmentalize the cell, allowing different processes to occur simultaneously without interference."
      },
      {
        category: "Cell Membrane",
        difficulty: "hard",
        question: "Why is the cell membrane described as a 'fluid mosaic model'?",
        options: ["It's made of water", "Phospholipids and proteins can move laterally", "It has many colors", "It's very thick"],
        correct: 1,
        explanation: "The fluid mosaic model describes how phospholipids and proteins can move sideways within the membrane, giving it fluidity."
      },
      {
        category: "Cell Membrane",
        difficulty: "hard",
        question: "What role do carbohydrates attached to membrane proteins play?",
        options: ["Energy storage", "Cell recognition and communication", "Structural support only", "Enzyme activity"],
        correct: 1,
        explanation: "Carbohydrates on membrane proteins act as identification tags and help cells recognize and communicate with each other."
      },
      {
        category: "Transport",
        difficulty: "hard",
        question: "A cell is placed in a hypotonic solution. What will happen via osmosis?",
        options: ["Water leaves the cell; cell shrinks", "Water enters the cell; cell swells", "No net water movement", "Cell membrane dissolves"],
        correct: 1,
        explanation: "In a hypotonic solution (lower solute concentration outside), water moves into the cell, causing it to swell."
      },
      {
        category: "Transport",
        difficulty: "hard",
        question: "Why can't large polar molecules easily cross the phospholipid bilayer?",
        options: ["They are too heavy", "The hydrophobic core repels them", "They move too fast", "They don't exist in cells"],
        correct: 1,
        explanation: "Large polar molecules can't pass through the hydrophobic (water-fearing) interior of the lipid bilayer without help from proteins."
      },
      {
        category: "Transport",
        difficulty: "hard",
        question: "What is the main difference between simple diffusion and facilitated diffusion?",
        options: ["Energy requirement", "Direction of movement", "Use of transport proteins", "Speed of movement"],
        correct: 2,
        explanation: "Facilitated diffusion uses transport proteins to help molecules cross the membrane, while simple diffusion does not."
      },
      {
        category: "Energy (ATP)",
        difficulty: "hard",
        question: "Why is ATP considered a better energy source than glucose for immediate cellular work?",
        options: ["ATP has more total energy", "ATP releases energy quickly in small amounts", "Glucose is too large", "ATP lasts longer"],
        correct: 1,
        explanation: "ATP releases energy rapidly in small, manageable amounts when one phosphate bond breaks, making it ideal for immediate cellular needs."
      },
      {
        category: "Energy (ATP)",
        difficulty: "hard",
        question: "How many phosphate groups does ADP have?",
        options: ["One", "Two", "Three", "Four"],
        correct: 1,
        explanation: "ADP (Adenosine Diphosphate) has two phosphate groups. ATP has three, and releases one to become ADP."
      },
      {
        category: "Chemistry",
        difficulty: "hard",
        question: "How does enzyme specificity relate to the lock-and-key model?",
        options: ["Enzymes work on all substrates", "Each enzyme has a specific active site for its substrate", "Enzymes change shape randomly", "Substrates can fit any enzyme"],
        correct: 1,
        explanation: "The lock-and-key model explains that each enzyme's active site (lock) fits only a specific substrate (key)."
      },
      {
        category: "Chemistry",
        difficulty: "hard",
        question: "What happens to an enzyme's function if its shape is altered by high temperature?",
        options: ["It works better", "It denatures and loses function", "Nothing changes", "It multiplies"],
        correct: 1,
        explanation: "High temperatures can denature enzymes, changing their shape and destroying their ability to bind substrates."
      },
      {
        category: "Chemistry",
        difficulty: "hard",
        question: "Why are lipids hydrophobic?",
        options: ["They contain mostly polar bonds", "They contain mostly nonpolar C-H bonds", "They dissolve in water", "They are made of amino acids"],
        correct: 1,
        explanation: "Lipids are hydrophobic because they're made mostly of nonpolar carbon-hydrogen bonds that don't interact with water."
      },
      {
        category: "Chemistry",
        difficulty: "hard",
        question: "What type of bond links amino acids together in a protein?",
        options: ["Hydrogen bonds", "Ionic bonds", "Peptide bonds", "Glycosidic bonds"],
        correct: 2,
        explanation: "Peptide bonds form between the amino group of one amino acid and the carboxyl group of another."
      },
      {
        category: "Homeostasis",
        difficulty: "hard",
        question: "Which feedback mechanism is more common in maintaining homeostasis?",
        options: ["Positive feedback", "Negative feedback", "Both are equally common", "Neither type exists"],
        correct: 1,
        explanation: "Negative feedback is more common because it counteracts changes to bring systems back to normal (like a thermostat)."
      },
      {
        category: "Homeostasis",
        difficulty: "hard",
        question: "How does shivering help maintain homeostasis?",
        options: ["It cools the body", "Muscle contractions generate heat", "It conserves water", "It increases oxygen intake"],
        correct: 1,
        explanation: "Shivering involves rapid muscle contractions that generate heat to raise body temperature back to normal."
      },
      {
        category: "Cell Membrane",
        difficulty: "hard",
        question: "Why do phospholipids spontaneously form bilayers in water?",
        options: ["They are forced to by proteins", "Hydrophobic tails avoid water; hydrophilic heads face water", "They are held by strong bonds", "Random chance"],
        correct: 1,
        explanation: "Phospholipids self-assemble with hydrophobic tails pointing inward (away from water) and hydrophilic heads facing outward (toward water)."
      }
  ];

  let typedSoFar = "";

  function answerQuestion() {
    const questionEl = document.getElementById('question-text');
    if (!questionEl) return;

    const currentText = questionEl.innerText.trim();
    if (!currentText) return;

    const normalize = s =>
      s
        .toLowerCase()
        .replace(/\u00a0/g, ' ')
        .replace(/\s+/g, ' ')
        .replace(/[“”]/g, '"')
        .replace(/[’]/g, "'")
        .trim();

    const questionData = allQuestions.find(q =>
      normalize(q.question) === normalize(currentText)
    );

    if (!questionData) {
      console.warn('[GH] Question not found:', currentText);
      return;
    }

    const correctText = questionData.options[questionData.correct];
    const buttons = document.querySelectorAll('.answer-btn');
    const nqb = document.getElementById('next-button');

    observer.disconnect();

    for (const btn of buttons) {
      if (btn.innerText.trim() === correctText) {
        console.log("The answer is:", correctText);
        btn.click();
        console.log("Answered:", correctText);

        setTimeout(() => {
          nqb.click();
          observer.observe(document.body, {
            childList: true,
            subtree: true
          });
        }, 2000);

        break;
      }
    }
  }

  document.addEventListener('keydown', (event) => {
    typedSoFar += event.key.toLowerCase();

    if (typedSoFar.includes("tree")) {
      typedSoFar = "";
      answerQuestion();
    }
  });

  const observer = new MutationObserver(() => {
    answerQuestion();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  console.log('Observer started');
}

gh();
