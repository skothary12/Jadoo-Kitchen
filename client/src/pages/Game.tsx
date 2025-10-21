import { useState, useEffect, useRef } from "react";
import ChefJadoo from "@/components/ChefJadoo";
import SpeechBubble from "@/components/SpeechBubble";
import CookingPot from "@/components/CookingPot";
import IngredientCard from "@/components/IngredientCard";
import MicrophoneButton from "@/components/MicrophoneButton";
import PhraseDisplay from "@/components/PhraseDisplay";
import ProgressIndicator from "@/components/ProgressIndicator";
import SillyItem from "@/components/SillyItem";
import { useToast } from "@/hooks/use-toast";

interface Ingredient {
  id: string;
  emoji: string;
  englishName: string;
  hindiName: string;
  phrase: string;
  translation: string;
}

const ingredients: Ingredient[] = [
  {
    id: "potato",
    emoji: "🥔",
    englishName: "Potato",
    hindiName: "aloo",
    phrase: "Mujhe aloo chahiye",
    translation: "I need a potato",
  },
  {
    id: "banana",
    emoji: "🍌",
    englishName: "Banana",
    hindiName: "kela",
    phrase: "Mujhe kela chahiye",
    translation: "I need a banana",
  },
  {
    id: "apple",
    emoji: "🍎",
    englishName: "Apple",
    hindiName: "seb",
    phrase: "Mujhe seb chahiye",
    translation: "I need an apple",
  },
];

const sillyItems = [
  { emoji: "👞", name: "shoe" },
  { emoji: "🎩", name: "hat" },
  { emoji: "🐔", name: "chicken" },
  { emoji: "🧦", name: "sock" },
  { emoji: "🎸", name: "guitar" },
];

type GameState = "ready" | "listening" | "success" | "mistake";

export default function Game() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [gameState, setGameState] = useState<GameState>("ready");
  const [chefState, setChefState] = useState<"happy" | "confused" | "celebrating">("happy");
  const [showSparkles, setShowSparkles] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [sillyItem, setSillyItem] = useState<{ emoji: string; name: string } | null>(null);
  const [sillyEntering, setSillyEntering] = useState(false);
  const [sillyExiting, setSillyExiting] = useState(false);
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();

  const currentIngredient = ingredients[currentIndex];
  const isGameComplete = currentIndex >= ingredients.length;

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
        setGameState("ready");
      };
    } else {
      console.warn('Speech recognition not supported');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [currentIndex]);

  const handleSpeechResult = (transcript: string) => {
    const normalized = transcript.replace(/[^\w\s]/gi, '').toLowerCase();
    const expectedWords = currentIngredient.hindiName.toLowerCase();
    
    if (normalized.includes(expectedWords) || normalized.includes('chahiye')) {
      handleSuccess();
    } else {
      handleMistake();
    }
  };

  const handleSuccess = () => {
    setGameState("success");
    setChefState("celebrating");
    setShowSparkles(true);
    
    toast({
      title: "Great job! 🎉",
      description: `You said it correctly!`,
    });

    setTimeout(() => {
      setShowSparkles(false);
      setCompletedItems(prev => new Set(prev).add(currentIngredient.id));
      setChefState("happy");
      
      if (currentIndex < ingredients.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setGameState("ready");
      } else {
        setGameState("ready");
        toast({
          title: "Level Complete! 🌟",
          description: "You helped Chef Jadoo cook a delicious meal!",
        });
      }
    }, 2000);
  };

  const handleMistake = () => {
    setGameState("mistake");
    setChefState("confused");
    setShaking(true);
    
    const randomSilly = sillyItems[Math.floor(Math.random() * sillyItems.length)];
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
        description: `Let's try again! Say: "${currentIngredient.phrase}"`,
      });
    }, 1200);

    setTimeout(() => {
      setSillyExiting(false);
      setSillyItem(null);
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

  if (isGameComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
        <ChefJadoo state="celebrating" />
        <SpeechBubble className="mt-8">
          <div className="text-3xl font-bold">🎉 Amazing Work! 🎉</div>
          <div className="mt-4 text-xl">You helped me cook a delicious meal!</div>
          <div className="mt-2 text-lg text-muted-foreground">You learned {ingredients.length} new Hindi/Urdu phrases!</div>
        </SpeechBubble>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between p-8 overflow-hidden">
      <div className="absolute top-8 right-8">
        <ProgressIndicator total={ingredients.length} completed={completedItems.size} />
      </div>

      <div className="flex flex-col items-center mt-12">
        <ChefJadoo state={chefState} />
        <SpeechBubble className="mt-8 max-w-2xl">
          <div className="text-2xl">I need a {currentIngredient.englishName.toLowerCase()}!</div>
          <div className="mt-3 text-chart-2 font-bold text-3xl">
            Say: "{currentIngredient.phrase}"
          </div>
        </SpeechBubble>
      </div>

      <div className="relative">
        <CookingPot isSuccess={showSparkles} isShaking={shaking} />
        {sillyItem && (
          <SillyItem
            emoji={sillyItem.emoji}
            name={sillyItem.name}
            isEntering={sillyEntering}
            isExiting={sillyExiting}
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />
        )}
      </div>

      <div className="flex flex-col items-center gap-8 mb-8">
        <div className="flex gap-8">
          {ingredients.map((ingredient) => (
            <IngredientCard
              key={ingredient.id}
              emoji={ingredient.emoji}
              englishName={ingredient.englishName}
              hindiName={ingredient.hindiName}
              isCompleted={completedItems.has(ingredient.id)}
            />
          ))}
        </div>

        <PhraseDisplay
          hindiPhrase={currentIngredient.phrase}
          englishTranslation={currentIngredient.translation}
          isActive={gameState === "listening"}
        />

        <MicrophoneButton
          isListening={gameState === "listening"}
          onClick={handleMicClick}
          disabled={gameState === "success" || gameState === "mistake"}
        />
      </div>
    </div>
  );
}
