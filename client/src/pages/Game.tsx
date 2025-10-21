import { useState, useEffect, useCallback, useRef } from "react";
import ChefJadoo from "@/components/ChefJadoo";
import SpeechBubble from "@/components/SpeechBubble";
import CookingPot from "@/components/CookingPot";
import IngredientCard from "@/components/IngredientCard";
import MicrophoneButton from "@/components/MicrophoneButton";
import PhraseDisplay from "@/components/PhraseDisplay";
import RecipeCard from "@/components/RecipeCard";
import SillyItem from "@/components/SillyItem";
import KitchenBackdrop from "@/components/KitchenBackdrop";
import SvgLibrary from "@/components/SvgLibrary";
import FlyingIngredient from "@/components/FlyingIngredient";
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

interface IngredientWithKeywords extends Ingredient {
  keywords: string[];
}

const allIngredients: IngredientWithKeywords[] = [
  {
    id: "aloo",
    svgId: "svg-aloo",
    englishName: "Potato",
    hindiName: "aloo",
    phrase: "Mujhe aloo chahiye",
    translation: "I need a potato",
    keywords: ["aloo", "आलू", "alu", "आलु", "potato", "potatoes", "आलु"],
  },
  {
    id: "tamatar",
    svgId: "svg-tamatar",
    englishName: "Tomato",
    hindiName: "tamatar",
    phrase: "Mujhe tamatar chahiye",
    translation: "I need a tomato",
    keywords: ["tamatar", "टमाटर", "tamaatar", "tamatar", "tomato", "tomatoes", "टमाटर"],
  },
  {
    id: "pyaaz",
    svgId: "svg-pyaaz",
    englishName: "Onion",
    hindiName: "pyaaz",
    phrase: "Mujhe pyaaz chahiye",
    translation: "I need an onion",
    keywords: ["pyaaz", "प्याज", "pyaz", "प्यार", "प्यास", "piyaz", "onion", "onions"],
  },
  {
    id: "matar",
    svgId: "svg-matar",
    englishName: "Peas",
    hindiName: "matar",
    phrase: "Mujhe matar chahiye",
    translation: "I need peas",
    keywords: ["matar", "मटर", "mattar", "mutter", "मत्तर", "मत्र", "peas", "pea"],
  },
  {
    id: "masala",
    svgId: "svg-masala",
    englishName: "Spices",
    hindiName: "masala",
    phrase: "Mujhe masala chahiye",
    translation: "I need spices",
    keywords: ["masala", "मसाला", "massala", "मसला", "मासाला", "spices", "spice", "masaala"],
  },
  {
    id: "makkhan",
    svgId: "svg-makkhan",
    englishName: "Butter",
    hindiName: "makkhan",
    phrase: "Mujhe makkhan chahiye",
    translation: "I need butter",
    keywords: ["makkhan", "मक्खन", "makhan", "मख्खन", "मक्खान", "butter"],
  },
];

const recipeSteps = [
  allIngredients[0], // aloo
  allIngredients[1], // tamatar
  allIngredients[2], // pyaaz
  allIngredients[3], // matar
  allIngredients[4], // masala
  allIngredients[5], // makkhan
];

interface SillyIngredient {
  id: string;
  svgId: string;
  englishName: string;
  hindiName: string;
  keywords: string[];
}

interface SillyIngredientWithColor extends SillyIngredient {
  color: string;
}

const sillyIngredients: SillyIngredientWithColor[] = [
  { 
    id: "aankh", 
    svgId: "svg-aankh", 
    englishName: "Eyeball",
    hindiName: "aankh",
    keywords: ["aankh", "आंख", "ankh", "eye", "eyeball"],
    color: "#3498db" // Blue for eyeball
  },
  { 
    id: "keeda", 
    svgId: "svg-keeda", 
    englishName: "Worm",
    hindiName: "keeda",
    keywords: ["keeda", "कीड़ा", "kida", "worm", "insect"],
    color: "#e91e63" // Pink for worm
  },
  { 
    id: "mendhak", 
    svgId: "svg-mendhak", 
    englishName: "Frog",
    hindiName: "mendhak",
    keywords: ["mendhak", "मेंढक", "medhak", "frog"],
    color: "#2ecc71" // Green for frog
  },
  { 
    id: "joota", 
    svgId: "svg-joota", 
    englishName: "Shoe",
    hindiName: "joota",
    keywords: ["joota", "जूता", "juta", "shoe"],
    color: "#8b4513" // Brown for shoe
  },
  { 
    id: "topi", 
    svgId: "svg-topi", 
    englishName: "Hat",
    hindiName: "topi",
    keywords: ["topi", "टोपी", "hat", "cap"],
    color: "#9b59b6" // Purple for hat
  },
];

