"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "../ui/button"
import { Share2, Twitter, Facebook, Linkedin } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function SocialShare() {
    const { toast } = useToast();

    const handleShare = (platform: string) => {
        toast({
            title: `Shared to ${platform}!`,
            description: `(This is a mock share action)`,
        })
    }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4"/>
            Share My Impact
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => handleShare('Twitter')}>
            <Twitter className="mr-2 h-4 w-4"/>
            Twitter
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleShare('Facebook')}>
            <Facebook className="mr-2 h-4 w-4"/>
            Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleShare('LinkedIn')}>
            <Linkedin className="mr-2 h-4 w-4"/>
            LinkedIn
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
