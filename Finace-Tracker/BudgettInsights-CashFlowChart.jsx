import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import{transactionsArray} from 'app3.js'

const CashFlowChart = () => {
  const [view, setView] = useState('Yearly');
  
  // Function to generate monthly trends
  const generateMonthlyTrends = (transactions) => {
    const monthlyData = {};
    
    transactionsArray.forEach(transaction => {
      const month = transaction.date.substring(0, 7);
      
      if (!monthlyData[month]) {
        monthlyData[month] = {
          month: month,
          income: 0,
          expenses: 0,
          savings: 0,
          savingsRate: 0
        };
      }
      
      if (transaction.type.toLowerCase() === 'income') {
        monthlyData[month].income += transaction.amount;
      } else if (transaction.type.toLowerCase() === 'expense') {
        monthlyData[month].expenses += transaction.amount;
      }
    });
    
    const sortedData = Object.values(monthlyData).sort((a, b) => {
      return a.month.localeCompare(b.month);
    });
    
    sortedData.forEach(data => {
      data.savings = data.income - data.expenses;
      data.savingsRate = data.income > 0 ? ((data.savings / data.income) * 100).toFixed(1) : 0;
    });
    
    return sortedData;
  };

  // Format month for display
  const formatMonth = (monthString) => {
    const [year, month] = monthString.split('-');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  // Generate chart data
  const monthlyData = useMemo(() => generateMonthlyTrends(transactionsArray), [transactionsArray]);

  // Calculate total cash flow
  const totalCashFlow = useMemo(() => {
    const total = monthlyData.reduce((sum, data) => sum + data.savings, 0);
    return total.toFixed(2);
  }, [monthlyData]);

  // Calculate insights
  const insights = useMemo(() => {
    if (monthlyData.length === 0) return null;
    
    const totalIncome = monthlyData.reduce((sum, data) => sum + data.income, 0);
    const totalExpenses = monthlyData.reduce((sum, data) => sum + data.expenses, 0);
    const totalSavings = totalIncome - totalExpenses;
    const avgSavingsRate = totalIncome > 0 ? ((totalSavings / totalIncome) * 100).toFixed(1) : 0;
    const deficitMonths = monthlyData.filter(data => data.expenses > data.income).length;
    const totalMonths = monthlyData.length;
    const latestMonth = monthlyData[monthlyData.length - 1];
    
    let healthStatus = '';
    let healthColor = '';
    if (avgSavingsRate >= 20) {
      healthStatus = 'Excellent';
      healthColor = '#10b981';
    } else if (avgSavingsRate >= 10) {
      healthStatus = 'Good';
      healthColor = '#3b82f6';
    } else if (avgSavingsRate >= 0) {
      healthStatus = 'Fair';
      healthColor = '#f59e0b';
    } else {
      healthStatus = 'Needs Attention';
      healthColor = '#ef4444';
    }
    
    return {
      totalIncome,
      totalExpenses,
      totalSavings,
      avgSavingsRate,
      deficitMonths,
      totalMonths,
      latestMonth,
      healthStatus,
      healthColor
    };
  }, [monthlyData]);

  const formatCurrency = (value) => {
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Cash Flow Overview Card */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-gray-500 text-sm font-medium mb-2">Cash flow overview</h2>
              <div className="text-4xl font-semibold text-gray-900">${totalCashFlow}</div>
            </div>
            
            <div className="relative">
              <select 
                value={view}
                onChange={(e) => setView(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm font-medium cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Yearly</option>
                <option>Monthly</option>
                <option>Weekly</option>
              </select>
              <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart 
              data={monthlyData} 
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              barGap={8}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                tickFormatter={formatMonth}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                formatter={(value) => `${value.toFixed(2)}`}
                labelFormatter={formatMonth}
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Legend />
              <Bar 
                dataKey="income" 
                fill="#10b981" 
                name="Income"
                radius={[6, 6, 0, 0]}
              />
              <Bar 
                dataKey="expenses" 
                fill="#ef4444" 
                name="Expenses"
                radius={[6, 6, 0, 0]}
              />
              <Bar 
                dataKey="savings" 
                fill="#3b82f6" 
                name="Savings"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Insights Section */}
        {insights && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Overall Savings Rate */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-gray-600 text-sm font-medium mb-2">Overall Savings Rate</h3>
                <p className="text-3xl font-bold mb-2" style={{ color: insights.healthColor }}>
                  {insights.avgSavingsRate}%
                </p>
                <p className="text-sm text-gray-500">
                  Status: <strong style={{ color: insights.healthColor }}>{insights.healthStatus}</strong>
                </p>
              </div>

              {/* Spending Consistency */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-gray-600 text-sm font-medium mb-2">Spending Consistency</h3>
                <p className="text-3xl font-bold mb-2 text-gray-900">
                  {insights.deficitMonths} / {insights.totalMonths}
                </p>
                <p className="text-sm text-gray-500 mb-2">Months exceeding income</p>
                {insights.deficitMonths > insights.totalMonths / 2 ? (
                  <p className="text-xs text-orange-600">⚠️ High spending months</p>
                ) : (
                  <p className="text-xs text-green-600">✓ Good control</p>
                )}
              </div>

              {/* Latest Month */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-gray-600 text-sm font-medium mb-2">
                  Latest Month ({formatMonth(insights.latestMonth.month)})
                </h3>
                <div className="space-y-1 text-sm">
                  <p>Income: <strong className="text-green-600">${insights.latestMonth.income.toFixed(2)}</strong></p>
                  <p>Expenses: <strong className="text-red-600">${insights.latestMonth.expenses.toFixed(2)}</strong></p>
                  <p>Savings: <strong className="text-blue-600">${insights.latestMonth.savings.toFixed(2)}</strong></p>
                  <p className="text-xs text-gray-500 mt-2">Rate: {insights.latestMonth.savingsRate}%</p>
                </div>
              </div>

              {/* Total Overview */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-gray-600 text-sm font-medium mb-2">Total Overview</h3>
                <div className="space-y-1 text-sm">
                  <p>Income: <strong>${insights.totalIncome.toFixed(2)}</strong></p>
                  <p>Expenses: <strong>${insights.totalExpenses.toFixed(2)}</strong></p>
                  <p>
                    Net: <strong style={{ color: insights.totalSavings >= 0 ? '#10b981' : '#ef4444' }}>
                      ${insights.totalSavings.toFixed(2)}
                    </strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">💡 Recommendations</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {insights.avgSavingsRate < 10 && (
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2">•</span>
                    <span>Try to increase your savings rate to at least 10-20% of your income</span>
                  </li>
                )}
                {insights.deficitMonths > 0 && (
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2">•</span>
                    <span>Focus on reducing expenses in months where spending exceeds income</span>
                  </li>
                )}
                {insights.latestMonth.savingsRate < 0 && (
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">•</span>
                    <span>Your latest month shows negative savings. Review your recent expenses!</span>
                  </li>
                )}
                {insights.avgSavingsRate >= 20 && (
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span>Great job! You're saving over 20% of your income. Keep it up!</span>
                  </li>
                )}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CashFlowChart;