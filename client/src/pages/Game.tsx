import { useState, useEffect, useRef } from "react";
import ChefJadoo from "@/components/ChefJadoo";
import SpeechBubble from "@/components/SpeechBubble";
import CookingPot from "@/components/CookingPot";
import IngredientCard from "@/components/IngredientCard";
import MicrophoneButton from "@/components/MicrophoneButton";
import PhraseDisplay from "@/components/PhraseDisplay";
import RecipeCard from "@/components/RecipeCard";
import SillyItem from "@/components/SillyItem";
import BackgroundDecor from "@/components/BackgroundDecor";
import SvgLibrary from "@/components/SvgLibrary";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface Ingredient {
  id: string;
  svgId: string;
  englishName: string;
  hindiName: string;
  phrase: string;
  translation: string;
}

const allIngredients: Ingredient[] = [
  {
    id: "aloo",
    svgId: "svg-aloo",
    englishName: "Potato",
    hindiName: "aloo",
    phrase: "Mujhe aloo chahiye",
    translation: "I need a potato",
  },
  {
    id: "tamatar",
    svgId: "svg-tamatar",
    englishName: "Tomato",
    hindiName: "tamatar",
    phrase: "Mujhe tamatar chahiye",
    translation: "I need a tomato",
  },
  {
    id: "pyaaz",
    svgId: "svg-pyaaz",
    englishName: "Onion",
    hindiName: "pyaaz",
    phrase: "Mujhe pyaaz chahiye",
    translation: "I need an onion",
  },
  {
    id: "matar",
    svgId: "svg-matar",
    englishName: "Peas",
    hindiName: "matar",
    phrase: "Mujhe matar chahiye",
    translation: "I need peas",
  },
  {
    id: "makkhan",
    svgId: "svg-makkhan",
    englishName: "Butter",
    hindiName: "makkhan",
    phrase: "Mujhe makkhan chahiye",
    translation: "I need butter",
  },
  {
    id: "masala",
    svgId: "svg-masala",
    englishName: "Spices",
    hindiName: "masala",
    phrase: "Mujhe masala chahiye",
    translation: "I need spices",
  },
  {
    id: "pav",
    svgId: "svg-topi",
    englishName: "Bread",
    hindiName: "pav",
    phrase: "Mujhe pav chahiye",
    translation: "I need bread",
  },
  {
    id: "gobi",
    svgId: "svg-gobi",
    englishName: "Cauliflower",
    hindiName: "gobi",
    phrase: "Mujhe gobi chahiye",
    translation: "I need cauliflower",
  },
];

const ingredientKeywords: Record<string, string[]> = {
  aloo: ["आलू", "aloo", "alu", "potato", "पोटैटो", "पोटेटो"],
  tamatar: ["टमाटर", "tamatar", "tomato", "टोमैटो"],
  pyaaz: ["प्याज", "प्याज़", "pyaaz", "pyaz", "onion", "अनियन", "प्यार", "प्यास"],
  matar: ["मटर", "matar", "peas", "पीज़", "पीज"],
  makkhan: ["मक्खन", "मक्खान", "makkhan", "makhan", "butter", "बटर"],
  masala: ["मसाला", "masala", "spice", "spices", "स्पाइस", "स्पाइसेस"],
  pav: ["पाव", "pav", "bread", "ब्रेड"],
  gobi: ["गोभी", "gobi", "cauliflower", "कॉलीफ्लावर"],
};

const needPhrases = ["चाहिए", "चाहिये", "chahiye", "chahye", "need", "नीड"];

const recipeSteps: Ingredient[] = [
  allIngredients[0], // aloo
  allIngredients[1], // tamatar
  allIngredients[2], // pyaaz
  allIngredients[3], // matar
  allIngredients[5], // masala
  allIngredients[4], // makkhan
];

const wackyItems = [
  { svgId: "svg-aankh", name: "eyeball" },
  { svgId: "svg-keeda", name: "worm" },
  { svgId: "svg-mendhak", name: "frog" },
  { svgId: "svg-joota", name: "shoe" },
  { svgId: "svg-topi", name: "hat" },
];

