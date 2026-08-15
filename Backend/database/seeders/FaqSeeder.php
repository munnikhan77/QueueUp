<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            ['question' => 'What is QueueUp?', 'answer' => 'QueueUp is a platform for finding teammates to play with, based on your game, goals, region, and schedule.'],
            ['question' => 'Is QueueUp free?', 'answer' => 'Yes — creating an account, posting LFG requests, and messaging teammates is completely free.'],
            ['question' => 'How do I find teammates?', 'answer' => 'Post what you\'re looking for on the dashboard, or browse existing posts filtered by game and role. You can message or invite players directly.'],
            ['question' => 'How do I report a player?', 'answer' => 'Open the player\'s profile or your conversation with them and use the report option. Our team reviews every report.'],
            ['question' => 'Can I use QueueUp on mobile?', 'answer' => 'QueueUp works in any mobile browser today. Dedicated mobile apps are on our roadmap.'],
            ['question' => 'How do I change my account details?', 'answer' => 'Go to Settings from the dashboard sidebar to update your profile, gamer tag, and preferences.'],
        ];

        foreach ($faqs as $i => $faq) {
            Faq::updateOrCreate(
                ['question' => $faq['question']],
                [
                    'answer'       => $faq['answer'],
                    'sort_order'   => $i + 1,
                    'is_published' => true,
                ]
            );
        }

        $this->command->info('Seeded '.count($faqs).' FAQs.');
    }
}
