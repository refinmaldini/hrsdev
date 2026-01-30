const CompanyStructureSection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-semibold">
            Organization
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Company <span className="text-accent">Structure</span>
          </h2>
        </div>

        <div className="flex justify-center">
          <div className="relative max-w-4xl w-full">
            <div className="rounded-2xl overflow-hidden shadow-card bg-card p-4">
              <img
                src="https://hrsdevelopment.com/wp-content/uploads/2025/02/Screenshot-2025-02-11-074347-768x422.png"
                alt="HRS Development Company Structure"
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStructureSection;
