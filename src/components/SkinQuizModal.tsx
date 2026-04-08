import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const QUIZ_WHATSAPP =
  "https://wa.me/22890000000?text=" +
  encodeURIComponent("Bonjour, je souhaite un diagnostic peau gratuit");

const QUESTIONS = [
  {
    title: "Quel est votre type de peau ?",
    options: [
      "Peau grasse",
      "Peau sèche",
      "Peau mixte",
      "Peau normale",
      "Peau sensible",
    ],
  },
  {
    title: "Quel est votre principal souci de peau ?",
    options: [
      "Acné & boutons",
      "Taches sombres & hyperpigmentation",
      "Teint terne & sans éclat",
      "Peau sèche & déshydratée",
      "Pores dilatés",
    ],
  },
  {
    title: "Depuis combien de temps avez-vous ce problème ?",
    options: [
      "Moins de 3 mois",
      "3 à 6 mois",
      "6 mois à 1 an",
      "1 à 3 ans",
      "Plus de 3 ans",
    ],
  },
  {
    title: "Quelle est votre routine de soin actuelle ?",
    options: [
      "Aucune routine",
      "Nettoyant + crème basique",
      "Routine complète (sérum, crème, SPF)",
      "J'utilise des produits éclaircissants",
      "Je ne sais pas quoi utiliser",
    ],
  },
  {
    title: "Avez-vous déjà consulté un spécialiste pour votre peau ?",
    options: [
      "Non, jamais",
      "Oui, sans résultat satisfaisant",
      "Oui, avec résultat partiel",
      "Oui, mais j'ai abandonné le traitement",
    ],
  },
] as const;

function getResultMessage(q2Answer: string | undefined): string {
  if (!q2Answer) {
    return "Nous avons un protocole sur mesure pour vous accompagner.";
  }
  if (q2Answer.includes("Acné")) {
    return "Nous avons un protocole anti-acné personnalisé pour vous.";
  }
  if (q2Answer.includes("Taches")) {
    return "Notre traitement anti-taches a transformé des centaines de peaux.";
  }
  if (q2Answer.includes("Teint terne")) {
    return "Notre soin glow va redonner éclat et luminosité à votre peau.";
  }
  if (q2Answer.includes("Peau sèche")) {
    return "Nous avons un protocole d'hydratation profonde adapté à votre peau.";
  }
  if (q2Answer.includes("Pores")) {
    return "Notre nettoyage profond va resserrer vos pores visiblement.";
  }
  return "Nous avons un protocole sur mesure pour vous accompagner.";
}

export function SkinQuizModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const isResult = step >= QUESTIONS.length;
  const progressValue = isResult ? 100 : ((step + 1) / QUESTIONS.length) * 100;
  const currentQuestion = !isResult ? QUESTIONS[step] : null;

  const resultMessage = useMemo(
    () => getResultMessage(answers[1]),
    [answers],
  );

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setOpen(false);
  };

  const handleAnswer = (answer: string) => {
    setAnswers((prev) => [...prev, answer]);
    if (step < QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setStep(QUESTIONS.length);
    }
  };

  const goBack = () => {
    if (isResult) {
      setStep(QUESTIONS.length - 1);
      setAnswers((prev) => prev.slice(0, -1));
      return;
    }
    if (step <= 0) return;
    setStep((s) => s - 1);
    setAnswers((prev) => prev.slice(0, -1));
  };

  const restartQuiz = () => {
    setStep(0);
    setAnswers([]);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-cta fixed bottom-6 left-6 z-50 gap-2 px-4 py-3 text-sm"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span aria-hidden>✨</span>
        <span className="hidden font-sans-body sm:inline">Diagnostic peau</span>
      </button>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!next) reset();
          else setOpen(true);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          {!isResult ? (
            <>
              <div className="space-y-2 pr-8">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span className="font-sans-body">
                    Question {step + 1} / {QUESTIONS.length}
                  </span>
                  <span className="font-sans-body">{Math.round(progressValue)}%</span>
                </div>
                <Progress value={progressValue} className="h-1.5" />
              </div>
              <AnimatePresence mode="wait">
                {currentQuestion && (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="space-y-4"
                  >
                    <DialogTitle className="font-serif-display text-xl font-semibold leading-snug text-foreground pr-2">
                      {currentQuestion.title}
                    </DialogTitle>
                    <div className="flex flex-col gap-2">
                      {currentQuestion.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleAnswer(option)}
                          className={cn(
                            "w-full rounded-xl border border-border bg-card px-4 py-3 text-left",
                            "font-sans-body text-sm text-foreground transition-all duration-300",
                            "hover:border-gold hover:bg-primary/5 hover:shadow-sm",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                          )}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {step > 0 && (
                <button
                  type="button"
                  onClick={goBack}
                  className="font-sans-body text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Retour
                </button>
              )}
            </>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="space-y-5 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20">
                  <Sparkles className="h-7 w-7 text-gold" aria-hidden />
                </div>
                <DialogTitle className="font-serif-display text-2xl font-semibold text-foreground">
                  Votre diagnostic est prêt !
                </DialogTitle>
                <p className="font-sans-body text-sm text-muted-foreground">
                  {resultMessage}
                </p>
                <p className="font-sans-body text-sm text-foreground">
                  Prenez rendez-vous pour un diagnostic complet gratuit avec Mariam !
                </p>
                <div className="flex flex-col gap-3 pt-2">
                  <a
                    href={QUIZ_WHATSAPP}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cta w-full px-6 py-3 text-sm"
                  >
                    Prendre rendez-vous
                  </a>
                  <button
                    type="button"
                    onClick={restartQuiz}
                    className={cn(
                      "rounded-full border border-border bg-card py-3 text-sm text-foreground",
                      "transition-colors duration-300 hover:bg-muted",
                    )}
                  >
                    Recommencer le quiz
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
