export const KEYWORDS = [
  { id: 'insects', label: '昆虫 (Insects)', icon: '🐞', gameType: 'match' },
  { id: 'flowers', label: '花卉 (Flowers)', icon: '🌸', gameType: 'match' },
  { id: 'climate', label: '气候 (Climate)', icon: '⛈️', gameType: 'match' },
  { id: 'plants', label: '植物瓜果 (Plants & Fruits)', icon: '🍎', gameType: 'slice' },
  { id: 'ai', label: '人工智能 (AI)', icon: '🤖', gameType: 'match' },
];

export const PAPERS = [
  // Insects & AI
  { id: 1, title: "Deep Learning for Insect Species Identification", keywords: ['insects', 'ai'], content: "Using CNNs to classify 5000 species of beetles..." },
  { id: 2, title: "Automated Beehive Monitoring with AI", keywords: ['insects', 'ai'], content: "Computer vision systems for tracking bee health..." },
  { id: 3, title: "AI-Driven Pest Control Strategies", keywords: ['insects', 'ai', 'plants'], content: "Minimizing pesticide use through targeted AI intervention..." },

  // Climate & AI
  { id: 4, title: "Predicting Climate Change Patterns with Neural Networks", keywords: ['climate', 'ai'], content: "Long-term forecasting models..." },
  { id: 5, title: "Optimizing Renewable Energy via Machine Learning", keywords: ['climate', 'ai'], content: "Smart grid adjustments..." },
  { id: 6, title: "AI Analysis of Satellite Imagery for Deforestation", keywords: ['climate', 'ai', 'plants'], content: "Tracking Amazon rainforest loss..." },

  // Flowers & Climate
  { id: 7, title: "Impact of Global Warming on Flowering Times", keywords: ['flowers', 'climate'], content: "Phenological shifts in temperate zones..." },
  { id: 8, title: "Drought Resistance in Ornamental Flowers", keywords: ['flowers', 'climate'], content: "Genetic traits for survival..." },
  { id: 9, title: "Floral Scent Composition Under Elevated CO2", keywords: ['flowers', 'climate'], content: "How pollution changes smell..." },

  // Insects & Flowers
  { id: 10, title: "Pollinator Preferences: Bees vs Butterflies", keywords: ['insects', 'flowers'], content: "Color attraction studies..." },
  { id: 11, title: "The Symbiosis of Orchids and Mantises", keywords: ['insects', 'flowers'], content: "Predatory mimicry in petals..." },
  { id: 12, title: "Decline of Wildflower Meadows and Insect Biomass", keywords: ['insects', 'flowers', 'climate'], content: "Ecosystem collapse risks..." },

  // Plants (Fruits) & Climate
  { id: 13, title: "Climate Resilience in Citrus Farming", keywords: ['plants', 'climate'], content: "Growing oranges in hotter climates..." },
  { id: 14, title: "The Effect of Rainfall on Strawberry Yields", keywords: ['plants', 'climate'], content: "Water saturation studies..." },
  { id: 15, title: "Vineyard Adaptations to Changing Temperatures", keywords: ['plants', 'climate'], content: "Grape production shifts..." },

  // Pure Categories - Insects
  { id: 16, title: "Social Structures of Ant Colonies", keywords: ['insects'], content: "Hierarchy and chemical signaling..." },
  { id: 17, title: "Migration Patterns of Monarch Butterflies", keywords: ['insects', 'climate'], content: "Navigating across continents..." },
  { id: 18, title: "The Biomechanics of Grasshopper Jumping", keywords: ['insects'], content: "Muscle efficiency analysis..." },
  { id: 19, title: "Mosquito Borne Diseases: A Global Review", keywords: ['insects'], content: "Malaria and Dengue prevention..." },
  { id: 20, title: "Evolution of Beetle Exoskeletons", keywords: ['insects'], content: "Defense mechanisms..." },

  // Pure Categories - Flowers
  { id: 21, title: "Genetic Mapping of Roses", keywords: ['flowers'], content: "CRISPR applications in horticulture..." },
  { id: 22, title: "The Language of Flowers: Victorian vs Modern", keywords: ['flowers'], content: "Cultural significance..." },
  { id: 23, title: "Rare Alpine Flowers of the Himalayas", keywords: ['flowers'], content: "Conservation efforts..." },
  { id: 24, title: "Hydroponic Tulips: A Feasibility Study", keywords: ['flowers', 'plants'], content: "Soil-less cultivation..." },
  { id: 25, title: "Medicinal Properties of Lotus Extracts", keywords: ['flowers', 'plants'], content: "Pharmacological review..." },

  // Pure Categories - Climate
  { id: 26, title: "Ocean Acidification and Coral Reefs", keywords: ['climate'], content: "Marine biology crisis..." },
  { id: 27, title: "Urban Heat Islands: Mitigation Strategies", keywords: ['climate'], content: "City planning for cooler streets..." },
  { id: 28, title: "The Future of Arctic Ice Shelves", keywords: ['climate'], content: "Melting rates and sea level rise..." },
  { id: 29, title: "Carbon Capture Technologies 2026", keywords: ['climate'], content: "Engineering solutions..." },
  { id: 30, title: "Economic Impacts of Extreme Weather", keywords: ['climate'], content: "Insurance and risk assessment..." },

  // Pure Categories - Plants/Fruits (Specific Targets)
  { id: 31, title: "Heirloom Apple Varieties: A Genetic Archive", keywords: ['plants'], content: "Preserving Malus domestica diversity..." },
  { id: 32, title: "The Chemistry of Banana Ripening", keywords: ['plants'], content: "Ethylene gas dynamics..." },
  { id: 33, title: "Watermelon Grafting Techniques", keywords: ['plants'], content: "Disease resistance rootstocks..." },
  { id: 34, title: "Sustainable Grape Harvesting", keywords: ['plants'], content: "Robotics in vineyards..." },
  { id: 35, title: "Nutritional Profiles of Wild Berries", keywords: ['plants'], content: "Antioxidant analysis..." },
  { id: 36, title: "Citrus Greening Disease: New Cures", keywords: ['plants'], content: "Saving the orange industry..." },
  { id: 37, title: "Vertical Farming for Salad Greens", keywords: ['plants', 'ai'], content: "Automated urban agriculture..." },
  { id: 38, title: "The History of the Potato", keywords: ['plants'], content: "From the Andes to Ireland..." },
  { id: 39, title: "Strawberry Genomes and Sweetness", keywords: ['plants'], content: "Identifying sugar genes..." },
  { id: 40, title: "Avocado Cultivation in Arid Zones", keywords: ['plants', 'climate'], content: "Water management..." },

  // Pure Categories - AI
  { id: 41, title: "Large Language Models: Beyond Transformers", keywords: ['ai'], content: "Next-gen architectures..." },
  { id: 42, title: "Ethics of Autonomous Vehicles", keywords: ['ai'], content: "Moral decision making..." },
  { id: 43, title: "AI in Medical Diagnostics", keywords: ['ai'], content: "Radiology assistance..." },
  { id: 44, title: "Natural Language Processing for Ancient Texts", keywords: ['ai'], content: "Deciphering lost languages..." },
  { id: 45, title: "Reinforcement Learning in Robotics", keywords: ['ai'], content: "Dexterous manipulation..." },
  { id: 46, title: "Generative Art: Copyright and Creativity", keywords: ['ai'], content: "Legal frameworks..." },
  { id: 47, title: "Quantum Computing and AI", keywords: ['ai'], content: "Speed advantages..." },
  { id: 48, title: "Explainable AI (XAI)", keywords: ['ai'], content: "Black box transparency..." },
  { id: 49, title: "AI for Music Composition", keywords: ['ai'], content: "Algorithmic symphonies..." },
  { id: 50, title: "The Singularity: Fact or Fiction?", keywords: ['ai'], content: "Futuristic predictions..." },
];
