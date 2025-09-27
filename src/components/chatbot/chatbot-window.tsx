"use client"

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { explainTokenomics } from '@/ai/flows/explain-tokenomics-chatbot';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Skeleton } from '../ui/skeleton';

type Message = {
    text: string;
    isUser: boolean;
};

export function ChatbotWindow() {
    const [messages, setMessages] = useState<Message[]>([
        { text: "Hello! I'm Urja, your AI assistant. How can I help you understand UrjaSetu's tokenomics today?", isUser: false }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { text: input, isUser: true };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const result = await explainTokenomics({ query: input });
            const aiMessage: Message = { text: result.response, isUser: false };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("Error calling AI flow:", error);
            const errorMessage: Message = { text: "Sorry, I'm having trouble connecting. Please try again later.", isUser: false };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        if (scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('div');
            if(viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }
    }, [messages, isLoading]);

    return (
        <Card className="rounded-2xl shadow-2xl flex flex-col h-[60vh]">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Avatar>
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <span>Ask Urja</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow p-0 overflow-hidden">
                <ScrollArea className="h-full" ref={scrollAreaRef}>
                    <div className="p-4 space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={cn("flex items-end gap-2", msg.isUser ? "justify-end" : "justify-start")}>
                                {!msg.isUser && <Avatar className="h-8 w-8"><AvatarFallback>U</AvatarFallback></Avatar>}
                                <div className={cn(
                                    "max-w-[80%] rounded-2xl p-3 text-sm",
                                    msg.isUser ? "bg-primary text-primary-foreground rounded-br-none" : "bg-muted rounded-bl-none"
                                )}>
                                    {msg.text}
                                </div>
                                {msg.isUser && <Avatar className="h-8 w-8"><AvatarFallback>You</AvatarFallback></Avatar>}
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex items-end gap-2 justify-start">
                                <Avatar className="h-8 w-8"><AvatarFallback>U</AvatarFallback></Avatar>
                                <div className="max-w-[80%] rounded-2xl p-3 text-sm bg-muted rounded-bl-none">
                                    <Skeleton className="h-4 w-8" />
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className="p-4 border-t">
                <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex w-full items-center space-x-2"
                >
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your question..."
                        disabled={isLoading}
                    />
                    <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}
