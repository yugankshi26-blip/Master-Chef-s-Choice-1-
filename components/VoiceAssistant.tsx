
import React, { useState, useEffect, useCallback } from 'react';
import { Recipe } from '../types';

interface Props {
  onSearch: (query: string) => void;
  onAddIngredient: (name: string) => void;
  recipe?: Recipe | null;
}

const VoiceAssistant: React.FC<Props> = ({ onSearch, onAddIngredient, recipe }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onresult = (event: any) => {
        const command = event.results[0][0].transcript.toLowerCase();
        setTranscript(command);
        processCommand(command);
        setIsListening(false);
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, []);

  const processCommand = (command: string) => {
    if (command.includes('search for') || command.includes('how to make')) {
      const query = command.replace('search for', '').replace('how to make', '').trim();
      onSearch(query);
      speak(`Searching for ${query}`);
    } else if (command.includes('add') && (command.includes('to pantry') || command.includes('to kitchen'))) {
      const ingredient = command.replace('add', '').replace('to pantry', '').replace('to kitchen', '').trim();
      onAddIngredient(ingredient);
      speak(`Added ${ingredient} to your pantry`);
    } else if (command.includes('read steps') || command.includes('instructions')) {
      if (recipe) {
        speak(`Starting instructions for ${recipe.name}. There are ${recipe.steps.length} steps.`);
        recipe.steps.forEach((step, i) => {
          setTimeout(() => {
            speak(`Step ${i + 1}: ${step.instruction}`);
          }, i * 5000); // Simple delay for demo
        });
      } else {
        speak("I don't have a recipe loaded yet.");
      }
    } else {
      speak("I didn't catch that. You can say 'Search for Paneer' or 'Add cumin to pantry'.");
    }
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      setTranscript('');
      recognition?.start();
      setIsListening(true);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 flex flex-col items-end gap-3 z-50">
      {transcript && (
        <div className="bg-slate-900 text-white px-4 py-2 rounded-2xl text-xs font-medium shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          "{transcript}"
        </div>
      )}
      <button
        onClick={toggleListening}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all ${
          isListening ? 'bg-red-500 scale-110 animate-pulse' : 'bg-orange-600 hover:bg-orange-700'
        } text-white`}
      >
        {isListening ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
        )}
      </button>
      <span className="bg-white/80 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-tighter shadow-sm border border-slate-100">Voice Assistant</span>
    </div>
  );
};

export default VoiceAssistant;
