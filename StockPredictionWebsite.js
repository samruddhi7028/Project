import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, BarChart3, Users, Mail, Phone, Menu, X, Moon, Sun } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StockPredictionWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [stockData, setStockData] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // Sample stock database
  const stockDatabase = {
    'TCS': { name: 'Tata Consultancy Services', symbol: 'TCS' },
    'INFY': { name: 'Infosys Limited', symbol: 'INFY' },
    'RELIANCE': { name: 'Reliance Industries', symbol: 'RELIANCE' },
    'AAPL': { name: 'Apple Inc.', symbol: 'AAPL' },
    'GOOGL': { name: 'Alphabet Inc.', symbol: 'GOOGL' },
    'MSFT': { name: 'Microsoft Corporation', symbol: 'MSFT' },
    'TSLA': { name: 'Tesla Inc.', symbol: 'TSLA' },
    'WIPRO': { name: 'Wipro Limited', symbol: 'WIPRO' },
    'HDFCBANK': { name: 'HDFC Bank', symbol: 'HDFCBANK' },
  };

  // Generate realistic stock data with prediction
  const generateStockData = (symbol) => {
    const basePrice = Math.random() * 2000 + 500;
    const days = 30;
    const historical = [];
    const predicted = [];
    
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (days - i));
      const variance = (Math.random() - 0.5) * 50;
      const price = basePrice + variance + (i * 2);
      
      historical.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        actual: parseFloat(price.toFixed(2)),
      });
    }

    // Generate predictions for next 7 days
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const lastPrice = historical[historical.length - 1].actual;
      const trend = (Math.random() - 0.45) * 30;
      const predictedPrice = lastPrice + trend + (i * 1.5);
      
      predicted.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        predicted: parseFloat(predictedPrice.toFixed(2)),
      });
    }

    const lastActual = historical[historical.length - 1].actual;
    const firstPredicted = predicted[0].predicted;

    return {
      historical,
      predicted,
      statistics: {
        opening: parseFloat((lastActual - Math.random() * 20).toFixed(2)),
        closing: lastActual,
        high: parseFloat((lastActual + Math.random() * 30).toFixed(2)),
        low: parseFloat((lastActual - Math.random() * 25).toFixed(2)),
        predictedValue: firstPredicted,
        accuracy: parseFloat((92 + Math.random() * 6).toFixed(2)),
      }
    };
  };

  const handleSearch = () => {
    const upperQuery = searchQuery.toUpperCase();
    const stock = stockDatabase[upperQuery];
    
    if (!stock && !searchQuery) {
      alert('Please enter a stock symbol');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      const data = generateStockData(upperQuery);
      const stockInfo = stock || { name: searchQuery, symbol: upperQuery };
      
      setStockData({
        ...stockInfo,
        ...data
      });
      setLoading(false);
    }, 2000);
  };

  const handleFormSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    alert('Thank you! Your message has been received.');
    setFormData({ name: '', email: '', message: '' });
  };

  // Combine historical and predicted data for chart
  const getChartData = () => {
    if (!stockData) return [];
    
    const combined = stockData.historical.map(item => ({
      date: item.date,
      actual: item.actual,
      predicted: null
    }));

    stockData.predicted.forEach(item => {
      combined.push({
        date: item.date,
        actual: null,
        predicted: item.predicted
      });
    });

    return combined;
  };

  // Navigation Component
  const Navigation = () => (
    <nav className={`fixed top-0 w-full z-50 transition-all ${darkMode ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-sm border-b ${darkMode ? 'border-cyan-500/20' : 'border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-8 h-8 text-cyan-400" />
            <span className={`font-bold text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>StockPredict</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {['home', 'predict', 'about', 'contact'].map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`capitalize transition-colors ${
                  currentPage === page
                    ? 'text-cyan-400'
                    : darkMode ? 'text-gray-300 hover:text-cyan-400' : 'text-gray-600 hover:text-cyan-600'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-800 text-cyan-400' : 'bg-gray-100 text-gray-900'}`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {['home', 'predict', 'about', 'contact'].map(page => (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 capitalize ${
                  currentPage === page ? 'text-cyan-400' : darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );

  // Home Page
  const HomePage = () => (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <div className={`relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-cyan-50'}`}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center">
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Stock Market Sales
              <span className="block text-cyan-400">Prediction</span>
            </h1>
            <p className={`text-xl md:text-2xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}>
              Leverage the power of machine learning to predict stock prices with high accuracy. 
              Make informed investment decisions with our advanced prediction algorithms.
            </p>
            <button
              onClick={() => setCurrentPage('predict')}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/50"
            >
              Try Prediction Now
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <TrendingUp className="w-12 h-12" />, title: 'Accurate Predictions', desc: 'ML algorithms with 92-98% accuracy' },
              { icon: <BarChart3 className="w-12 h-12" />, title: 'Real-time Analysis', desc: 'Live data processing and visualization' },
              { icon: <Users className="w-12 h-12" />, title: 'User Friendly', desc: 'Simple interface for everyone' }
            ].map((feature, idx) => (
              <div key={idx} className={`p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} border ${darkMode ? 'border-cyan-500/20' : 'border-gray-200'} hover:border-cyan-500 transition-all transform hover:scale-105`}>
                <div className="text-cyan-400 mb-4">{feature.icon}</div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{feature.title}</h3>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Predict Page - continues...
  const PredictPage = () => (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold mb-8 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Stock Price Prediction
        </h2>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Enter stock symbol (e.g., TCS, AAPL, RELIANCE)"
              className={`flex-1 px-6 py-4 rounded-lg ${darkMode ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} border focus:outline-none focus:border-cyan-500`}
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold transition-all disabled:opacity-50 flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              {loading ? 'Searching...' : 'Predict'}
            </button>
          </div>
          <p className={`mt-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Try: TCS, INFY, RELIANCE, AAPL, GOOGL, MSFT, TSLA, WIPRO, HDFCBANK
          </p>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cyan-500"></div>
          </div>
        )}

        {/* Results */}
        {stockData && !loading && (
          <div className="space-y-8">
            {/* Stock Info */}
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-cyan-500/20' : 'border-gray-200'}`}>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stockData.name}</h3>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Symbol: {stockData.symbol}</p>
            </div>

            {/* Chart */}
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-cyan-500/20' : 'border-gray-200'}`}>
              <h4 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Price Trend & Prediction</h4>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={getChartData()}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                  <XAxis dataKey="date" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                  <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                      border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="actual" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} name="Actual Price" />
                  <Line type="monotone" dataKey="predicted" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} name="Predicted Price" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Opening', value: `₹${stockData.statistics.opening}` },
                { label: 'Closing', value: `₹${stockData.statistics.closing}` },
                { label: 'High', value: `₹${stockData.statistics.high}` },
                { label: 'Low', value: `₹${stockData.statistics.low}` },
                { label: 'Predicted', value: `₹${stockData.statistics.predictedValue}`, highlight: true },
                { label: 'Accuracy', value: `${stockData.statistics.accuracy}%`, highlight: true },
              ].map((stat, idx) => (
                <div key={idx} className={`p-4 rounded-lg ${stat.highlight ? 'bg-cyan-500/20 border-cyan-500' : darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
                  <p className={`text-xl font-bold ${stat.highlight ? 'text-cyan-400' : darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // About Page - continues...
  const AboutPage = () => (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold mb-8 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>About the Project</h2>
        
        <div className={`p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-cyan-500/20' : 'border-gray-200'} space-y-6`}>
          <div>
            <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Project Objectives</h3>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
              The Stock Market Sales Prediction project aims to provide accurate stock price forecasts using advanced machine learning algorithms. 
              By analyzing historical data patterns, market trends, and various financial indicators, our system helps investors make informed decisions 
              about their investments. The primary goal is to minimize investment risks and maximize returns through data-driven predictions.
            </p>
          </div>

          <div>
            <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Problem Statement</h3>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
              Stock market prediction is inherently challenging due to its volatile and non-linear nature. Traditional methods often fail to capture 
              complex patterns in market behavior. Our project addresses this by implementing sophisticated ML models that can identify hidden patterns 
              and correlations in historical data, providing more reliable predictions for future stock prices.
            </p>
          </div>

          <div>
            <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Technologies Used</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Frontend</h4>
                <ul className={`list-disc list-inside space-y-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li>React.js for UI components</li>
                  <li>Recharts for data visualization</li>
                  <li>Tailwind CSS for styling</li>
                  <li>Lucide React for icons</li>
                </ul>
              </div>
              <div>
                <h4 className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Backend & ML</h4>
                <ul className={`list-disc list-inside space-y-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li>Flask/Node.js backend</li>
                  <li>Python for ML models</li>
                  <li>Linear Regression</li>
                  <li>LSTM Neural Networks</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Machine Learning Models</h3>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed mb-3`}>
              Our prediction system employs multiple ML algorithms to ensure accuracy and reliability:
            </p>
            <ul className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">•</span>
                <span><strong>Linear Regression:</strong> Establishes relationships between variables for trend analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">•</span>
                <span><strong>LSTM (Long Short-Term Memory):</strong> Specialized neural network for time-series data, capturing long-term dependencies</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">•</span>
                <span><strong>Random Forest:</strong> Ensemble learning method for robust predictions</span>
              </li>
            </ul>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed mt-3`}>
              These models are trained on historical stock data and continuously refined to improve prediction accuracy, typically achieving 92-98% accuracy rates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // Contact Page
  const ContactPage = () => (
    <div className={`min-h-screen pt-24 pb-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold mb-8 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>Contact Us</h2>

        {/* Team Section */}
        <div className={`p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-cyan-500/20' : 'border-gray-200'} mb-8`}>
          <h3 className={`text-2xl font-bold mb-6 text-center ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Developed By</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Samruddhi Morde', role: 'Frontend Developer' },
              { name: 'Kajal Khandge', role: 'Backend Developer' },
              { name: 'Siddhi Kharwade', role: 'UI/UX Designer' }
            ].map((member, idx) => (
              <div key={idx} className={`text-center p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{member.name}</h4>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className={`p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-cyan-500/20' : 'border-gray-200'}`}>
          <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Send us a Message</h3>
          <div className="space-y-4">
            <div>
              <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:border-cyan-500`}
              />
            </div>
            <div>
              <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:border-cyan-500`}
              />
            </div>
            <div>
              <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Message</label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:border-cyan-500`}
              ></textarea>
            </div>
            <button
              onClick={handleFormSubmit}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-semibold transition-all"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Footer
  const Footer = () => (
    <footer className={`${darkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-gray-100 border-t border-gray-200'} py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            © 2024 Stock Market Sales Prediction. All rights reserved.
          </p>
          <p className={`mt-2 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            Developed as a College Mini Project | Machine Learning & Web Development
          </p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} min-h-screen`}>
      <Navigation />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'predict' && <PredictPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
      <Footer />
    </div>
  );
};

export default StockPredictionWebsite;
