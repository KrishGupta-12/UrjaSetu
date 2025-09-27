import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquare, ThumbsUp, Search } from "lucide-react";

const forumPosts = [
  {
    id: 1,
    author: "Rohan S.",
    avatar: "RS",
    title: "Question about Q2 earnings from Rajasthan Solar Park",
    snippet: "Hey everyone, has anyone else noticed that the kWh output for June seems a bit lower than May? Just curious if this is expected seasonality or something else. Any insights from the farm managers would be great!",
    likes: 12,
    comments: 4,
    time: "2h ago",
  },
  {
    id: 2,
    author: "Priya K.",
    avatar: "PK",
    title: "New Investment Strategy: Diversifying into smaller farms",
    snippet: "I've been focusing on the big parks so far, but thinking of diversifying into some of the newer, smaller farms in Gujarat. The projected yield seems higher. What are your thoughts on this strategy?",
    likes: 28,
    comments: 15,
    time: "1d ago",
  },
  {
    id: 3,
    author: "Amit G.",
    avatar: "AG",
    title: "Feature Request: Dark Mode on the Dashboard",
    snippet: "Love the platform! Would be amazing to have a dark mode option for the dashboard. It would be easier on the eyes, especially for late-night portfolio checks. Who's with me?",
    likes: 55,
    comments: 22,
    time: "3d ago",
  },
];

export default function ForumPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Community Forum</h1>
        <p className="text-muted-foreground">
          Connect with other investors, ask questions, and share insights.
        </p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search discussions..." className="pl-10" />
        </div>
        <Button>New Post</Button>
      </div>

      <div className="space-y-6">
        {forumPosts.map((post) => (
          <Card key={post.id} className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback>{post.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <h3 className="font-headline text-lg font-semibold">{post.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    by {post.author} &bull; {post.time}
                  </p>
                  <p className="mt-2 text-foreground/80 text-sm">
                    {post.snippet}
                  </p>
                  <div className="mt-4 flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MessageSquare className="h-4 w-4" />
                      <span>{post.comments} Comments</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