const shuffle = <T,>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

export default function Game() {
  const [recipeStepIndex, setRecipeStepIndex] = useState(0);
  const [jadooMood, setJadooMood] = useState<"happy" | "confused" | "celebrating">("happy");
  const [speechText, setSpeechText] = useState("Let's make Pav Bhaji!");
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const [sillyItem, setSillyItem] = useState<{ svgId: string; name: string } | null>(null);
  const [sillyEntering, setSillyEntering] = useState(false);
  const [sillyExiting, setSillyExiting] = useState(false);
  const [displayedIngredients, setDisplayedIngredients] = useState<any[]>([]);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [isBubbling, setIsBubbling] = useState(false);
  const [stinkColor, setStinkColor] = useState<string | undefined>(undefined);
  const [flyingIngredient, setFlyingIngredient] = useState<{svgId: string; startX: number; startY: number} | null>(null);
  const [chefState, setChefState] = useState<"idle" | "reaching" | "tossing">("idle");

  const recognitionRef = useRef<any>(null);
  const recipeStepIndexRef = useRef(0);
  const potRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const currentIngredient = recipeSteps[recipeStepIndex] || recipeSteps[0];
  
  // Keep ref in sync with state
  useEffect(() => {
    recipeStepIndexRef.current = recipeStepIndex;
  }, [recipeStepIndex]);

  const generateIngredientOptions = useCallback(() => {
    const target = recipeSteps[recipeStepIndex];
    const otherIngredients = allIngredients.filter((ing) => ing.id !== target.id);
    
    // Always include 1 silly item and 1 real ingredient as distractors
    const shuffledOthers = shuffle(otherIngredients);
    const shuffledSilly = shuffle(sillyIngredients);
    const realDistractor = shuffledOthers[0];
    const sillyDistractor = shuffledSilly[0];
    
    return shuffle([target, realDistractor, sillyDistractor]);
  }, [recipeStepIndex]);

  const nextStep = useCallback(() => {
    if (recipeStepIndex >= recipeSteps.length) {
      setIsGameComplete(true);
      return;
    }

    const target = recipeSteps[recipeStepIndex];
    setJadooMood("happy");
    setSpeechText("Theek hai!");
    setDisplayedIngredients(generateIngredientOptions());
    setIsProcessing(false);
  }, [recipeStepIndex, generateIngredientOptions]);

  const handleCorrectAnswer = (clickedElement?: HTMLElement) => {
    setIsProcessing(true);
    
    // Chef reaches for the ingredient
    setChefState("reaching");
    
    // Get ingredient card position if provided
    if (clickedElement) {
      const cardRect = clickedElement.getBoundingClientRect();
      const potRect = potRef.current?.getBoundingClientRect();
      
      if (potRect) {
        // Start flying animation after a brief delay for Chef to "grab" it
        setTimeout(() => {
          setChefState("tossing");
          setFlyingIngredient({
            svgId: currentIngredient.svgId,
            startX: cardRect.left + cardRect.width / 2,
            startY: cardRect.top + cardRect.height / 2,
          });
        }, 300);
      }
    } else {
      // Voice command - animate from center of screen
      setTimeout(() => {
        setChefState("tossing");
        const potRect = potRef.current?.getBoundingClientRect();
        if (potRect) {
          setFlyingIngredient({
            svgId: currentIngredient.svgId,
            startX: window.innerWidth / 2,
            startY: window.innerHeight / 2,
          });
        }
      }, 300);
    }
    
    setJadooMood("celebrating");
    setSpeechText("Shaabaash!");
    setShowSparkles(true);

    setTimeout(() => {
      setShowSparkles(false);
      setChefState("idle");
      setRecipeStepIndex((prev) => prev + 1);
    }, 2500);
  };

  const handleIncorrectAnswer = (wrongItem?: any) => {
    setIsProcessing(true);
    setJadooMood("confused");
    setSpeechText("Arre nahin!");
    setShaking(true);

    const randomSilly = shuffle(sillyIngredients)[0];
    setSillyItem({ svgId: randomSilly.svgId, name: randomSilly.englishName });
    setSillyEntering(true);
    
    // Set bubbling and stink color
    setIsBubbling(true);
    setStinkColor(randomSilly.color);

    setTimeout(() => {
      setShaking(false);
      setSillyEntering(false);
      setSillyExiting(true);

      setTimeout(() => {
        setSillyItem(null);
        setSillyExiting(false);
        setIsBubbling(false);
        setStinkColor(undefined);
        setJadooMood("happy");
        setSpeechText("Theek hai!");
        setIsProcessing(false);
      }, 800);
    }, 2000);
  };

  const handleSpeechResult = useCallback(
    (event: any) => {
      setIsListening(false);
      const transcript = event.results[0][0].transcript.trim();
      console.log("Speech transcript:", transcript);

      // Use ref to get the current step index (not stale from closure)
      const currentStepIndex = recipeStepIndexRef.current;
      const target = recipeSteps[currentStepIndex];
      console.log("Looking for:", target.hindiName, "at index", currentStepIndex, "Keywords:", target.keywords);
      
      // Check if transcript contains any of the target's keywords (Devanagari or romanized)
      const matchedKeyword = target.keywords.find((keyword) => 
        transcript.toLowerCase().includes(keyword.toLowerCase()) || 
        transcript.includes(keyword)
      );
      
      console.log("Matched keyword:", matchedKeyword);

      if (matchedKeyword) {
        handleCorrectAnswer();
      } else {
        // Check if they said a silly ingredient
        const spokenSilly = sillyIngredients.find(silly =>
          silly.keywords.some(keyword =>
            transcript.toLowerCase().includes(keyword.toLowerCase()) || 
            transcript.includes(keyword)
          )
        );
        handleIncorrectAnswer(spokenSilly);
      }
    },
    []
  );

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.error("Speech recognition not supported.");
      toast({
        title: "Browser not supported",
        description: "Please use Chrome or Safari for speech recognition.",
        variant: "destructive",
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = handleSpeechResult;
    recognition.onend = () => setIsListening(false);
    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      if (event.error !== "no-speech" && event.error !== "aborted") {
        toast({
          title: "Could not hear you",
          description: "Please try speaking again.",
        });
      }
    };

    recognitionRef.current = recognition;

    nextStep();
  }, []);

  useEffect(() => {
    if (recipeStepIndex > 0 && recipeStepIndex < recipeSteps.length) {
      nextStep();
    }
  }, [recipeStepIndex, nextStep]);

  const handleMicClick = () => {
    if (isListening || isProcessing || !recognitionRef.current) return;
    
    setIsListening(true);
    try {
      recognitionRef.current.start();
    } catch (error) {
      console.error("Failed to start recognition:", error);
      setIsListening(false);
      toast({
        title: "Could not start microphone",
        description: "Please try again.",
      });
    }
  };

  const handleRestart = () => {
    setRecipeStepIndex(0);
    setIsGameComplete(false);
    setJadooMood("happy");
    setSpeechText("Let's make Pav Bhaji!");
    nextStep();
  };

  if (isGameComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 relative">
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
    <div className="h-screen flex gap-5 p-5 relative overflow-hidden">
      <SvgLibrary />
      <KitchenBackdrop />
      
      <div className="w-56 flex-shrink-0 relative z-10">
        <div className="h-full bg-[hsl(45,95%,70%)] rounded-3xl p-5 border-[5px] border-white shadow-[inset_0_0_10px_rgba(0,0,0,0.1)]">
          <RecipeCard steps={recipeSteps} currentIndex={recipeStepIndex} />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between relative z-10 min-h-0">
        <div className="flex justify-center items-end gap-8 flex-shrink-0">
          <div className="flex flex-col items-center">
            <ChefJadoo state={jadooMood} animationState={chefState} className="scale-[0.5]" />
            <SpeechBubble className="-mt-14 max-w-md">
              <div className="text-sm">{speechText}</div>
            </SpeechBubble>
          </div>

          <div ref={potRef} className="relative flex justify-center items-center flex-shrink-0 mb-5" data-testid="pot-container">
            <CookingPot 
              isSuccess={showSparkles} 
              isShaking={shaking} 
              isBubbling={isBubbling}
              stinkColor={stinkColor}
              className="scale-[0.65]" 
            />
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
        
        {/* Flying ingredient animation */}
        {flyingIngredient && potRef.current && (
          <FlyingIngredient
            svgId={flyingIngredient.svgId}
            startX={flyingIngredient.startX}
            startY={flyingIngredient.startY}
            endX={potRef.current.getBoundingClientRect().left + potRef.current.getBoundingClientRect().width / 2}
            endY={potRef.current.getBoundingClientRect().top + potRef.current.getBoundingClientRect().height / 2}
            onComplete={() => setFlyingIngredient(null)}
          />
        )}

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
                isListening={isListening}
                onClick={handleMicClick}
                disabled={isProcessing}
                className="w-20 h-20 scale-100"
              />
            </div>

            <PhraseDisplay
              hindiPhrase={currentIngredient.phrase}
              englishTranslation={currentIngredient.translation}
              isActive={isListening}
              className="px-4 py-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
