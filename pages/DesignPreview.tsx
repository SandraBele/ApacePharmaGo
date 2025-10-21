import React, { useState } from 'react';
import PreviewLanding from '../components/preview/PreviewLanding';
import PreviewDashboard from '../components/preview/PreviewDashboard';

const DesignPreview: React.FC = () => {
  const [activeView, setActiveView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <div className="min-h-screen">
      {/* Preview Navigation */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white rounded-2xl shadow-lg border border-gray-200 p-2">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveView('landing')}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              activeView === 'landing'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Landing Page Preview
          </button>
          <button
            onClick={() => setActiveView('dashboard')}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              activeView === 'dashboard'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Dashboard Preview
          </button>
        </div>
        
        {/* Design Info */}
        <div className="mt-3 px-2">
          <p className="text-xs text-gray-500 text-center">
            {activeView === 'landing' 
              ? 'Inspired by Weaverly: Organic gradients & flowing shapes'
              : 'Inspired by Modern Dashboard: Clean cards & soft UI'
            }
          </p>
        </div>
      </div>

      {/* Preview Content */}
      <div className="w-full">
        {activeView === 'landing' ? <PreviewLanding /> : <PreviewDashboard />}
      </div>

      {/* Design Details Overlay */}
      <div className="fixed bottom-6 left-6 bg-white rounded-2xl shadow-lg border border-gray-200 p-6 max-w-sm">
        <h3 className="font-bold text-gray-900 mb-3">
          {activeView === 'landing' ? 'Landing Page Design' : 'Dashboard Design'}
        </h3>
        
        {activeView === 'landing' ? (
          <div className="space-y-2 text-sm text-gray-600">
            <p>• <strong>Organic gradients:</strong> Blue to orange flowing shapes</p>
            <p>• <strong>Typography:</strong> Bold white headlines on gradient</p>
            <p>• <strong>Layout:</strong> Full-width hero with transparent navigation</p>
            <p>• <strong>Effects:</strong> Subtle texture overlay & backdrop blur</p>
            <p>• <strong>Colors:</strong> Deep blue (#2D567C) to warm orange (#E68C2D)</p>
          </div>
        ) : (
          <div className="space-y-2 text-sm text-gray-600">
            <p>• <strong>Background:</strong> Light grey (#F8F8FB)</p>
            <p>• <strong>Cards:</strong> White with 32px border-radius & soft shadows</p>
            <p>• <strong>Accents:</strong> Blue (#5F52E9) & orange (#FF8C4B)</p>
            <p>• <strong>Typography:</strong> Clean sans-serif with clear hierarchy</p>
            <p>• <strong>Layout:</strong> Modular grid with generous spacing</p>
          </div>
        )}
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            These previews show how GoApace would look with your selected design inspiration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DesignPreview;