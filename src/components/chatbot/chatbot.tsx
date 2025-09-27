"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, X } from 'lucide-react';
import { ChatbotWindow } from './chatbot-window';
import { cn } from '@/lib/utils';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50">
                <Button 
                    size="icon" 
                    className="rounded-full h-16 w-16 shadow-lg" 
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close chat" : "Open chat"}
                >
                    {isOpen ? <X className="h-8 w-8" /> : <MessageCircle className="h-8 w-8" />}
                </Button>
            </div>
            <div className={cn(
                "fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-md transition-all duration-300 ease-in-out",
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}>
                <ChatbotWindow />
            </div>
        </>
    );
}
