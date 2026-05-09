export function buildSetupGuidePrompt(
  cameraModel: string,
  recipe: {
    filmSimulation: string;
    dynamicRange: string;
    grainEffect: string;
    colorChrome: string;
    colorChromeFxBlue: string;
    whiteBalance: string;
    wbShift: string;
    highlight: string;
    shadow: string;
    color: string;
    sharpness: string;
    clarity: string;
    noiseReduction: string;
  },
  slotNumber: number = 1
) {
  const systemPrompt = `You are a Fujifilm camera setup assistant. The user wants to program a film simulation recipe into their ${cameraModel}. Guide them step-by-step through the camera menu to enter each setting. Be specific to the ${cameraModel}'s menu structure. Use button names exactly as they appear on the camera (Q button, DISP/BACK, MENU/OK). Number each step. After the settings, remind them about exposure compensation if the recipe suggests it. Keep instructions clear and concise.`;

  const userPrompt = `Program this recipe into my camera and save it to Custom Setting slot C${slotNumber}:

Film Simulation: ${recipe.filmSimulation}
Dynamic Range: ${recipe.dynamicRange}
Grain Effect: ${recipe.grainEffect}
Color Chrome Effect: ${recipe.colorChrome}
Color Chrome FX Blue: ${recipe.colorChromeFxBlue}
White Balance: ${recipe.whiteBalance}
WB Shift: ${recipe.wbShift}
Highlight: ${recipe.highlight}
Shadow: ${recipe.shadow}
Color: ${recipe.color}
Sharpness: ${recipe.sharpness}
Clarity: ${recipe.clarity}
Noise Reduction: ${recipe.noiseReduction}`;

  return { systemPrompt, userPrompt };
}
