'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKitchen } from '@/lib/kitchen-context';
import { X } from 'lucide-react';

export function Cabinet() {
  const { state, dispatch } = useKitchen();

  const cabinetIngredients = state.inventory.filter(
    ingredient => ingredient.location === 'cabinet' && ingredient.quantity > 0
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
      {/* Cabinet */}
      <motion.div
        className="relative w-64 h-64 bg-gradient-to-b from-amber-100 via-amber-50 to-amber-100 rounded-xl shadow-xl border-2 border-amber-200 cursor-pointer overflow-hidden"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => dispatch({ type: 'TOGGLE_CABINET' })}
      >
        {/* Cabinet Doors (when closed) */}
        <AnimatePresence>
          {!state.cabinetOpen && (
            <>
              {/* Left Door */}
              <motion.div
                key="left-door"
                initial={{ rotateY: 0 }}
                exit={{ rotateY: -90 }}
                transition={{ duration: 0.5 }}
                className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-amber-200 to-amber-100 border-r border-amber-300 rounded-l-xl"
                style={{ transformOrigin: 'left center' }}
              >
                {/* Left Handle */}
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-2 h-6 bg-amber-400 rounded-full shadow-inner"></div>
                
                {/* Wood Grain Pattern */}
                <div className="absolute inset-2 opacity-20">
                  <div className="h-full w-full bg-gradient-to-b from-transparent via-amber-300 to-transparent"></div>
                  <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-amber-300 opacity-30"></div>
                  <div className="absolute top-3/4 left-0 right-0 h-0.5 bg-amber-300 opacity-30"></div>
                </div>
              </motion.div>

              {/* Right Door */}
              <motion.div
                key="right-door"
                initial={{ rotateY: 0 }}
                exit={{ rotateY: 90 }}
                transition={{ duration: 0.5 }}
                className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-amber-200 to-amber-100 border-l border-amber-300 rounded-r-xl"
                style={{ transformOrigin: 'right center' }}
              >
                {/* Right Handle */}
                <div className="absolute left-2 top-1/2 transform -translate-y-1/2 w-2 h-6 bg-amber-400 rounded-full shadow-inner"></div>
                
                {/* Wood Grain Pattern */}
                <div className="absolute inset-2 opacity-20">
                  <div className="h-full w-full bg-gradient-to-b from-transparent via-amber-300 to-transparent"></div>
                  <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-amber-300 opacity-30"></div>
                  <div className="absolute top-3/4 left-0 right-0 h-0.5 bg-amber-300 opacity-30"></div>
                </div>
              </motion.div>

              {/* Cabinet Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-4xl opacity-60">🏺</div>
              </div>
            </>
          )}
        </AnimatePresence>

        {/* Open Cabinet Interior */}
        <AnimatePresence>
          {state.cabinetOpen && (
            <motion.div
              key="open-cabinet"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-2 bg-gradient-to-b from-amber-25 to-white rounded-lg border border-amber-200"
            >
              {/* Interior Shelves */}
              <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-amber-200"></div>
              <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-amber-200"></div>
              
              {/* Items */}
              <div className="p-2 h-full overflow-y-auto">
                <div className="grid grid-cols-2 gap-2">
                  {cabinetIngredients.map((ingredient, index) => (
                    <motion.div
                      key={ingredient.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex flex-col items-center p-2 bg-white rounded-lg shadow-sm hover:shadow-md hover:bg-amber-50 cursor-pointer border border-amber-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleIngredientClick(ingredient.id);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="text-lg mb-1">{ingredient.emoji}</div>
                      <div className="text-xs font-medium text-gray-900 text-center leading-tight">
                        {ingredient.name.split(' ')[0]}
                      </div>
                      <div className="text-xs text-gray-500">
                        {ingredient.quantity} {ingredient.unit}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch({ type: 'TOGGLE_CABINET' });
                }}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X size={12} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Cabinet Label */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-sm font-medium text-gray-700">Pantry Cabinet</div>
        <div className="text-xs text-gray-500">Click to open</div>
      </div>
    </div>
  );
}
