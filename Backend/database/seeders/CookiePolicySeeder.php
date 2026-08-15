<?php

namespace Database\Seeders;

use App\Models\CookiePolicy;
use Illuminate\Database\Seeder;

class CookiePolicySeeder extends Seeder
{
    public function run(): void
    {
        CookiePolicy::updateOrCreate(
            ['version' => '1.0'],
            [
                'title'          => 'Cookie Policy',
                'version'        => '1.0',
                'effective_date' => now(),
                'is_published'   => true,
                'content'        => <<<'HTML'
<h2>1. What Are Cookies</h2>
<p>Cookies are small text files stored on your device when you visit QueueUp. They help us keep you signed in, remember your preferences, and understand how the platform is used.</p>

<h2>2. Types of Cookies We Use</h2>
<p><strong>Essential:</strong> required for core functionality such as authentication and session management. These cannot be disabled.</p>
<p><strong>Functional:</strong> remember your settings and preferences, like theme and language.</p>
<p><strong>Analytics:</strong> help us understand how visitors use QueueUp so we can improve the platform.</p>
<p><strong>Marketing:</strong> used to measure the effectiveness of our promotions and outreach.</p>

<h2>3. Managing Your Preferences</h2>
<p>You can review and change your cookie preferences at any time from our <a href="/cookies">Cookie Settings</a> page. Essential cookies remain active regardless of your choices, since the platform cannot function without them.</p>

<h2>4. Third-Party Cookies</h2>
<p>Some cookies are placed by third-party services we use for analytics and infrastructure. These providers have their own privacy and cookie policies.</p>

<h2>5. Changes to This Policy</h2>
<p>We may update this Cookie Policy periodically. Significant changes will be communicated via the platform.</p>

<h2>6. Contact Us</h2>
<p>Questions about our use of cookies can be sent to <strong>munnikhan8879@gmail.com</strong> or through our <a href="/contact">Contact page</a>.</p>
HTML,
            ]
        );
        $this->command->info('Cookie Policy seeded.');
    }
}
