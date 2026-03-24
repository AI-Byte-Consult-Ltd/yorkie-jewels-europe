import Layout from '@/components/layout/Layout';

const TermsPage = () => (
  <Layout title="Terms & Conditions" description="Terms and conditions for Yorkie Heritage Yorkshire Terrier kennel.">
    <section className="section-padding">
      <div className="container-narrow">
        <h1 className="text-foreground mb-8">Terms & Conditions</h1>
        <div className="prose prose-sm font-body text-muted-foreground space-y-6">
          <p>Last updated: March 2026</p>
          <h2 className="font-display text-xl font-medium text-foreground">Reservation Policy</h2>
          <p>A non-refundable deposit of EUR 300 is required to reserve a puppy. The deposit is deducted from the final purchase price. Deposits are non-transferable to other puppies without prior agreement.</p>
          <h2 className="font-display text-xl font-medium text-foreground">Health Guarantee</h2>
          <p>All puppies are sold with a health certificate from our licensed veterinarian. Puppies are vaccinated, microchipped, and provided with an EU pet passport as indicated in their individual profile.</p>
          <h2 className="font-display text-xl font-medium text-foreground">Transport</h2>
          <p>Transport arrangements and costs are discussed individually. The breeder is not liable for delays caused by third-party transport services.</p>
          <h2 className="font-display text-xl font-medium text-foreground">Governing Law</h2>
          <p>These terms are governed by the laws of Bulgaria.</p>
        </div>
      </div>
    </section>
  </Layout>
);
export default TermsPage;
