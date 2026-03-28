import React from 'react';
import { Check, X } from 'lucide-react';

const FeatureList = ({ features, notIncluded = [] }) => {
    return (
        <ul className="space-y-4 mb-8 flex-grow">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-slate-600">
                    <div className="mr-3 mt-0.5 p-0.5 bg-emerald-100 rounded-full">
                        <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span>{feature}</span>
                </li>
            ))}
            {notIncluded.map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-slate-400">
                    <div className="mr-3 mt-0.5 p-0.5 bg-slate-100 rounded-full">
                        <X className="w-3 h-3 text-slate-400" />
                    </div>
                    <span className="line-through">{feature}</span>
                </li>
            ))}
        </ul>
    );
};

export default React.memo(FeatureList);
