<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        $authorId = User::where('email', 'admin@queueup.gg')->value('id')
            ?? User::value('id');

        if (! $authorId) {
            $this->command->warn('No users exist yet — skipping blog post seeding.');
            return;
        }

        $posts = [
            [
                'title'   => 'Welcome to QueueUp',
                'excerpt' => 'Why we built QueueUp and what it means for finding your next squad.',
                'body'    => "QueueUp exists to solve one problem: finding teammates who actually show up and play well with you shouldn't be harder than the game itself.\n\nWe built a platform focused on fast, honest matchmaking based on your goals, schedule, and communication style — not just your rank.\n\nThis is day one. Expect a lot more from us soon.",
                'days_ago' => 10,
            ],
            [
                'title'   => 'How LFG Matching Works',
                'excerpt' => 'A quick look at how posts, filters, and invitations fit together.',
                'body'    => "Every LFG post you create is visible to players searching by game, role, and region.\n\nWhen someone wants to join your squad, they can comment or send a direct invitation. You stay in control of who joins — nothing is automatic.\n\nWe're continuing to refine the matching experience based on feedback, so keep it coming.",
                'days_ago' => 5,
            ],
            [
                'title'   => 'Tips for Squad Communication',
                'excerpt' => 'Small habits that make pickup groups feel like a real team.',
                'body'    => "The best squads we've seen on QueueUp share a few habits: they state their goals up front (casual vs. competitive), they show up on time, and they communicate early if plans change.\n\nMic on doesn't mean mic required — it means you're willing to talk when it matters.\n\nTreat every squad like one you'd want to play with again.",
                'days_ago' => 1,
            ],
        ];

        foreach ($posts as $post) {
            BlogPost::updateOrCreate(
                ['slug' => Str::slug($post['title'])],
                [
                    'user_id'         => $authorId,
                    'title'           => $post['title'],
                    'excerpt'         => $post['excerpt'],
                    'body'            => $post['body'],
                    'cover_image_url' => null,
                    'is_published'    => true,
                    'published_at'    => now()->subDays($post['days_ago']),
                ]
            );
        }

        $this->command->info('Seeded '.count($posts).' blog posts.');
    }
}
