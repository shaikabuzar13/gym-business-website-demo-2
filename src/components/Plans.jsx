import { Check } from 'lucide-react';

const Plans = () => {
  const plans = [
    {
      name: 'Basic',
      price: 'Contact for pricing',
      period: 'per month',
      features: [
        'Access to gym floor',
        'Standard equipment usage',
        'Locker room access',
        'Basic fitness assessment',
        'Monday - Saturday timings',
      ],
      highlighted: false,
      whatsappMessage: 'Hi, I am interested in your membership plans. Please share details.',
    },
    {
      name: 'Standard',
      price: 'Contact for pricing',
      period: 'per month',
      features: [
        'All Basic features',
        'Cardio zone access',
        'Group fitness classes',
        'Monthly progress tracking',
        'Nutritional guidance',
        'Flexible timing options',
      ],
      highlighted: true,
      whatsappMessage: 'Hi, I am interested in your membership plans. Please share details.',
    },
    {
      name: 'Premium',
      price: 'Contact for pricing',
      period: 'per month',
      features: [
        'All Standard features',
        'Personal training sessions',
        'Customized workout plans',
        'Priority support',
        'Advanced body composition analysis',
        'Exclusive member events',
        'Guest passes (2/month)',
      ],
      highlighted: false,
      whatsappMessage: 'Hi, I am interested in your membership plans. Please share details.',
    },
  ];

  return (
    <section id="plans" className="py-20 md:py-28 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Membership <span className="gradient-text">Plans</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Choose the perfect plan that fits your fitness goals and budget
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`animate-on-scroll rounded-2xl p-8 card-hover relative ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary scale-105'
                  : 'glass'
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-secondary px-6 py-2 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold gradient-text">{plan.price}</span>
                </div>
                <p className="text-gray-400 text-sm">{plan.period}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/919848668773?text=${encodeURIComponent(plan.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-4 rounded-full font-bold transition-all duration-300 ${
                  plan.highlighted
                    ? 'btn-primary'
                    : 'bg-dark-700 hover:bg-dark-600 border border-gray-600'
                }`}
              >
                Join Now
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center animate-on-scroll">
          <p className="text-gray-400">
            💡 Contact us for special discounts on quarterly and annual memberships
          </p>
        </div>
      </div>
    </section>
  );
};

export default Plans;
