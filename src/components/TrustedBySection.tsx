import { Building2 } from 'lucide-react';

const partners = [
  { name: 'Partner 1', logo: null },
  { name: 'Partner 2', logo: null },
  { name: 'Partner 3', logo: null },
  { name: 'Partner 4', logo: null },
  { name: 'Partner 5', logo: null },
  { name: 'Partner 6', logo: null },
];

const TrustedBySection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-semibold">
            Trusted By
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            Dipercaya Oleh <span className="text-accent">Banyak Perusahaan</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            With award winning services, we are trusted by many companies across Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-card rounded-xl shadow-soft hover:shadow-card transition-shadow duration-300 aspect-square"
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Building2 className="w-10 h-10" />
                  <span className="text-xs font-medium">Partner Logo</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
