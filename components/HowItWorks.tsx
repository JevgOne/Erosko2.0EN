'use client';

import { UserPlus, Search, MessageCircle, Star } from 'lucide-react';

const stepsForUsers = [
  {
    icon: Search,
    title: 'Search',
    description: 'Browse thousands of verified profiles in your area',
  },
  {
    icon: UserPlus,
    title: 'Choose Profile',
    description: 'View details, photos, and reviews',
  },
  {
    icon: MessageCircle,
    title: 'Contact',
    description: 'Connect directly with the advertiser',
  },
  {
    icon: Star,
    title: 'Enjoy',
    description: 'Leave a review after your experience',
  },
];

const stepsForProviders = [
  {
    icon: UserPlus,
    title: 'Register',
    description: 'Create an account in minutes',
  },
  {
    icon: UserPlus,
    title: 'Create Profile',
    description: 'Add photos, description, and service pricing',
  },
  {
    icon: Star,
    title: 'Get Visibility',
    description: 'Increase reach with premium features',
  },
  {
    icon: MessageCircle,
    title: 'Start Earning',
    description: 'Accept bookings and build your reputation',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Simple process for users and advertisers
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* For Users */}
          <div className="glass rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-8 text-center">For Users</h3>
            <div className="space-y-6">
              {stepsForUsers.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="absolute inset-0 gradient-primary blur-lg opacity-50"></div>
                        <div className="relative glass w-12 h-12 rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary-400" />
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-bold text-primary-400">Step {index + 1}</span>
                        <h4 className="text-lg font-bold">{step.title}</h4>
                      </div>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* For Providers */}
          <div className="glass rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-8 text-center">For Advertisers</h3>
            <div className="space-y-6">
              {stepsForProviders.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="absolute inset-0 gradient-primary blur-lg opacity-50"></div>
                        <div className="relative glass w-12 h-12 rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary-400" />
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-bold text-primary-400">Step {index + 1}</span>
                        <h4 className="text-lg font-bold">{step.title}</h4>
                      </div>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
