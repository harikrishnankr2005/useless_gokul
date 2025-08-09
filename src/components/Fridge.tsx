'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKitchen } from '@/lib/kitchen-context';
import { X } from 'lucide-react';

export function Fridge() {
  const { state, dispatch } = useKitchen();

  const fridgeIngredients = state.inventory.filter(
    ingredient => ingredient.location === 'fridge' && ingredient.quantity > 0
  );

  const handleIngredientClick = (ingredientId: string) => {
    const ingredient = state.inventory.find(inv => inv.id === ingredientId);
    if (ingredient && ingredient.quantity > 0) {
      const amount = ingredient.unit === 'pieces' ? 1 : 
                   ingredient.unit === 'ml' ? 50 : 
                   ingredient.unit === 'g' ? 10 : 1;
      
      if (ingredient.quantity >= amount) {
        dispatch({ type: 'SELECT_INGREDIENT', ingredientId, quantity: amount });
      }
    }
  };

  return (
    <div className="relative">
      {/* Fridge */}
      <motion.div
        className="relative w-64 h-96 bg-gradient-to-b from-gray-200 via-gray-100 to-gray-200 rounded-2xl shadow-2xl border-4 border-gray-300 cursor-pointer overflow-hidden"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => dispatch({ type: 'TOGGLE_FRIDGE' })}
      >
        {/* Fridge Handle */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-3 h-16 bg-gray-400 rounded-full shadow-inner"></div>
        
        {/* Fridge Brand */}
        <div className="absolute top-4 left-4 text-gray-600 font-bold text-sm">
          KITCHEN PRO
        </div>

        {/* Door Split Line */}
        <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-gray-300"></div>

        {/* LED Display */}
        <div className="absolute top-8 right-6 w-8 h-4 bg-black rounded text-green-400 text-xs flex items-center justify-center font-mono">
          4°C
        </div>

        {/* Closed Door Effect */}
        <AnimatePresence>
          {!state.fridgeOpen && (
            <motion.div
              key="closed-door"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, x: -100 }}
              className="absolute inset-0 bg-gradient-to-b from-gray-200 via-gray-100 to-gray-200 rounded-2xl flex items-center justify-center"
            >
              <div className="text-6xl">❄️</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Open Fridge Interior */}
        <AnimatePresence>
          {state.fridgeOpen && (
            <motion.div
              key="open-fridge"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-2 bg-gradient-to-b from-blue-50 to-white rounded-xl border border-gray-200"
            >
              {/* Interior Light */}
              <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-12 h-2 bg-yellow-200 rounded-full opacity-60"></div>
              
              {/* Shelves */}
              <div className="p-2 h-full overflow-y-auto">
                <div className="space-y-2">
                  {fridgeIngredients.map((ingredient, index) => (
                    <motion.div
                      key={ingredient.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-2 p-2 bg-white rounded-lg shadow-sm hover:shadow-md hover:bg-gray-50 cursor-pointer border border-gray-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleIngredientClick(ingredient.id);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="text-2xl">{ingredient.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-gray-900 truncate">
                          {ingredient.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {ingredient.quantity} {ingredient.unit}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch({ type: 'TOGGLE_FRIDGE' });
                }}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X size={12} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Fridge Label */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-sm font-medium text-gray-700">Smart Fridge</div>
        <div className="text-xs text-gray-500">Click to open</div>
      </div>
    </div>
  );
}
