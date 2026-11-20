import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../ui/icons';

/**
 * ServiceCard — used for the four core guidance tools.
 */
export default function ServiceCard({ icon, title, description, to, num, compact = false }) {
  return (
    <Link
      to={to}
      className="card card-hover card-interactive group p-6 flex flex-col h-full"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="w-11 h-11 rounded-md bg-sage-pale text-sage flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-colors duration-200">
          {icon}
        </span>
        {num && <span className="font-manrope font-extrabold text-2xl text-sage-soft leading-none">{num}</span>}
      </div>
      <h3 className="font-manrope font-bold text-lg text-forest mb-1.5">{title}</h3>
      <p className="text-sm text-muted leading-relaxed flex-1">{description}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sage">
        Explore
        <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
      </span>
    </Link>
  );
}