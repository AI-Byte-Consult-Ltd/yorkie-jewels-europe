import Layout from '@/components/layout/Layout';

const PrivacyPage = () => (
  <Layout title="Privacy Policy" description="Privacy policy for Yorkie Heritage Yorkshire Terrier kennel website.">
    <section className="section-padding">
      <div className="container-narrow">
        <h1 className="text-foreground mb-8">Privacy Policy</h1>
        <div className="prose prose-sm font-body text-muted-foreground space-y-6">
          <p>Last updated: March 2026</p>
          <h2 className="font-display text-xl font-medium text-foreground">Data Collection</h2>
          <p>We collect personal information that you voluntarily provide when contacting us, including your name, email address, phone number, and message content. This information is used solely to respond to your inquiry and facilitate puppy reservation communications.</p>
          <h2 className="font-display text-xl font-medium text-foreground">Use of Information</h2>
          <p>Your personal data is used exclusively for communication regarding puppy availability, reservations, and kennel-related inquiries. We do not sell, trade, or share your personal information with third parties.</p>
          <h2 className="font-display text-xl font-medium text-foreground">Data Security</h2>
          <p>We implement appropriate security measures to protect your personal information. Payment processing is handled securely through Stripe and Revolut.</p>
          <h2 className="font-display text-xl font-medium text-foreground">Contact</h2>
          <p>For questions about this privacy policy, contact us at info@yorkieheritage.com.</p>
        </div>
      </div>
    </section>
  </Layout>
);
export default PrivacyPage;
