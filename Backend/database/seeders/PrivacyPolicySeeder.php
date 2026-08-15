<?php

namespace Database\Seeders;

use App\Models\PrivacyPolicy;
use Illuminate\Database\Seeder;

class PrivacyPolicySeeder extends Seeder
{
    public function run(): void
    {
        PrivacyPolicy::updateOrCreate(
            ['version' => '1.0'],
            [
                'title'          => 'Privacy Policy',
                'version'        => '1.0',
                'effective_date' => now(),
                'is_published'   => true,
                'content'        => <<<'HTML'
<h2>1. Introduction</h2>
<p>QueueUp ("we," "our," or "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use our platform.</p>

<h2>2. Information We Collect</h2>
<p>We collect information you provide directly, including:</p>
<ul>
  <li><strong>Account data:</strong> username, email address, password (hashed)</li>
  <li><strong>Profile data:</strong> gamer tag, region, rank, game preferences, bio</li>
  <li><strong>Communication data:</strong> messages sent through our chat features</li>
  <li><strong>OAuth data:</strong> if you sign in via Google or Discord, we receive your public profile information from those providers</li>
</ul>
<p>We also collect data automatically:</p>
<ul>
  <li>IP address and device information</li>
  <li>Usage data (pages visited, features used, timestamps)</li>
  <li>Cookies and similar tracking technologies</li>
</ul>

<h2>3. How We Use Your Data</h2>
<p>We use your information to:</p>
<ul>
  <li>Provide, operate, and improve the QueueUp platform</li>
  <li>Match you with compatible players for LFG requests</li>
  <li>Send you notifications, updates, and security alerts</li>
  <li>Respond to your support requests</li>
  <li>Analyze usage patterns and improve features</li>
  <li>Enforce our Terms of Use and prevent abuse</li>
</ul>

<h2>4. Sharing Your Data</h2>
<p>We do not sell your personal data. We may share data with:</p>
<ul>
  <li><strong>Service providers:</strong> hosting, analytics, and infrastructure partners who process data on our behalf</li>
  <li><strong>Law enforcement:</strong> when required by law or to protect our legal rights</li>
  <li><strong>Business transfers:</strong> in connection with a merger, acquisition, or sale of assets</li>
</ul>

<h2>5. Cookies & Tracking</h2>
<p>We use essential cookies to keep you logged in and remember your preferences. You can control non-essential cookies through our Cookie Settings panel. Disabling cookies may affect platform functionality.</p>

<h2>6. Data Retention</h2>
<p>We retain your account data for as long as your account is active. You may request deletion of your account and associated data at any time through the Settings page or by contacting us at <strong>munnikhan8879@gmail.com</strong>.</p>

<h2>7. Your Rights</h2>
<p>Depending on your location, you may have rights to:</p>
<ul>
  <li>Access the personal data we hold about you</li>
  <li>Request correction or deletion of your data</li>
  <li>Object to or restrict certain processing</li>
  <li>Port your data to another service</li>
</ul>
<p>To exercise these rights, contact us at <strong>munnikhan8879@gmail.com</strong>.</p>

<h2>8. Children's Privacy</h2>
<p>QueueUp is not directed to children under 13. We do not knowingly collect data from children. If we discover we have collected such data, it will be promptly deleted.</p>

<h2>9. Security</h2>
<p>We use industry-standard measures including encryption, access controls, and secure infrastructure to protect your data. However, no system is perfectly secure. Please use a strong, unique password and enable any available account security features.</p>

<h2>10. Changes to This Policy</h2>
<p>We may update this Privacy Policy periodically. Significant changes will be communicated via the platform. Continued use after updates constitutes acceptance of the revised policy.</p>

<h2>11. Contact Us</h2>
<p>For privacy-related questions or requests, contact us at <strong>munnikhan8879@gmail.com</strong> or through our <a href="/contact">Contact page</a>.</p>
HTML,
            ]
        );
        $this->command->info('Privacy Policy seeded.');
    }
}
