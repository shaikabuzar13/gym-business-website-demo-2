import { Clock, CalendarDays } from 'lucide-react';

const Timings = () => {
  const schedule = [
    { day: 'Monday', hours: '6:00 AM – 12:00 AM, 5:00 PM – 8:30 PM', isOpen: true },
    { day: 'Tuesday', hours: '6:00 AM – 12:00 AM, 5:00 PM – 8:30 PM', isOpen: true },
    { day: 'Wednesday', hours: '6:00 AM – 12:00 AM, 5:00 PM – 8:30 PM', isOpen: true },
    { day: 'Thursday', hours: '6:00 AM – 12:00 AM, 5:00 PM – 8:30 PM', isOpen: true },
    { day: 'Friday', hours: '6:00 AM – 12:00 AM, 5:00 PM – 8:30 PM', isOpen: true },
    { day: 'Saturday', hours: '6:00 AM – 12:00 AM, 5:00 PM – 8:30 PM', isOpen: true },
    { day: 'Sunday', hours: 'Closed', isOpen: false },
  ];

  return (
    <section className="py-20 md:py-28 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Gym <span className="gradient-text">Timings</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Plan your workout schedule with our flexible timing options
          </p>
        </div>

        {/* Timings Card */}
        <div className="max-w-4xl mx-auto animate-on-scroll">
          <div className="glass rounded-2xl p-6 sm:p-8 md:p-12 overflow-hidden">
            <div className="flex items-center justify-center gap-3 mb-8">
              <CalendarDays size={32} className="text-primary" />
              <h3 className="text-2xl md:text-3xl font-bold">Weekly Schedule</h3>
            </div>

            <div className="space-y-3 md:space-y-4">
              {schedule.map((item, index) => (
                <div
                  key={index}
                  className={`group rounded-xl px-4 sm:px-6 py-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
                    item.isOpen
                      ? 'bg-gradient-to-r from-dark-700/50 to-dark-600/50 hover:from-dark-700 hover:to-dark-600 border border-gray-700/50 hover:border-primary/30'
                      : 'bg-gradient-to-r from-red-900/20 to-red-800/20 hover:from-red-900/30 hover:to-red-800/30 border border-red-500/20'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span
                        className={`w-3 h-3 rounded-full shadow-lg ${
                          item.isOpen ? 'bg-green-500 shadow-green-500/50' : 'bg-red-500 shadow-red-500/50'
                        }`}
                      ></span>
                      <span className="font-bold text-white text-base sm:text-lg min-w-[90px]">{item.day}</span>
                    </div>
                    <div className="flex-1 sm:text-right">
                      <span
                        className={`text-sm sm:text-base leading-relaxed ${
                          item.isOpen ? 'text-gray-300' : 'text-red-400 font-semibold'
                        }`}
                      >
                        {item.hours}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="mt-8 p-4 sm:p-5 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-xl">
              <p className="text-gray-300 text-center text-sm sm:text-base">
                <span className="font-semibold text-primary">Note:</span> Special timings may apply on public holidays. Contact us for more information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timings;
