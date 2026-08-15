<?php

namespace Database\Seeders;

use App\Models\TermsOfUse;
use Illuminate\Database\Seeder;

class TermsOfUseSeeder extends Seeder
{
    public function run(): void
    {
        TermsOfUse::updateOrCreate(
            ['version' => '1.0'],
            [
                'title'          => 'Terms of Use',
                'version'        => '1.0',
                'effective_date' => now(),
                'is_published'   => true,
                'content'        => <<<'HTML'
<h2>1. Acceptance of Terms</h2>
<p>By accessing or using QueueUp ("the Platform"), you agree to be bound by these Terms of Use. If you do not agree, please do not use the Platform.</p>

<h2>2. Description of Service</h2>
<p>QueueUp is a gaming teammate-finder platform that allows players to post and discover Looking-For-Group (LFG) requests, communicate via chat, and coordinate real-time gameplay sessions.</p>

<h2>3. Eligibility</h2>
<p>You must be at least 13 years of age to use QueueUp. By registering, you represent and warrant that you meet this requirement.</p>

<h2>4. Account Responsibilities</h2>
<p>You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account. QueueUp is not liable for any loss arising from your failure to protect your credentials.</p>

<h2>5. Acceptable Use</h2>
<p>You agree NOT to:</p>
<ul>
  <li>Harass, threaten, or abuse other users</li>
  <li>Post spam, misleading, or fraudulent content</li>
  <li>Attempt to hack, scrape, or disrupt the Platform</li>
  <li>Impersonate another person or entity</li>
  <li>Use the Platform for any unlawful purpose</li>
</ul>

<h2>6. User-Generated Content</h2>
<p>You retain ownership of content you post, but grant QueueUp a worldwide, royalty-free license to use, display, and distribute it in connection with the Platform. You are solely responsible for your content.</p>

<h2>7. Termination</h2>
<p>QueueUp reserves the right to suspend or terminate your account at any time for violations of these Terms, without prior notice.</p>

<h2>8. Disclaimers</h2>
<p>The Platform is provided "as is" without warranties of any kind. QueueUp does not guarantee uninterrupted or error-free service.</p>

<h2>9. Limitation of Liability</h2>
<p>To the maximum extent permitted by law, QueueUp shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Platform.</p>

<h2>10. Changes to Terms</h2>
<p>We may update these Terms at any time. Continued use of the Platform after changes constitutes acceptance of the revised Terms. We will notify users of significant changes via the Platform.</p>

<h2>11. Contact</h2>
<p>For questions about these Terms, please contact us through the Contact page or at <strong>munnikhan8879@gmail.com</strong>.</p>
HTML,
            ]
        );

        $this->command->info('Terms of Use seeded.');
    }
}
