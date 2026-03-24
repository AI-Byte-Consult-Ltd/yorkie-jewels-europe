import Layout from '@/components/layout/Layout';

const CookiesPage = () => (
  <Layout title="Cookie Policy" description="Cookie policy for Yorkie Heritage Yorkshire Terrier kennel website.">
    <section className="section-padding">
      <div className="container-narrow">
        <h1 className="text-foreground mb-8">Cookie Policy</h1>
        <div className="prose prose-sm font-body text-muted-foreground space-y-6">
          <p>Last updated: March 2026</p>
          <h2 className="font-display text-xl font-medium text-foreground">What Are Cookies</h2>
          <p>Cookies are small text files stored on your device when you visit our website. They help us provide a better user experience.</p>
          <h2 className="font-display text-xl font-medium text-foreground">How We Use Cookies</h2>
          <p>We use essential cookies to remember your language preference. No tracking or advertising cookies are used on this website.</p>
          <h2 className="font-display text-xl font-medium text-foreground">Managing Cookies</h2>
          <p>You can control cookies through your browser settings. Disabling cookies may affect your experience on our website.</p>
        </div>
      </div>
    </section>
  </Layout>
);
export default CookiesPage;
