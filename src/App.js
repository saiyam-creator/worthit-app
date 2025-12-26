import React, { useState } from 'react';
import { TrendingUp, Clock, IndianRupee, Sparkles, RotateCcw } from 'lucide-react';

const WorthItApp = () => {
  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    price: '',
    usedMonths: '',
    frequency: '',
    condition: '',
    quality: ''
  });
  
  const [result, setResult] = useState(null);

  const categories = {
    'Clothes': { base: 2.5, priceImpact: 'medium' },
    'Footwear': { base: 1.5, priceImpact: 'high' },
    'Bag': { base: 4, priceImpact: 'high' },
    'Kitchen Item': { base: 7, priceImpact: 'low' },
    'Electronics': { base: 3, priceImpact: 'very-high' },
    'Vehicle': { base: 12, priceImpact: 'very-high' },
    'Furniture': { base: 10, priceImpact: 'high' },
    'Other': { base: 5, priceImpact: 'medium' }
  };

  const frequencyMultipliers = {
    'Daily': 0.65,
    'Weekly': 1.0,
    'Occasionally': 1.35,
    'Rarely': 1.7
  };

  const conditionAdjustments = {
    'Like New': 1.15,
    'Good': 1.0,
    'Okay': 0.80,
    'Bad': 0.60
  };

  const qualityTiers = {
    'Budget/Fast Fashion': 0.6,
    'Mid-Range': 1.0,
    'Premium': 1.5,
    'Luxury/Investment': 2.0
  };

  const detectQualityFromPrice = (price, category) => {
    const priceRanges = {
      'Clothes': { budget: 500, mid: 2000, premium: 5000 },
      'Footwear': { budget: 800, mid: 3000, premium: 8000 },
      'Bag': { budget: 1000, mid: 5000, premium: 15000 },
      'Kitchen Item': { budget: 300, mid: 1500, premium: 5000 },
      'Electronics': { budget: 5000, mid: 20000, premium: 50000 },
      'Vehicle': { budget: 300000, mid: 800000, premium: 2000000 },
      'Furniture': { budget: 3000, mid: 15000, premium: 50000 },
      'Other': { budget: 1000, mid: 5000, premium: 15000 }
    };

    const range = priceRanges[category];
    if (price < range.budget) return 0.7;
    if (price < range.mid) return 0.9;
    if (price < range.premium) return 1.2;
    return 1.6;
  };

  const calculateWorth = () => {
    if (!formData.itemName || !formData.category || !formData.price || 
        !formData.usedMonths || !formData.frequency || !formData.condition || !formData.quality) {
      alert('Please fill in all fields');
      return;
    }
    
    const categoryData = categories[formData.category];
    const baseLifespan = categoryData.base;
    const usageMultiplier = frequencyMultipliers[formData.frequency];
    const conditionMultiplier = conditionAdjustments[formData.condition];
    const qualityMultiplier = qualityTiers[formData.quality];
    const price = parseFloat(formData.price);
    
    const priceQualityFactor = detectQualityFromPrice(price, formData.category);
    
    const adjustedLifespanYears = baseLifespan * usageMultiplier * conditionMultiplier * 
                                   qualityMultiplier * priceQualityFactor;
    const adjustedLifespanMonths = adjustedLifespanYears * 12;
    
    const usedMonths = parseFloat(formData.usedMonths);
    const worthScore = (usedMonths / adjustedLifespanMonths) * 100;
    const moneyRecovered = price * Math.min(worthScore / 100, 1);
    
    const costPerMonth = price / Math.max(usedMonths, 1);
    const projectedCostPerMonth = price / adjustedLifespanMonths;
    
    let investmentQuality, valueRating;
    const efficiency = costPerMonth / projectedCostPerMonth;
    
    if (efficiency < 0.8) {
      investmentQuality = "Excellent";
      valueRating = "You paid for quality and it's delivering beyond expectations.";
    } else if (efficiency < 1.2) {
      investmentQuality = "Good";
      valueRating = "This purchase is performing as expected for its price point.";
    } else if (efficiency < 1.8) {
      investmentQuality = "Fair";
      valueRating = "The item is underperforming relative to its cost.";
    } else {
      investmentQuality = "Poor";
      valueRating = "This was an expensive purchase that hasn't lasted as expected.";
    }
    
    let verdict, color, bgColor, explanation, suggestion, insight;
    
    if (worthScore < 60) {
      verdict = "High Value Remaining";
      color = "text-emerald-600";
      bgColor = "bg-emerald-50";
      
      if (formData.quality === 'Budget/Fast Fashion') {
        explanation = "Surprisingly, this budget item has plenty of life left.";
        suggestion = "Keep using it. You're beating the expected wear rate for a budget purchase.";
      } else if (formData.quality === 'Luxury/Investment') {
        explanation = "As expected from a premium item, it's built to last and still has significant life.";
        suggestion = "Continue using. Quality items like this justify their higher price through longevity.";
      } else {
        explanation = "This item is performing well and has substantial usable life remaining.";
        suggestion = "Keep using it to maximize your investment return.";
      }
      
      insight = worthScore < 40 
        ? "This item has barely started its lifecycle — enjoy it guilt-free."
        : "You're only halfway through its useful life — premature replacement would be wasteful.";
        
    } else if (worthScore <= 100) {
      verdict = "Optimal Usage Range";
      color = "text-amber-600";
      bgColor = "bg-amber-50";
      
      if (formData.quality === 'Budget/Fast Fashion') {
        explanation = "For a budget item, you've extracted good value at this price point.";
        suggestion = "Replacement is reasonable now, or push it further if it's still functional.";
      } else if (formData.quality === 'Luxury/Investment') {
        explanation = "Premium items should last longer. Consider repair or maintenance.";
        suggestion = "Before replacing, explore professional repair — quality items are worth restoring.";
      } else {
        explanation = "You've reached the expected lifespan for this price-quality combination.";
        suggestion = "Replacement is justified, but serviceable items can be pushed further if needed.";
      }
      
      insight = worthScore > 85
        ? "You've thoroughly used this — replacement is economically rational, not wasteful."
        : "You're in the replacement window — it's your choice based on current performance.";
        
    } else {
      verdict = "Extended Service Delivered";
      color = "text-rose-600";
      bgColor = "bg-rose-50";
      
      if (formData.quality === 'Budget/Fast Fashion') {
        explanation = "You've stretched this budget item well beyond its expected life.";
        suggestion = "You've maximized every rupee. Replacement is overdue and justified.";
      } else if (formData.quality === 'Luxury/Investment') {
        explanation = "Even premium items have limits. This has served exceptionally long.";
        suggestion = "This quality item has proven its worth. Time to invest in a worthy successor.";
      } else {
        explanation = "You've extracted exceptional value — far beyond the item's designed lifespan.";
        suggestion = "Replacement is economically and practically overdue. You've earned it.";
      }
      
      insight = worthScore > 150
        ? "You've squeezed 150%+ value from this. Any replacement is justified and deserved."
        : "This has exceeded its intended life. Continued use is diminishing returns.";
    }
    
    setResult({
      itemName: formData.itemName,
      price,
      usedMonths,
      adjustedLifespanYears: adjustedLifespanYears.toFixed(1),
      worthScore: worthScore.toFixed(1),
      moneyRecovered: moneyRecovered.toFixed(0),
      costPerMonth: costPerMonth.toFixed(0),
      projectedCostPerMonth: projectedCostPerMonth.toFixed(0),
      investmentQuality,
      valueRating,
      verdict,
      color,
      bgColor,
      explanation,
      suggestion,
      insight,
      quality: formData.quality
    });
  };

  const resetForm = () => {
    setFormData({
      itemName: '',
      category: '',
      price: '',
      usedMonths: '',
      frequency: '',
      condition: '',
      quality: ''
    });
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Sparkles className="text-white" size={32} />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            WorthIt
          </h1>
          <p className="text-gray-600 text-lg">Smart value evaluation for your items</p>
        </div>

        {!result ? (
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Item Name
                </label>
                <input
                  type="text"
                  value={formData.itemName}
                  onChange={(e) => setFormData({...formData, itemName: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  placeholder="Nike Running Shoes"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  >
                    <option value="">Select</option>
                    {Object.keys(categories).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Quality Tier
                  </label>
                  <select
                    value={formData.quality}
                    onChange={(e) => setFormData({...formData, quality: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  >
                    <option value="">Select</option>
                    {Object.keys(qualityTiers).map(qual => (
                      <option key={qual} value={qual}>
                        {qual.split('/')[0]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="5500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Used (months)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={formData.usedMonths}
                    onChange={(e) => setFormData({...formData, usedMonths: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="18"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Usage Frequency
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(frequencyMultipliers).map(freq => (
                    <label key={freq} className={`flex items-center justify-center px-4 py-3 border-2 rounded-xl cursor-pointer transition ${
                      formData.frequency === freq 
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="frequency"
                        value={freq}
                        checked={formData.frequency === freq}
                        onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                        className="sr-only"
                      />
                      <span className="font-medium">{freq}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Current Condition
                </label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({...formData, condition: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                >
                  <option value="">Select condition</option>
                  {Object.keys(conditionAdjustments).map(cond => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={calculateWorth}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg shadow-indigo-200"
              >
                Calculate Worth Score
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-1">
                  {result.itemName}
                </h2>
                <p className="text-sm text-gray-500">{result.quality}</p>
                
                <div className={`inline-block mt-6 px-8 py-6 ${result.bgColor} rounded-2xl`}>
                  <div className={`text-5xl font-bold ${result.color} mb-2`}>
                    {result.worthScore}%
                  </div>
                  <div className={`text-lg font-semibold ${result.color}`}>
                    {result.verdict}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <IndianRupee size={18} className="text-blue-600" />
                    <span className="text-xs font-semibold text-blue-600">ACTUAL COST/MONTH</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-700">₹{result.costPerMonth}</div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock size={18} className="text-purple-600" />
                    <span className="text-xs font-semibold text-purple-600">EXPECTED COST/MONTH</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-700">₹{result.projectedCostPerMonth}</div>
                </div>
              </div>

              <div className={`p-5 rounded-2xl mb-6 border-2 ${
                result.investmentQuality === 'Excellent' ? 'bg-emerald-50 border-emerald-200' :
                result.investmentQuality === 'Good' ? 'bg-blue-50 border-blue-200' :
                result.investmentQuality === 'Fair' ? 'bg-amber-50 border-amber-200' :
                'bg-rose-50 border-rose-200'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={18} className={
                    result.investmentQuality === 'Excellent' ? 'text-emerald-600' :
                    result.investmentQuality === 'Good' ? 'text-blue-600' :
                    result.investmentQuality === 'Fair' ? 'text-amber-600' :
                    'text-rose-600'
                  } />
                  <span className="text-sm font-bold text-gray-700">Investment Quality: {result.investmentQuality}</span>
                </div>
                <p className="text-sm text-gray-600">{result.valueRating}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-1 h-full bg-indigo-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-1">Purchase</div>
                    <div className="font-semibold text-gray-800">₹{result.price.toLocaleString()}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-1 h-full bg-purple-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-1">Timeline</div>
                    <div className="font-semibold text-gray-800">
                      {result.usedMonths} of {result.adjustedLifespanYears} years
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-1 h-full bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-1">Value Recovered</div>
                    <div className="font-semibold text-emerald-700">₹{result.moneyRecovered.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t-2 border-gray-100">
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Analysis</div>
                  <p className="text-gray-700 leading-relaxed">{result.explanation}</p>
                </div>

                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Recommendation</div>
                  <p className="text-gray-700 leading-relaxed">{result.suggestion}</p>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-5 rounded-2xl border border-indigo-100">
                  <p className="text-gray-700 italic leading-relaxed">{result.insight}</p>
                </div>
              </div>
            </div>

            <button
              onClick={resetForm}
              className="w-full bg-white text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition shadow-lg border-2 border-gray-200 flex items-center justify-center gap-2"
            >
              <RotateCcw size={20} />
              Evaluate Another Item
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorthItApp;