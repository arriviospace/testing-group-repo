import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, FileText } from 'lucide-react';
import Button from '../components/common/Button';
import RoomGrid from '../components/listings/RoomGrid';

const Landing = () => {
  // Mock data for featured listings
  const featuredRooms = [
    {
      id: 1,
      price: 850,
      location: 'Berlin Mitte, Berlin',
      amenities: ['Wifi', 'Furnished', 'Parking'],
      verified: true,
    },
    {
      id: 2,
      price: 720,
      location: 'Kreuzberg, Berlin',
      amenities: ['Wifi', 'Furnished'],
      verified: true,
    },
    {
      id: 3,
      price: 950,
      location: 'Prenzlauer Berg, Berlin',
      amenities: ['Wifi', 'Furnished', 'Parking'],
      verified: true,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-softWhite py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-forestGreen mb-6 leading-tight">
              Arrive. Settle in. Start Living.
            </h1>
            <p className="text-xl sm:text-2xl text-charcoal/80 mb-8 leading-relaxed">
              Move-in ready housing for international talent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/search">
                <Button variant="primary" className="w-full sm:w-auto">
                  Find Your Home
                </Button>
              </Link>
              <Link to="/employers">
                <Button variant="outline" className="w-full sm:w-auto">
                  For Employers
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals Section */}
      <section className="bg-warmSand/30 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-forestGreen/10 rounded-full mb-4">
                <CheckCircle className="text-forestGreen" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-earthBrown text-lg mb-2">
                Verified Listings
              </h3>
              <p className="text-charcoal/70">
                Every property is personally verified and move-in ready. No surprises, no scams.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-forestGreen/10 rounded-full mb-4">
                <Shield className="text-forestGreen" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-earthBrown text-lg mb-2">
                End-to-End Management
              </h3>
              <p className="text-charcoal/70">
                We handle everything from paperwork to maintenance. Focus on your new life in Germany.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-forestGreen/10 rounded-full mb-4">
                <FileText className="text-forestGreen" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-earthBrown text-lg mb-2">
                Zero Paperwork
              </h3>
              <p className="text-charcoal/70">
                No language barriers, no bureaucratic stress. We simplify the entire process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-forestGreen mb-4">
              Featured Listings
            </h2>
            <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
              Handpicked, verified apartments ready for immediate move-in
            </p>
          </div>
          <RoomGrid rooms={featuredRooms} />
          <div className="text-center mt-12">
            <Link to="/search">
              <Button variant="outline">
                View All Listings
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-forestGreen py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of international professionals who found their home with AARIVIO.
          </p>
          <Link to="/search">
            <Button variant="secondary" className="text-forestGreen">
              Browse Available Homes
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
