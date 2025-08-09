'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { KitchenProvider } from '@/lib/kitchen-context';
import { Fridge } from './Fridge';
import { Cabinet } from './Cabinet';
import { Stove } from './Stove';
import { RecipeBook } from './RecipeBook';
import { IngredientSelector } from './IngredientSelector';

export function Kitchen() {
  return (
    <KitchenProvider>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl">🏠</div>
          <div className="absolute top-20 right-20 text-4xl">✨</div>
          <div className="absolute bottom-20 left-20 text-5xl">🌟</div>
          <div className="absolute bottom-10 right-10 text-4xl">💫</div>
        </div>

        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-10 text-center py-8"
        >
          <motion.h1
            className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 bg-clip-text text-transparent mb-2"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            Virtual Kitchen Pro
          </motion.h1>
          <p className="text-gray-600 text-lg">
            The most useless but beautiful cooking experience ✨
          </p>
          <div className="mt-4 flex justify-center space-x-6 text-sm text-gray-500">
            <span>🥛 Fresh Ingredients</span>
            <span>📚 Recipe Collection</span>
            <span>🔥 Professional Cooking</span>
          </div>
        </motion.header>

        {/* Kitchen Layout */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 pb-20">
          {/* Top Row - Storage */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center items-end space-x-12 mb-16"
          >
            <Fridge />
            <Cabinet />
          </motion.div>

          {/* Bottom Row - Cooking & Recipes */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center items-end space-x-12"
          >
            <RecipeBook />
            <Stove />
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center max-w-2xl mx-auto"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              How to Use Your Virtual Kitchen
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                <div className="text-2xl mb-2">1️⃣</div>
                <h3 className="font-semibold mb-2">Gather Ingredients</h3>
                <p>Click on the fridge and cabinet to open them. Click on ingredients to select them for cooking.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                <div className="text-2xl mb-2">2️⃣</div>
                <h3 className="font-semibold mb-2">Choose a Recipe</h3>
                <p>Open the recipe book to browse available recipes. You can only cook recipes with available ingredients.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                <div className="text-2xl mb-2">3️⃣</div>
                <h3 className="font-semibold mb-2">Start Cooking</h3>
                <p>Click on a recipe to start cooking on the stove. Watch the flames and timer as your food cooks.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                <div className="text-2xl mb-2">4️⃣</div>
                <h3 className="font-semibold mb-2">Enjoy the Uselessness</h3>
                <p>Your delicious virtual food is complete! It&apos;s completely useless but beautifully made. 😄</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Ingredient Selector */}
        <IngredientSelector />

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="relative z-10 text-center py-8 mt-8"
        >
          <div className="text-gray-500 text-sm">
            Made with ❤️ for the love of useless but beautiful things
          </div>
                      <div className="text-gray-400 text-xs mt-2">
              No real food was harmed in the making of this virtual kitchen
            </div>
        </motion.footer>
      </div>
    </KitchenProvider>
  );
}