type GameState = "ready" | "listening" | "success" | "mistake";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function Game() {
  const [recipeStepIndex, setRecipeStepIndex] = useState(0);
  const [gameState, setGameState] = useState<GameState>("ready");
  const [chefState, setChefState] = useState<"happy" | "confused" | "celebrating">("happy");
  const [chefMessage, setChefMessage] = useState("Let's cook Pav Bhaji!");
  const [showSparkles, setShowSparkles] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [sillyItem, setSillyItem] = useState<{ svgId: string; name: string } | null>(null);
  const [sillyEntering, setSillyEntering] = useState(false);
  const [sillyExiting, setSillyExiting] = useState(false);
  const [displayedIngredients, setDisplayedIngredients] = useState<Ingredient[]>([]);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();

  const currentIngredient = recipeSteps[recipeStepIndex];

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'hi-IN';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        console.log('Speech recognized:', transcript);
        handleSpeechResult(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setGameState("ready");
        toast({
          title: "Oops!",
          description: "Could not hear you. Please try again!",
          variant: "destructive",
        });
      };

      recognitionRef.current.onend = () => {
        if (gameState === "listening") {
          setGameState("ready");
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [recipeStepIndex, gameState]);

  useEffect(() => {
    if (!isGameComplete && currentIngredient) {
      updateDisplayedIngredients();
      setChefMessage("Theek hai!");
    }
  }, [recipeStepIndex, isGameComplete]);

  const updateDisplayedIngredients = () => {
    const distractors = allIngredients.filter(i => i.id !== currentIngredient.id);
    const shuffledDistractors = shuffleArray(distractors).slice(0, 2);
    const itemsToShow = shuffleArray([currentIngredient, ...shuffledDistractors]);
    setDisplayedIngredients(itemsToShow);
  };

  const handleSpeechResult = (transcript: string) => {
    const normalized = transcript
      .toLowerCase()
      .trim()
      .replace(/[।॥,.!?;:'"]/g, ' ')
      .replace(/\s+/g, ' ');
    
    console.log('Normalized transcript:', normalized);
    
    const ingredientMatches = ingredientKeywords[currentIngredient.id] || [];
    const hasIngredient = ingredientMatches.some(keyword => 
      normalized.includes(keyword.toLowerCase())
    );
    
    const hasNeedPhrase = needPhrases.some(phrase => 
      normalized.includes(phrase.toLowerCase())
    );
    
    console.log('Ingredient match:', hasIngredient, 'Need phrase:', hasNeedPhrase);
    
    if (hasIngredient && hasNeedPhrase) {
      handleSuccess();
    } else if (hasIngredient) {
      handleSuccess();
    } else {
      handleMistake();
    }
  };

  const handleSuccess = () => {
    setGameState("success");
    setChefState("celebrating");
    setChefMessage("Shaabaash!");
    setShowSparkles(true);
    
    toast({
      title: "Great job! 🎉",
      description: `You said it correctly!`,
    });

    setTimeout(() => {
      setShowSparkles(false);
      setChefState("happy");
      
      if (recipeStepIndex < recipeSteps.length - 1) {
        setRecipeStepIndex(recipeStepIndex + 1);
        setGameState("ready");
      } else {
        setIsGameComplete(true);
        setChefMessage("Yummy!");
      }
    }, 2500);
  };

  const handleMistake = () => {
    setGameState("mistake");
    setChefState("confused");
    setChefMessage("Arre nahin!");
    setShaking(true);
    
    const randomSilly = wackyItems[Math.floor(Math.random() * wackyItems.length)];
    setSillyItem(randomSilly);
    setSillyEntering(true);

    setTimeout(() => {
      setSillyEntering(false);
      setShaking(false);
    }, 700);

    setTimeout(() => {
      setSillyExiting(true);
      toast({
        title: `Oops! That's a ${randomSilly.name}, not a ${currentIngredient.englishName.toLowerCase()}!`,
        description: `Try again! Say: "${currentIngredient.phrase}"`,
      });
    }, 1200);

    setTimeout(() => {
      setSillyExiting(false);
      setSillyItem(null);
      setChefMessage("Phir se koshish karo!");
      setChefState("happy");
      setGameState("ready");
    }, 2500);
  };

  const handleMicClick = () => {
    if (isGameComplete) return;
    
    if (gameState === "listening") {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setGameState("ready");
    } else if (gameState === "ready") {
      if (recognitionRef.current) {
        setGameState("listening");
        try {
          recognitionRef.current.start();
        } catch (error) {
          console.error('Error starting recognition:', error);
          setGameState("ready");
        }
      } else {
        toast({
          title: "Speech Recognition Not Available",
          description: "Your browser doesn't support speech recognition. Try Chrome or Edge!",
          variant: "destructive",
        });
      }
    }
  };

  const handleRestart = () => {
    setRecipeStepIndex(0);
    setIsGameComplete(false);
    setGameState("ready");
    setChefState("happy");
    setChefMessage("Let's cook Pav Bhaji!");
    setShowSparkles(false);
    setShaking(false);
    setSillyItem(null);
    setTimeout(() => {
      if (recipeSteps[0]) {
        const distractors = allIngredients.filter(i => i.id !== recipeSteps[0].id);
        const shuffledDistractors = shuffleArray(distractors).slice(0, 2);
        const itemsToShow = shuffleArray([recipeSteps[0], ...shuffledDistractors]);
        setDisplayedIngredients(itemsToShow);
      }
    }, 0);
  };

  if (isGameComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 relative">
        <BackgroundDecor />
        <div className="max-w-2xl w-full bg-card rounded-3xl p-12 shadow-2xl text-center relative z-10">
          <h2 className="text-5xl font-bold text-[hsl(120,80%,40%)] mb-6">🎉 Kamaal Kar Diya! 🎉</h2>
          <p className="text-2xl text-card-foreground mb-4">You helped Chef Jadoo make delicious Pav Bhaji!</p>
          <div className="text-9xl my-8 animate-bounce-gentle">🥘</div>
          <Button
            size="lg"
            onClick={handleRestart}
            className="text-2xl px-12 py-6 h-auto bg-[hsl(120,80%,50%)] hover:bg-[hsl(120,80%,45%)] text-white"
            data-testid="button-restart"
          >
            Make it Again!
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex gap-5 p-5 relative overflow-hidden">
      <SvgLibrary />
      <BackgroundDecor />
      
      <div className="w-56 flex-shrink-0 relative z-10">
        <div className="h-full bg-[hsl(45,95%,70%)] rounded-3xl p-5 border-[5px] border-white shadow-[inset_0_0_10px_rgba(0,0,0,0.1)]">
          <RecipeCard steps={recipeSteps} currentIndex={recipeStepIndex} />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between relative z-10 min-h-0">
        <div className="flex justify-center items-end gap-8 flex-shrink-0">
          <div className="flex flex-col items-center">
            <ChefJadoo state={chefState} className="scale-[0.5]" />
            <SpeechBubble className="-mt-14 max-w-md">
              <div className="text-sm">{chefMessage}</div>
            </SpeechBubble>
          </div>

          <div className="relative flex justify-center items-center flex-shrink-0 mb-5" data-testid="pot-container">
            <CookingPot isSuccess={showSparkles} isShaking={shaking} className="scale-[0.45]" />
            {sillyItem && (
              <SillyItem
                svgId={sillyItem.svgId}
                name={sillyItem.name}
                isEntering={sillyEntering}
                isExiting={sillyExiting}
                className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            )}
          </div>
        </div>

        <div className="bg-[hsl(45,95%,70%)] rounded-3xl p-5 border-[5px] border-white shadow-[0_-4px_10px_rgba(0,0,0,0.1)] flex-shrink-0" data-testid="yellow-counter">
          <div className="flex flex-col items-center gap-5">
            <div className="flex gap-4 justify-center items-center w-full">
              {displayedIngredients.map((ingredient) => (
                <IngredientCard
                  key={ingredient.id}
                  svgId={ingredient.svgId}
                  englishName={ingredient.englishName}
                  hindiName={ingredient.hindiName}
                  className="p-2 scale-[0.8]"
                />
              ))}
              
              <MicrophoneButton
                isListening={gameState === "listening"}
                onClick={handleMicClick}
                disabled={gameState === "success" || gameState === "mistake"}
                className="w-20 h-20 scale-100"
              />
            </div>

            <PhraseDisplay
              hindiPhrase={currentIngredient.phrase}
              englishTranslation={currentIngredient.translation}
              isActive={gameState === "listening"}
              className="px-4 py-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
