import { Link } from 'react-router-dom';
import { ReactElement } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactElement;
  link: string;
}

export default function ServiceCard({ title, description, icon, link }: ServiceCardProps) {
  return (
    <Link
      to={link}
      className="group relative bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-brand-orange/50 overflow-hidden hover:-translate-y-2"
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Icon container with enhanced design */}
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-brand-orange/10 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
          <div className="relative bg-gradient-to-br from-brand-orange/10 to-orange-50 p-5 rounded-2xl group-hover:from-brand-orange group-hover:to-orange-600 transition-all duration-500 shadow-lg group-hover:shadow-xl">
            <div className="text-brand-orange group-hover:text-white transition-colors duration-500 transform group-hover:scale-110">
              {icon}
            </div>
          </div>
        </div>
        
        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 group-hover:text-brand-orange transition-colors duration-300 leading-tight">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-sm sm:text-base text-slate-600 mb-4 sm:mb-6 leading-relaxed flex-grow">
          {description}
        </p>
        
        {/* CTA Link */}
        <div className="flex items-center text-brand-orange font-semibold group-hover:gap-3 transition-all duration-300">
          <span>Learn More</span>
          <svg 
            className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
      
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-brand-orange/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </Link>
  );
}
