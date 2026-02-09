import { Navbar, Footer } from '../components/Layout';
import { DollarSign, Percent, AlertCircle } from 'lucide-react';

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#F4F1DE]" data-testid="terms-page">
      <Navbar />

      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2F5233] mb-8 tracking-tight font-['Outfit'] text-center" data-testid="terms-heading">
            Rental Terms & Contract
          </h1>

          <div className="card mb-8 border-l-4 border-[#E07A5F]" data-testid="contract-summary">
            <h2 className="text-2xl font-bold text-[#2F5233] mb-4 font-['Outfit']">Contract Summary</h2>
            <p className="text-lg text-[#5F6C7B] mb-6 leading-relaxed">
              Our rental agreement is designed to be fair and transparent for both pig owners and renters. Below are the key terms:
            </p>

            {/* Profit Sharing Visualization */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-[#2F5233]/10 rounded-xl p-6" data-testid="profit-split-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#2F5233] rounded-full flex items-center justify-center">
                    <Percent className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#2F5233] font-['Outfit']">Profit Sharing</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-[#5F6C7B]">Owner Share:</span>
                    <span className="font-bold text-[#2F5233] font-['Chivo']">50%</span>
                  </div>
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-[#5F6C7B]">Renter Share:</span>
                    <span className="font-bold text-[#2F5233] font-['Chivo']">50%</span>
                  </div>
                </div>
                <p className="text-base text-[#5F6C7B] mt-4">
                  If the pig is slaughtered and sold, income is split equally between owner and renter.
                </p>
              </div>

              <div className="bg-[#E07A5F]/10 rounded-xl p-6" data-testid="piglet-rule-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#E07A5F] rounded-full flex items-center justify-center">
                    <DollarSign className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#2F5233] font-['Outfit']">Breeding Returns</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-4xl font-bold text-[#E07A5F] font-['Chivo']">5+</span>
                    <span className="text-lg text-[#5F6C7B]">Piglets Produced</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-4xl font-bold text-[#2F5233] font-['Chivo']">2</span>
                    <span className="text-lg text-[#5F6C7B]">Returned to Owner</span>
                  </div>
                </div>
                <p className="text-base text-[#5F6C7B] mt-4">
                  When a rented pig produces more than 5 piglets, 2 must be returned to the owner.
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Terms */}
          <div className="card mb-8" data-testid="detailed-terms">
            <h2 className="text-2xl font-bold text-[#2F5233] mb-6 font-['Outfit']">Detailed Terms & Conditions</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#2F5233] mb-3 font-['Outfit']">1. Rental Period</h3>
                <p className="text-lg text-[#5F6C7B] leading-relaxed">
                  The rental period begins on the date specified in the rental agreement and continues until the contract is terminated by either party with 30 days written notice.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#2F5233] mb-3 font-['Outfit']">2. Care Responsibilities</h3>
                <p className="text-lg text-[#5F6C7B] leading-relaxed">
                  The renter is responsible for providing proper housing, nutrition, veterinary care, and general welfare of the pig throughout the rental period. Regular health updates must be provided.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#2F5233] mb-3 font-['Outfit']">3. Profit Distribution</h3>
                <p className="text-lg text-[#5F6C7B] leading-relaxed mb-3">
                  If the pig is sold for slaughter:
                </p>
                <ul className="list-disc list-inside space-y-2 text-lg text-[#5F6C7B] ml-4">
                  <li>50% of the sale proceeds go to the pig owner</li>
                  <li>50% of the sale proceeds go to the renter</li>
                  <li>All expenses must be documented and agreed upon before sale</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#2F5233] mb-3 font-['Outfit']">4. Breeding Terms</h3>
                <p className="text-lg text-[#5F6C7B] leading-relaxed mb-3">
                  If the rented pig produces piglets:
                </p>
                <ul className="list-disc list-inside space-y-2 text-lg text-[#5F6C7B] ml-4">
                  <li>If 5 or fewer piglets are produced, all belong to the renter</li>
                  <li>If more than 5 piglets are produced, 2 piglets must be returned to the owner</li>
                  <li>The owner has the right to choose which 2 piglets to take</li>
                  <li>Piglet return must occur within 8 weeks of birth</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#2F5233] mb-3 font-['Outfit']">5. Health & Safety</h3>
                <p className="text-lg text-[#5F6C7B] leading-relaxed">
                  The renter must maintain all health records, provide regular veterinary check-ups, and immediately notify the owner of any health issues. Our AI monitoring system will assist in tracking the pig's well-being.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#2F5233] mb-3 font-['Outfit']">6. Insurance & Liability</h3>
                <p className="text-lg text-[#5F6C7B] leading-relaxed">
                  The renter assumes responsibility for the pig's welfare during the rental period. Both parties are encouraged to obtain appropriate insurance coverage.
                </p>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-[#E9C46A]/20 border-l-4 border-[#E9C46A] rounded-xl p-6" data-testid="important-notice">
            <div className="flex items-start gap-4">
              <AlertCircle className="text-[#E9C46A] flex-shrink-0 mt-1" size={32} />
              <div>
                <h3 className="text-xl font-bold text-[#2F5233] mb-2 font-['Outfit']">Important Notice</h3>
                <p className="text-lg text-[#5F6C7B] leading-relaxed">
                  By renting a pig through Whenjiz Piggery, you agree to all terms and conditions outlined above. Both parties must sign a formal contract before the rental begins. For questions or clarifications, please contact us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
